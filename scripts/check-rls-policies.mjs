/**
 * @file scripts/check-rls-policies.mjs
 * @description Validador automatizado de RLS e LGPD para supabase_schema.sql (Ciclo 3 P1 #54).
 * @exports stripSqlComments, validateRlsSchema
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const MULTI_TENANT_TABLES = [
  'profiles',
  'classes',
  'class_members',
  'submissions',
  'assignments',
  'live_sessions',
  'community_posts',
  'schools',
  'admin_audit_logs',
  'fb_school_state',
  'fb_user_state',
  'fb_school_shared_state',
];

export const ACCOUNT_DELETION_OWNERS = {
  fb_user_state: 'user_id',
  submissions: 'student_id',
  student_progress: 'user_id',
  certificates: 'student_id',
  subscriptions: 'user_id',
  user_quotas: 'user_id',
  profiles: 'id',
};

/**
 * Remove comentários SQL (-- e /* ... *\/) preservando strings literais e quebras de linha.
 */
export function stripSqlComments(sql) {
  let out = '';
  let i = 0;
  const len = sql.length;

  while (i < len) {
    const ch = sql[i];
    const next = sql[i + 1];

    // String literal com aspas simples ('...')
    if (ch === "'") {
      out += ch;
      i += 1;
      while (i < len) {
        out += sql[i];
        if (sql[i] === "'" && sql[i + 1] === "'") {
          out += sql[i + 1];
          i += 2;
        } else if (sql[i] === "'") {
          i += 1;
          break;
        } else {
          i += 1;
        }
      }
      continue;
    }

    // Comentário de linha --
    if (ch === '-' && next === '-') {
      i += 2;
      while (i < len && sql[i] !== '\n') {
        i += 1;
      }
      continue;
    }

    // Comentário de bloco /* ... */
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < len && !(sql[i] === '*' && sql[i + 1] === '/')) {
        if (sql[i] === '\n') out += '\n';
        i += 1;
      }
      i += 2;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

function normalizeTableRef(ref) {
  return ref.trim().toLowerCase().replace(/^public\./, '');
}

/**
 * Valida todas as invariantes de RLS, idempotência, multi-tenancy e LGPD em um schema SQL.
 */
export function validateRlsSchema(rawSql) {
  const sql = stripSqlComments(rawSql);
  const violations = [];

  // 1. Tabelas criadas com CREATE TABLE IF NOT EXISTS
  const tables = new Set();
  const createTableRegex = /create\s+table\s+if\s+not\s+exists\s+(?:public\.)?([a-z_][a-z0-9_]*)\s*\(/gi;
  for (const match of sql.matchAll(createTableRegex)) {
    tables.add(match[1].toLowerCase());
  }

  // 2. Tabelas com ENABLE ROW LEVEL SECURITY
  const rlsEnabledTables = new Set();
  const rlsRegex = /alter\s+table\s+(?:public\.)?([a-z_][a-z0-9_]*)\s+enable\s+row\s+level\s+security\s*;/gi;
  for (const match of sql.matchAll(rlsRegex)) {
    rlsEnabledTables.add(match[1].toLowerCase());
  }

  for (const table of tables) {
    if (!rlsEnabledTables.has(table)) {
      violations.push(`Table "${table}" is missing ALTER TABLE ... ENABLE ROW LEVEL SECURITY.`);
    }
  }

  // 3. Políticas: DROP POLICY IF EXISTS precedendo CREATE POLICY (idempotência) + cobertura por tabela
  const policyEvents = [];
  const dropPolicyRegex = /drop\s+policy\s+if\s+exists\s+"([^"]+)"\s+on\s+([a-z_][a-z0-9_]*(?:\.[a-z_][a-z0-9_]*)?)\s*;/gi;
  for (const match of sql.matchAll(dropPolicyRegex)) {
    policyEvents.push({
      type: 'drop',
      index: match.index ?? 0,
      name: match[1],
      target: match[2].toLowerCase(),
    });
  }

  const createPolicyRegex = /create\s+policy\s+"([^"]+)"\s+on\s+([a-z_][a-z0-9_]*(?:\.[a-z_][a-z0-9_]*)?)([\s\S]*?);/gi;
  const policiesByTable = new Map();

  for (const match of sql.matchAll(createPolicyRegex)) {
    const name = match[1];
    const target = match[2].toLowerCase();
    const body = match[3] ?? '';
    const index = match.index ?? 0;

    policyEvents.push({ type: 'create', index, name, target });

    const tableKey = normalizeTableRef(target);
    if (!policiesByTable.has(tableKey)) {
      policiesByTable.set(tableKey, []);
    }
    policiesByTable.get(tableKey).push({ name, target, body });
  }

  policyEvents.sort((a, b) => a.index - b.index);
  const droppedActive = new Set();

  for (const ev of policyEvents) {
    const key = `${ev.target}::${ev.name}`;
    if (ev.type === 'drop') {
      droppedActive.add(key);
    } else if (ev.type === 'create') {
      if (!droppedActive.has(key)) {
        violations.push(`CREATE POLICY "${ev.name}" on ${ev.target} is not preceded by DROP POLICY IF EXISTS.`);
      }
      droppedActive.delete(key);
    }
  }

  for (const table of tables) {
    const list = policiesByTable.get(table) ?? [];
    if (list.length === 0) {
      violations.push(`Table "${table}" has no CREATE POLICY defined.`);
    }
  }

  // 4. Multi-tenant tables: school_id, is_school_admin, auth.uid() (ou helpers que usam auth.uid()/school_id)
  const helperAuthPatterns = [
    /school_id/i,
    /is_school_admin/i,
    /auth\.uid\(\)/i,
    /public\.current_user_school_id\(\)/i,
    /public\.is_teacher\(\)/i,
    /public\.teaches_student\(/i,
    /public\.is_master_admin\(\)/i,
    /public\.can_access_school_snapshot\(/i,
  ];

  for (const table of MULTI_TENANT_TABLES) {
    if (!tables.has(table)) {
      violations.push(`Multi-tenant table "${table}" is missing from schema.`);
      continue;
    }
    const list = policiesByTable.get(table) ?? [];
    const hasCheck = list.some((p) => helperAuthPatterns.some((re) => re.test(p.body)));
    if (!hasCheck) {
      violations.push(
        `Multi-tenant table "${table}" policies must include school_id, is_school_admin, or auth.uid() checks.`
      );
    }
  }

  // 4b. QA-NEW-04 / SEG-NEW-06: detecta policies finais ativas com USING (true) / WITH CHECK (true) em tabelas multi-tenant
  const finalActivePolicies = new Map();
  const stmtEvents = [];
  const dropRe = /drop\s+policy\s+if\s+exists\s+"([^"]+)"\s+on\s+(?:public\.)?([a-z_][a-z0-9_]*)\s*;/gi;
  const createRe = /create\s+policy\s+"([^"]+)"\s+on\s+(?:public\.)?([a-z_][a-z0-9_]*)([\s\S]*?);/gi;
  let dm;
  while ((dm = dropRe.exec(sql)) !== null) {
    stmtEvents.push({ pos: dm.index, kind: 'drop', policy: dm[1], table: dm[2].toLowerCase() });
  }
  let cm;
  while ((cm = createRe.exec(sql)) !== null) {
    stmtEvents.push({ pos: cm.index, kind: 'create', policy: cm[1], table: cm[2].toLowerCase(), body: cm[3] });
  }
  stmtEvents.sort((a, b) => a.pos - b.pos);
  for (const ev of stmtEvents) {
    const key = `${ev.table}::${ev.policy}`;
    if (ev.kind === 'drop') finalActivePolicies.delete(key);
    else finalActivePolicies.set(key, ev);
  }
  for (const ev of finalActivePolicies.values()) {
    if (!MULTI_TENANT_TABLES.includes(ev.table)) continue;
    if (/using\s*\(\s*true\s*\)/i.test(ev.body) || /with\s+check\s*\(\s*true\s*\)/i.test(ev.body)) {
      violations.push(`Multi-tenant table "${ev.table}" has permissive active policy "${ev.policy}" with USING (true) or WITH CHECK (true).`);
    }
  }

  // 4c. Snapshot fb_school_state: policy final ativa só via membro explícito
  // (can_access_school_snapshot). Autenticado sozinho — inclusive com atalho
  // para a linha principal — é violação, porque auto-cadastro fura esse filtro.
  for (const ev of finalActivePolicies.values()) {
    if (ev.table !== 'fb_school_state') continue;
    if (!/can_access_school_snapshot\s*\(\s*school_slug\s*\)/i.test(ev.body)) {
      violations.push(
        `Snapshot table "fb_school_state" has active policy "${ev.policy}" without can_access_school_snapshot(school_slug) membership check.`
      );
    }
  }

  // 4e. Isolamento por aluno (§21): fb_user_state exige user_id = auth.uid()
  // e fb_school_shared_state exige is_school_staff / is_master_admin em escrita.
  for (const ev of finalActivePolicies.values()) {
    if (ev.table === 'fb_user_state') {
      if (!/user_id\s*=\s*auth\.uid\(\)/i.test(ev.body)) {
        violations.push(
          `Isolated user state table "fb_user_state" has active policy "${ev.policy}" without user_id = auth.uid() ownership check.`
        );
      }
    }
    if (ev.table === 'fb_school_shared_state' && /for\s+(insert|update|all)\b/i.test(ev.body)) {
      if (!/is_school_staff\s*\(\s*school_id\s*\)/i.test(ev.body)) {
        violations.push(
          `Shared school state table "fb_school_shared_state" has active write policy "${ev.policy}" without is_school_staff(school_id) restriction.`
        );
      }
    }
  }

  // 4d. Grants fail-closed: nenhum grant amplo a anon/authenticated, nem via
  // default privileges (tabela nova sem RLS não pode nascer exposta; grant
  // amplo inclui TRUNCATE, que ignora RLS).
  if (/grant\s+all\s+on\s+all\s+(?:tables|sequences)\s+in\s+schema\s+public\s+to\s+[^;]*(?:anon|authenticated)/i.test(sql)) {
    violations.push('Blanket GRANT ALL on all tables/sequences to anon/authenticated is forbidden; grant least-privilege DML explicitly.');
  }
  if (/alter\s+default\s+privileges[^;]*\bgrant\s+all\b/i.test(sql)) {
    violations.push('ALTER DEFAULT PRIVILEGES ... GRANT ALL is forbidden; new tables must be born closed.');
  }

  // 5. RPC delete_my_account_data() final ativa e colunas exatas de dono (student_id vs user_id vs id)
  const deleteFnRegex =
    /create\s+or\s+replace\s+function\s+(?:public\.)?delete_my_account_data\s*\(\s*\)[\s\S]*?\$\$([\s\S]*?)\$\$/gi;
  const deleteFnMatches = [...sql.matchAll(deleteFnRegex)];
  const deleteFnMatch = deleteFnMatches.length > 0 ? deleteFnMatches[deleteFnMatches.length - 1] : null;

  if (!deleteFnMatch) {
    violations.push('Function public.delete_my_account_data() is missing.');
  } else {
    const fnBody = deleteFnMatch[1];
    if (!/auth\.uid\(\)/i.test(fnBody)) {
      violations.push('Function public.delete_my_account_data() must verify auth.uid().');
    }

    for (const [table, expectedCol] of Object.entries(ACCOUNT_DELETION_OWNERS)) {
      const deleteStmtRegex = new RegExp(
        `delete\\s+from\\s+(?:public\\.)?${table}\\s+where\\s+([a-z_][a-z0-9_]*)\\s*=\\s*uid\\b`,
        'i'
      );
      const m = fnBody.match(deleteStmtRegex);
      if (!m) {
        violations.push(
          `Function public.delete_my_account_data() is missing DELETE FROM public.${table} WHERE ${expectedCol} = uid.`
        );
      } else if (m[1].toLowerCase() !== expectedCol) {
        violations.push(
          `Function public.delete_my_account_data() deletes from "${table}" using "${m[1]}" instead of "${expectedCol}".`
        );
      }
    }
  }

  return {
    ok: violations.length === 0,
    tablesCount: tables.size,
    rlsEnabledCount: rlsEnabledTables.size,
    policiesCount: policyEvents.filter((e) => e.type === 'create').length,
    multiTenantChecked: MULTI_TENANT_TABLES.length,
    violations,
  };
}

function main() {
  const schemaPath = path.resolve(process.cwd(), 'supabase_schema.sql');
  if (!fs.existsSync(schemaPath)) {
    console.error(`RLS check failed: file not found at ${schemaPath}`);
    process.exit(1);
  }

  const sql = fs.readFileSync(schemaPath, 'utf8');
  const result = validateRlsSchema(sql);

  if (!result.ok) {
    console.error(`RLS check FAILED (${result.violations.length} violation(s)):`);
    for (const v of result.violations) {
      console.error(` - ${v}`);
    }
    process.exit(1);
  }

  console.log(
    `RLS check OK: ${result.tablesCount} tables (all RLS enabled), ${result.policiesCount} idempotent policies, ${result.multiTenantChecked} multi-tenant tables, and delete_my_account_data() verified.`
  );
}

const isDirectRun =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  main();
}
