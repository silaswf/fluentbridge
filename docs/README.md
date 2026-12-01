<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v16.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.550` unidades base + `408` unidades de Trilhas Especializadas inéditas (`24` por idioma)**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Sessão Real-Time `/api/voice-session` + Alinhamento IPA + Shadowing Cronometrado (`0.85x→1.15x`) + Diálogos Multi-Sotaque**, **Área do Aluno (`Meu Progresso 360°`, `AccountSecurityCard`) + Onboarding 60s**, **Jornal FluentBridge 2.0**, **Live Classroom 2.0**, **White-Label Avançado + RBAC 4 níveis**, **Design Tokens & Alto Contraste WCAG AAA (`tokens.css`)**, **Observabilidade (`X-Correlation-Id` + RUM `/api/rum`) + CSP estrita**, **100% dos Ciclos 1–3 concluídos** e **Fases 13–15 do Ciclo 4 concluídas na `v16.0.0`** (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap).

---

## Estrutura Consolidada (`5` Documentos Mestre)

| Documento | Foco | Conteúdo Principal |
| --- | --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Produto & Uso (Passo a Passo) | Enciclopédia funcional detalhada de todas as telas, botões, algoritmos (SM-2, CAT, VAD, dificuldade adaptativa), atalhos de teclado, modos offline, Estúdio do Professor e Admin Mestre. |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Engenharia & Infraestrutura | Stack Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`), Cloudflare Worker (`/api/google-meet/*`, `/api/admin/quotas`, R2 `206 Range`), Passo a Passo Google Meet/Calendar API, Supabase RLS/Sync e CI/CD. |
| **[03 — Auditoria 360° & Análise de Mercado](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | Auditoria Zero-Based & Estratégia | Ciclo 3 `100%` concluído (`24/24` P0–P2), benchmark competitivo atualizado e **Ciclo 4 de Evolução (`v15.1 → v17.0` · 28 propostas `P0–P3` em 7 eixos)**. |
| **[04 — Roadmap & Evolução (`v1.0 → v17.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Histórico & Novo Ciclo 4 | Ciclos `v1.0 → v15.0` 100% concluídos e roadmap do **Ciclo 4 (`v15.1 → v17.0` · Fases 13–17)**. |
| **[CHANGELOG Completo](../CHANGELOG.md)** | Histórico de Versões | Registro cronológico de commits, tags e entregas por versão. |

---

## Resumo Executivo (`v16.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`408` unidades em Trilhas Especializadas (`24`/idioma, `0` colisões)**, **`605` conceitos visuais**, **16 tipos de exercícios**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Jornal 2.0** e **FSRS/SM-2 + Colocações** |
| **Voz, IA, Live & Imersão** | **Sessão `/api/voice-session` (RTT) + Full-Duplex Barge-In `< 150ms`**, **Alinhamento IPA fonema-a-fonema + Shadowing Cronometrado (`0.85x→1.15x`) + Espectrograma Leve**, **Exame Oral Encadeado**, **Diálogos Multi-Sotaque (17 idiomas)** e **Live Classroom 2.0 (Meet 1-clique + Ata)** |
| **Engajamento, B2B & Acesso** | **Área do Aluno (`Meu Progresso 360°`, `AccountSecurityCard`) + Onboarding 60s**, **Google OAuth com vinculação automática + Recuperação de Senha**, **RBAC 4 níveis** (Perfil Docente restrito, Coordenador com Chave Gemini própria da escola, Admin Mestre), **Design Tokens + Alto Contraste WCAG AAA (`>= 7:1`)** |
| **Interfaces & Plataformas** | Web/PWA (`https://fluentbridge.pages.dev`, CSP estrita sem `'unsafe-inline'` em `script-src`), Edge API `v16.0.0` (`https://fluentbridge-api.silaswf.workers.dev`, `X-Correlation-Id` + `/api/rum`), Windows `.exe`, Android `.apk`/`.aab`, iPhone/iPad Safari PWA (`$0/ano`, Apple App Store fora do roadmap) |
| **Qualidade & Ciclo 4** | `tsc --noEmit` (`0` erros) · `lint:headers` (`100%` `@file`) · `lint:rls` · `scripts/load-test-worker.mjs` · `@axe-core` WCAG AA/AAA · **Ciclos 1–3 `100%` (`60/60`)** · **Ciclo 4 Fases 13–15 concluídas (`16/28`: `#62–#73`, `#78–#81`)** |
