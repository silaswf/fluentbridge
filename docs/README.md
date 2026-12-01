<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v13.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.550` unidades base + `408` unidades de Trilhas Especializadas inéditas (`24` por idioma)**, **Jornal FluentBridge modelo *Breaking News English***, **Balanceador de Alternativas**, **Speaking Shadowing Integrado**, **Live Classroom (Jitsi + Google Meet + MS Teams + `.ics`)**, **Pomodoro + Atalhos `?` + Retrospectiva + Mural Escolar**, **Novo Ciclo de Evolução (`v13.1 → v15.0`)** e **Estúdio do Professor + Admin Mestre**.

---

## Estrutura Consolidada (`5` Documentos Mestre)

| Documento | Foco | Conteúdo Principal |
| --- | --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Produto & Uso (Passo a Passo) | Enciclopédia funcional detalhada de todas as telas, botões, algoritmos (SM-2, CAT, VAD, dificuldade adaptativa), atalhos de teclado, modos offline, Estúdio do Professor e Admin Mestre. |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Engenharia & Infraestrutura | Stack Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`), Cloudflare Worker `v9.0.0` (`8` endpoints, R2 `206 Range`, cotas), Supabase RLS/Sync e CI/CD. |
| **[03 — Auditoria 360° & Análise de Mercado](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | Auditoria Zero-Based & Estratégia | Telemetria real pós-`v11.5.0`/`v11.6.0` (`357` arquivos, `330.387` linhas, Top 15 LOC, Top 10 chunks `dist/`), scorecard `9.26/10`, SWOT competitivo e catálogo de `37` oportunidades `P0–P3` (incl. Jornal Multinível). |
| **[04 — Roadmap & Evolução (`v1.0 → v13.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Histórico & Novo Ciclo | Ciclo `v1.0 → v11.6` 100% concluído e roadmap de evolução (`v11.8 → v13.0`: novos exercícios, Jornal Real Multinível CEFR, IA 3.0, FSRS, B2B 3.0, refatoração e Delta Sync primário). |
| **[CHANGELOG Completo](../CHANGELOG.md)** | Histórico de Versões | Registro cronológico de commits, tags e entregas por versão. |

---

## Resumo Executivo (`v13.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`408` unidades em 4 Trilhas Especializadas (`24`/idioma, `0` colisões)**, **`605` conceitos visuais**, **`optionBalancer.ts`**, `word_bank`, `spot_error`, **Jornal modelo *Breaking News English*** e **FSRS opcional** |
| **Voz, IA, Live & Imersão** | **Speaking com Shadowing Integrado**, **Roleplay Ramificado + TTS Progressivo**, **Writing Coach IA + Prosódia**, **Live Classroom (Jitsi + Google Meet + MS Teams + `.ics` + Guia)**, **Legendas Karaokê** e **Comparador de Sotaques** |
| **Engajamento, B2B & Offline** | **Pomodoro + Atalhos `?` + Retrospectiva Semanal**, **Mural de Avisos Escolar**, **Card Continuar + 12 Medalhas PNG**, **Boletim Mensal (CSV/PDF)**, **Provas Customizadas**, **Delta Sync primário**, **Cache LRU 150 MB** e **Telemetria LGPD** |
| **Interfaces & Plataformas** | Web/PWA (`https://fluentbridge.pages.dev` com `public/_headers` CSP endurecida e **Dark Mode WCAG AA blindado**), Edge API `v13.0.0` (`https://fluentbridge-api.silaswf.workers.dev`), Windows `.exe`, Android `.apk`/`.aab`, iPhone/iPad Safari PWA (`$0/ano`) |
| **Qualidade & Ciclo 3** | `tsc --noEmit` (`0` erros) · `lint:headers` (`420/420` `@file`) · `vitest` (**`42` suítes / `201` testes verdes**) · `playwright` (**`32/32` fluxos E2E**) · `0` chunks > 500 kB · **Ciclos `P0` (6/6), `P1` (19/19) e `P2` (11/11) 100% concluídos** + **Novo Ciclo 3 (`v13.1 → v15.0`)** documentado |
