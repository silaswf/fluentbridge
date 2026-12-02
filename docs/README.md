<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v18.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.550` unidades base + `408` unidades de Trilhas Especializadas inéditas (`24` por idioma)**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Sessão Real-Time `/api/voice-session` + Alinhamento IPA + Shadowing Cronometrado (`0.85x→1.15x`) + Diálogos Multi-Sotaque**, **Sala ao Vivo 2.5 (Reagendamento, Exclusão, Agenda Semanal Recorrente & Sala Fixa Permanente)**, **Ícone Oficial Multiplataforma (`v18.0.0`)**, **CRDT Sync Engine (`#82`) + Compressão Gzip/Opus + Virtualização O(1) + Background Fetch Wi-Fi**, **SSO Corporativo + LTI 1.3 + Certificados QR/SHA-256 (`/verificar?cert=...`) + Moderação IA + Liga Nacional**, **Design Tokens & Alto Contraste WCAG AAA (`tokens.css`)**, **Observabilidade (`X-Correlation-Id` + RUM `/api/rum`) + CSP estrita**, **100% dos Ciclos 1–4 concluídos** (`#76` Multi-Campus excluído por decisão do proprietário), **entrega `v18.0.0` concluída** e **Ciclo 5 (`v18.1 → v20.0` · Fases 18–22 · Propostas `#90–#115`) catalogado** (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap).

---

## Estrutura Consolidada (`5` Documentos Mestre)

| Documento | Foco | Conteúdo Principal |
| --- | --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Produto & Uso (Passo a Passo) | Enciclopédia funcional detalhada de todas as telas, botões, algoritmos (SM-2, FSRS, CAT, VAD, CRDT), **Sala ao Vivo 2.5 (reagendamento, agenda recorrente e Hub Sala Fixa)**, SSO/LTI 1.3, verificação pública `/verificar?cert=...`, moderação IA, Liga Nacional, modos offline, Estúdio do Professor e Admin Mestre. |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Engenharia & Infraestrutura | Stack Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`), **pipeline de ícones `v18.0.0` (`scripts/make-icons.mjs`)**, Cloudflare Worker (`/api/lti/*`, `/api/certificates/*`, `/api/moderate`, `/api/google-meet/*`, `/api/admin/quotas`, R2 `206 Range`), **Supabase Seção 16 (`v18.0.0`)** e CI/CD. |
| **[03 — Auditoria 360° & Análise de Mercado](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | Auditoria Zero-Based & Estratégia | Ciclos 1–4 `100%` concluídos + entrega **`v18.0.0`** (Scorecard **`9.95 / 10`**) + **Seção 7: Auditoria Zero-Based Pós-`v18.0.0` & Propostas do Ciclo 5 (`#90–#115`)** em 5 eixos estratégicos. |
| **[04 — Roadmap & Evolução (`v1.0 → v20.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Histórico & Ciclo 5 (`v18.1 → v20.0`) | Ciclos `v1.0 → v18.0` (Fases 1–17 + `v18.0.0`) concluídos, **Parte 5: Ciclo 5 (`v18.1 → v20.0` · Fases 18–22 · `#90–#115`)** e Parte 6 opcional (`#115`). |
| **[CHANGELOG Completo](../CHANGELOG.md)** | Histórico de Versões | Registro cronológico de commits, tags e entregas por versão (até `v18.0.0`). |

---

## Resumo Executivo (`v18.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`408` unidades em Trilhas Especializadas (`24`/idioma, `0` colisões)**, **`605` conceitos visuais**, **16 tipos de exercícios**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Jornal 2.0** e **FSRS/SM-2 + Colocações** |
| **Voz, IA, Live 2.5 & Imersão** | **Sessão `/api/voice-session` (RTT) + Full-Duplex Barge-In `< 150ms`**, **Alinhamento IPA + Shadowing `0.85x→1.15x`**, **Exame Oral Encadeado**, **Diálogos Multi-Sotaque (17 idiomas)** e **Sala ao Vivo 2.5 (Reagendamento/Exclusão RBAC + Agenda Semanal Recorrente + Sala Fixa Permanente + Hub `fixed-classroom-hub`)** |
| **Local-First 2.0 & Mobile** | **CRDT Sync Engine (`crdtSyncEngine.ts`, Vector Clock + LWW-Element-Set + `rescheduledAt` + `deletedLiveSessionIds`)**, **persistência do último idioma (`fluentbridge_last_lang_v1`)**, **compressão Gzip/Opus (`audioDb.ts`)**, **Virtualização O(1) (`VirtualList.tsx`)** e **Background Fetch Wi-Fi (`public/sw.js`)** |
| **B2B 5.0, Credenciais & Identidade** | **Ícone Oficial Multiplataforma `v18.0.0` (Web/PWA/iOS/Google OAuth 120×120/Windows/Android)**, **SSO Workspace/Entra/OIDC**, **LTI 1.3**, **Billing B2B opcional (`billingEnabled: false`)**, **Certificados QR/SHA-256 (`/verificar?cert=...`)**, **Moderação IA**, **Liga Nacional**, **RBAC 4 níveis** e **Design Tokens AAA (`>= 7:1`)** |
| **Interfaces, Banco & Qualidade** | Web/PWA (`https://fluentbridge.pages.dev`, CSP estrita), Edge API (`https://fluentbridge-api.silaswf.workers.dev`), **Supabase Seção 16 (`v18.0.0`)**, Windows `.exe`, Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`) · **Ciclo 5 (`v18.1 → v20.0` · Fases 18–22 · `#90–#115`) planejado** |
