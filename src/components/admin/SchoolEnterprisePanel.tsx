/**
 * @file src/components/admin/SchoolEnterprisePanel.tsx
 * @description Painel unificado Enterprise B2B por escola: SSO Corporativo (#74), LTI 1.3 LMS (#75) e Opt-In da Liga Nacional Interescolas (#88). Exclui Multi-Campus (#76).
 * @exports SchoolEnterprisePanel
 */
import { useState } from 'react';
import {
  Check,
  Copy,
  Globe2,
  KeyRound,
  Link2,
  Save,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { DEFAULT_BACKEND_API_URL } from '../../config/appConfig';
import type {
  SchoolLtiConfig,
  SchoolSsoConfig,
  SchoolTenant,
} from '../../types/learning';
import { buildLtiToolConfiguration } from '../../utils/ltiEngine';
import {
  getSsoProviderLabel,
  validateSsoConfig,
} from '../../utils/ssoEnterpriseEngine';

export type SchoolEnterpriseConfigPatch = Partial<
  Pick<
    SchoolTenant,
    'ssoConfig' | 'ltiConfig' | 'billingAutomation' | 'nationalLeagueOptIn' | 'curriculumGateMode'
  >
>;

export interface SchoolEnterprisePanelProps {
  school: SchoolTenant;
  canEdit: boolean;
  onSaveEnterpriseConfig?: (
    schoolId: string,
    patch: SchoolEnterpriseConfigPatch,
  ) => void;
}

export function SchoolEnterprisePanel({
  school,
  canEdit,
  onSaveEnterpriseConfig,
}: SchoolEnterprisePanelProps) {
  const [ssoEnabled, setSsoEnabled] = useState(
    Boolean(school.ssoConfig?.enabled),
  );
  const [ssoProvider, setSsoProvider] = useState<SchoolSsoConfig['provider']>(
    school.ssoConfig?.provider ?? 'google-workspace',
  );
  const [ssoDomainsInput, setSsoDomainsInput] = useState(
    (school.ssoConfig?.allowedDomains ?? []).join(', '),
  );
  const [ssoTenantId, setSsoTenantId] = useState(
    school.ssoConfig?.tenantId ?? '',
  );
  const [ssoClientId, setSsoClientId] = useState(
    school.ssoConfig?.clientId ?? '',
  );
  const [ssoIssuerUrl, setSsoIssuerUrl] = useState(
    school.ssoConfig?.issuerUrl ?? '',
  );
  const [ssoAutoProvision, setSsoAutoProvision] = useState(
    Boolean(school.ssoConfig?.autoProvisionStudents ?? true),
  );
  const [ssoFeedback, setSsoFeedback] = useState<string | null>(null);
  const [ssoErrors, setSsoErrors] = useState<string[]>([]);

  const [ltiEnabled, setLtiEnabled] = useState(
    Boolean(school.ltiConfig?.enabled),
  );
  const [ltiPlatform, setLtiPlatform] = useState<SchoolLtiConfig['platform']>(
    school.ltiConfig?.platform ?? 'canvas',
  );
  const [ltiIssuer, setLtiIssuer] = useState(school.ltiConfig?.issuer ?? '');
  const [ltiClientId, setLtiClientId] = useState(
    school.ltiConfig?.clientId ?? '',
  );
  const [ltiDeploymentId, setLtiDeploymentId] = useState(
    school.ltiConfig?.deploymentId ?? '',
  );
  const [ltiGradePassback, setLtiGradePassback] = useState(
    Boolean(school.ltiConfig?.gradePassbackEnabled ?? true),
  );
  const [ltiCopied, setLtiCopied] = useState(false);

  const [nationalLeagueOptIn, setNationalLeagueOptIn] = useState(
    Boolean(school.nationalLeagueOptIn),
  );
  const [curriculumGateMode, setCurriculumGateMode] = useState<'soft' | 'strict'>(
    school.curriculumGateMode === 'strict' ? 'strict' : 'soft',
  );

  const workerBaseUrl =
    DEFAULT_BACKEND_API_URL.trim() ||
    (typeof window !== 'undefined' ? window.location.origin : '');
  const appBaseUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://fluentbridge.app';

  const ltiJsonPreview = JSON.stringify(
    buildLtiToolConfiguration(
      {
        ...school,
        ltiConfig: {
          enabled: ltiEnabled,
          platform: ltiPlatform,
          issuer: ltiIssuer.trim() || undefined,
          clientId: ltiClientId.trim() || undefined,
          deploymentId: ltiDeploymentId.trim() || undefined,
          gradePassbackEnabled: ltiGradePassback,
        },
      },
      workerBaseUrl,
      appBaseUrl,
    ),
    null,
    2,
  );

  const handleSaveSso = () => {
    const allowedDomains = ssoDomainsInput
      .split(/[,;\s]+/)
      .map((d) => d.trim().toLowerCase())
      .filter(Boolean);

    const nextSso: SchoolSsoConfig = {
      enabled: ssoEnabled,
      provider: ssoProvider,
      allowedDomains,
      tenantId: ssoTenantId.trim() || undefined,
      clientId: ssoClientId.trim() || undefined,
      issuerUrl: ssoIssuerUrl.trim() || undefined,
      autoProvisionStudents: ssoAutoProvision,
      updatedAt: new Date().toISOString(),
    };

    const validation = validateSsoConfig(nextSso);
    if (!validation.valid) {
      setSsoErrors(validation.errors);
      setSsoFeedback(null);
      return;
    }

    setSsoErrors([]);
    onSaveEnterpriseConfig?.(school.id, { ssoConfig: nextSso });
    setSsoFeedback(
      `Configuração SSO (${getSsoProviderLabel(ssoProvider)}) salva para ${school.name}.`,
    );
  };

  const handleSaveLti = () => {
    const nextLti: SchoolLtiConfig = {
      enabled: ltiEnabled,
      platform: ltiPlatform,
      issuer: ltiIssuer.trim() || undefined,
      clientId: ltiClientId.trim() || undefined,
      deploymentId: ltiDeploymentId.trim() || undefined,
      authLoginUrl: `${workerBaseUrl.replace(/\/+$/, '')}/api/lti/launch`,
      jwksUrl: `${workerBaseUrl.replace(/\/+$/, '')}/api/lti/jwks`,
      gradePassbackEnabled: ltiGradePassback,
      updatedAt: new Date().toISOString(),
    };
    onSaveEnterpriseConfig?.(school.id, { ltiConfig: nextLti });
    setSsoFeedback(`Integração LTI 1.3 (${ltiPlatform}) atualizada.`);
  };

  const handleToggleLeague = () => {
    if (!canEdit) return;
    const nextVal = !nationalLeagueOptIn;
    setNationalLeagueOptIn(nextVal);
    onSaveEnterpriseConfig?.(school.id, { nationalLeagueOptIn: nextVal });
  };

  const handleToggleGateMode = () => {
    if (!canEdit) return;
    const nextMode: 'soft' | 'strict' = curriculumGateMode === 'strict' ? 'soft' : 'strict';
    setCurriculumGateMode(nextMode);
    onSaveEnterpriseConfig?.(school.id, { curriculumGateMode: nextMode });
  };

  return (
    <section
      data-testid="school-enterprise-panel"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <ShieldCheck className="h-4.5 w-4.5 text-indigo-600" />
            <span>Integrações Enterprise B2B · {school.name}</span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Configure SSO Corporativo, LTI 1.3 para LMS e participação na Liga
            Nacional Interescolas.
          </p>
        </div>
        {!canEdit && (
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            Somente leitura
          </span>
        )}
      </div>

      {ssoFeedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
          {ssoFeedback}
        </div>
      )}

      {ssoErrors.length > 0 && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
          <ul className="list-disc pl-4">
            {ssoErrors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* #74 SSO Corporativo */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-800">
              <KeyRound className="h-3.5 w-3.5 text-blue-600" />
              <span>SSO Corporativo (#74)</span>
            </h4>
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                disabled={!canEdit}
                checked={ssoEnabled}
                onChange={(e) => setSsoEnabled(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              <span>Ativo</span>
            </label>
          </div>

          <div className="mt-3 space-y-2.5 text-xs">
            <div>
              <label className="block font-semibold text-slate-700">
                Provedor de Identidade
              </label>
              <select
                disabled={!canEdit}
                value={ssoProvider}
                onChange={(e) =>
                  setSsoProvider(e.target.value as SchoolSsoConfig['provider'])
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800"
              >
                <option value="google-workspace">Google Workspace (hd)</option>
                <option value="microsoft-entra">
                  Microsoft Entra ID (Azure AD)
                </option>
                <option value="oidc">OIDC Genérico</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700">
                Domínios permitidos (separados por vírgula)
              </label>
              <input
                type="text"
                disabled={!canEdit}
                value={ssoDomainsInput}
                onChange={(e) => setSsoDomainsInput(e.target.value)}
                placeholder="escola.edu.br, alunos.escola.edu.br"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800"
              />
            </div>

            {ssoProvider === 'microsoft-entra' && (
              <div>
                <label className="block font-semibold text-slate-700">
                  Tenant ID (Microsoft Entra)
                </label>
                <input
                  type="text"
                  disabled={!canEdit}
                  value={ssoTenantId}
                  onChange={(e) => setSsoTenantId(e.target.value)}
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-800"
                />
              </div>
            )}

            {ssoProvider === 'oidc' && (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div>
                  <label className="block font-semibold text-slate-700">
                    Issuer URL
                  </label>
                  <input
                    type="url"
                    disabled={!canEdit}
                    value={ssoIssuerUrl}
                    onChange={(e) => setSsoIssuerUrl(e.target.value)}
                    placeholder="https://idp.escola.edu.br"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700">
                    Client ID
                  </label>
                  <input
                    type="text"
                    disabled={!canEdit}
                    value={ssoClientId}
                    onChange={(e) => setSsoClientId(e.target.value)}
                    placeholder="fluentbridge-oidc"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-800"
                  />
                </div>
              </div>
            )}

            <label className="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                disabled={!canEdit}
                checked={ssoAutoProvision}
                onChange={(e) => setSsoAutoProvision(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              <span>Auto-provisionar alunos no primeiro login SSO</span>
            </label>

            {canEdit && (
              <button
                type="button"
                data-testid="enterprise-sso-save-btn"
                onClick={handleSaveSso}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Salvar SSO</span>
              </button>
            )}
          </div>
        </div>

        {/* #75 LTI 1.3 LMS */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-800">
              <Link2 className="h-3.5 w-3.5 text-indigo-600" />
              <span>LTI 1.3 · Canvas / Moodle / Classroom (#75)</span>
            </h4>
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                disabled={!canEdit}
                checked={ltiEnabled}
                onChange={(e) => setLtiEnabled(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              <span>Ativo</span>
            </label>
          </div>

          <div className="mt-3 space-y-2.5 text-xs">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <label className="block font-semibold text-slate-700">
                  Plataforma LMS
                </label>
                <select
                  disabled={!canEdit}
                  value={ltiPlatform}
                  onChange={(e) =>
                    setLtiPlatform(
                      e.target.value as SchoolLtiConfig['platform'],
                    )
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800"
                >
                  <option value="canvas">Canvas LMS</option>
                  <option value="moodle">Moodle</option>
                  <option value="google-classroom">Google Classroom</option>
                  <option value="generic">LTI 1.3 Genérico</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700">
                  Deployment ID
                </label>
                <input
                  type="text"
                  disabled={!canEdit}
                  value={ltiDeploymentId}
                  onChange={(e) => setLtiDeploymentId(e.target.value)}
                  placeholder="dep_12345"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <label className="block font-semibold text-slate-700">
                  Issuer URL (LMS)
                </label>
                <input
                  type="text"
                  disabled={!canEdit}
                  value={ltiIssuer}
                  onChange={(e) => setLtiIssuer(e.target.value)}
                  placeholder="https://canvas.instructure.com"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700">
                  Client ID (LMS)
                </label>
                <input
                  type="text"
                  disabled={!canEdit}
                  value={ltiClientId}
                  onChange={(e) => setLtiClientId(e.target.value)}
                  placeholder="10000000000001"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-800"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                disabled={!canEdit}
                checked={ltiGradePassback}
                onChange={(e) => setLtiGradePassback(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300"
              />
              <span>Habilitar envio automático de notas (Grade Passback)</span>
            </label>

            <div className="flex flex-wrap items-center gap-2">
              {canEdit && (
                <button
                  type="button"
                  onClick={handleSaveLti}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Salvar LTI</span>
                </button>
              )}
              <button
                type="button"
                data-testid="enterprise-lti-copy-btn"
                onClick={() => {
                  void navigator.clipboard?.writeText(ltiJsonPreview);
                  setLtiCopied(true);
                  window.setTimeout(() => setLtiCopied(false), 2000);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {ltiCopied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>
                  {ltiCopied ? 'Manifesto JSON copiado' : 'Copiar Manifesto LTI JSON'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* #88 Liga Nacional Interescolas Opt-In */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
        <div className="flex items-start gap-2.5">
          <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <span>Liga Nacional Interescolas (#88)</span>
              <Globe2 className="h-3.5 w-3.5 text-amber-600" />
            </p>
            <p className="text-[11px] text-slate-600">
              Permite que a escola participe de desafios semanais e ranking
              agregado entre instituições parceiras (apenas média da escola, sem
              expor dados pessoais dos alunos).
            </p>
          </div>
        </div>
        <button
          type="button"
          data-testid="enterprise-national-league-toggle"
          disabled={!canEdit}
          onClick={handleToggleLeague}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer disabled:opacity-50 ${
            nationalLeagueOptIn
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border border-slate-300 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {nationalLeagueOptIn ? 'Participando da Liga' : 'Ativar Opt-In na Liga'}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
        <div>
          <p className="text-xs font-bold text-slate-900">
            Política de Checkpoint Curricular (CUR-08 / PROF-05)
          </p>
          <p className="text-[11px] text-slate-600">
            No modo <strong>Suave (soft)</strong>, a plataforma recomenda concluir o checkpoint mas permite avançar. No modo <strong>Estrito (strict)</strong>, o próximo módulo exige checkpoint aprovado (unidades já concluídas nunca são bloqueadas).
          </p>
        </div>
        <button
          type="button"
          data-testid="enterprise-gate-mode-toggle"
          disabled={!canEdit}
          onClick={handleToggleGateMode}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer disabled:opacity-50 ${
            curriculumGateMode === 'strict'
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : 'border border-slate-300 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {curriculumGateMode === 'strict' ? 'Modo Estrito (strict)' : 'Modo Suave (soft)'}
        </button>
      </div>
    </section>
  );
}
