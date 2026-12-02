<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v17.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.550` unidades base + `408` unidades de Trilhas Especializadas inéditas (`24` por idioma)**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Sessão Real-Time `/api/voice-session` + Alinhamento IPA + Shadowing Cronometrado (`0.85x→1.15x`) + Diálogos Multi-Sotaque**, **CRDT Sync Engine (`#82`) + Compressão Gzip/Opus + Virtualização O(1) + Background Fetch Wi-Fi**, **SSO Corporativo + LTI 1.3 + Certificados QR/SHA-256 (`/verificar?cert=...`) + Moderação IA + Liga Nacional**, **Design Tokens & Alto Contraste WCAG AAA (`tokens.css`)**, **Observabilidade (`X-Correlation-Id` + RUM `/api/rum`) + CSP estrita**, **100% dos Ciclos 1–3 concluídos** e **Fases 13–17 do Ciclo 4 concluídas na `v17.0.0`** (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap; `#76` Multi-Campus excluído por decisão do proprietário).

---

## Estrutura Consolidada (`5` Documentos Mestre)

| Documento | Foco | Conteúdo Principal |
| --- | --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Produto & Uso (Passo a Passo) | Enciclopédia funcional detalhada de todas as telas, botões, algoritmos (SM-2, FSRS, CAT, VAD, CRDT), SSO/LTI 1.3, verificação pública `/verificar?cert=...`, moderação IA, Liga Nacional, modos offline, Estúdio do Professor e Admin Mestre. |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Engenharia & Infraestrutura | Stack Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`), Cloudflare Worker (`/api/lti/*`, `/api/certificates/*`, `/api/moderate`, `/api/google-meet/*`, `/api/admin/quotas`, R2 `206 Range`), Supabase RLS/Sync (Seção 15 `v12→v17`) e CI/CD. |
| **[03 — Auditoria 360° & Análise de Mercado](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | Auditoria Zero-Based & Estratégia | Ciclos 1–3 `100%` concluídos e **Ciclo 4 (`v15.1 → v17.0` · Fases 13–17 concluídas · `27/28` propostas `P0–P2`, `#76` excluído)** + benchmark competitivo atualizado. |
| **[04 — Roadmap & Evolução (`v1.0 → v17.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Histórico & Ciclo 4 Concluído | Ciclos `v1.0 → v17.0` (Fases 1–17) concluídos e Parte 5 opcional (`#89 P3`). |
| **[CHANGELOG Completo](../CHANGELOG.md)** | Histórico de Versões | Registro cronológico de commits, tags e entregas por versão. |

---

## Resumo Executivo (`v17.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`408` unidades em Trilhas Especializadas (`24`/idioma, `0` colisões)**, **`605` conceitos visuais**, **16 tipos de exercícios**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Jornal 2.0** e **FSRS/SM-2 + Colocações** |
| **Voz, IA, Live & Imersão** | **Sessão `/api/voice-session` (RTT) + Full-Duplex Barge-In `< 150ms`**, **Alinhamento IPA fonema-a-fonema + Shadowing Cronometrado (`0.85x→1.15x`) + Espectrograma Leve**, **Exame Oral Encadeado**, **Diálogos Multi-Sotaque (17 idiomas)** e **Live Classroom 2.0 (Meet 1-clique + Ata)** |
| **Local-First 2.0 & Mobile** | **CRDT Sync Engine (`crdtSyncEngine.ts`, Vector Clock + LWW-Element-Set)**, **persistência do último idioma (`fluentbridge_last_lang_v1` + `activeLanguageUpdatedAt` + guard `isAutomatedBrowserSession()`)**, **compressão Gzip/Opus no IndexedDB (`audioDb.ts`)**, **Virtualização O(1) (`VirtualList.tsx`)** e **Background Fetch Wi-Fi (`public/sw.js`)** |
| **B2B 5.0, Credenciais & Comunidade** | **SSO Google Workspace / Microsoft Entra ID / OIDC**, **LTI 1.3 (`/api/lti/*` Canvas/Moodle/Classroom)**, **Billing B2B opcional (`billingEnabled: false`)**, **Verificação Pública de Certificados (`/verificar?cert=...`, QR SVG + SHA-256)**, **Moderação IA (`/api/moderate`)**, **Liga Nacional Interescolas**, **RBAC 4 níveis** e **Design Tokens AAA (`>= 7:1`)** |
| **Interfaces, Banco & Qualidade** | Web/PWA (`https://fluentbridge.pages.dev`, CSP estrita), Edge API `v17.0.0` (`https://fluentbridge-api.silaswf.workers.dev`), **Supabase Seção 15 (`v12→v17`)**, Windows `.exe`, Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`) · **Ciclo 4 Fases 13–17 concluídas (`27/28`, `#76` excluído)** |
