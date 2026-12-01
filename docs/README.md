<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v15.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.550` unidades base + `408` unidades de Trilhas Especializadas inéditas (`24` por idioma)**, **Jornal FluentBridge 2.0 (5 categorias temáticas + arquivo 14d no R2 + *Dictation Gap-Fill* + barra de 4 etapas guiadas)**, **Colocações & Phrasal Verbs**, **Exame Oral Encadeado**, **Espectrograma Fonêmico Leve**, **Live Classroom 2.0 (Google Meet/Calendar 1-clique + Transcrição/Ata)**, **White-Label Avançado (favicon dinâmico, login institucional & assinatura digital)**, **Clube de Leitura & Gincana Entre Turmas**, **100% do Ciclo 3 concluído (`24/24` itens P0–P2)** e **Novo Ciclo 4 (`v15.1 → v17.0`)** (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap).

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

## Resumo Executivo (`v15.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`408` unidades em 4 Trilhas Especializadas (`24`/idioma, `0` colisões)**, **`605` conceitos visuais**, **IRT/CAT + `optionBalancer.ts`**, **Jornal 2.0 (5 categorias + arquivo 14d + *Dictation Gap-Fill* + 4 etapas guiadas)**, **Colocações & Phrasal Verbs (`VocabReview`)** e **FSRS opcional** |
| **Voz, IA, Live & Imersão** | **Chamada Full-Duplex com Barge-In `< 150ms`**, **Espectrograma Fonêmico Leve (`SpeakingStepView`)**, **Exame Oral Encadeado (`MockExamHub`)**, **Roleplay Ramificado + TTS Progressivo**, **Live Classroom 2.0 (Google Meet/Calendar 1-clique + Transcrição/Ata + data dinâmica + agendador 2 passos)**, **Legendas Karaokê** e **Comparador de Sotaques** |
| **Engajamento, B2B & Performance** | **White-Label Avançado (favicon dinâmico, login `?escola=<slug>`, assinatura digital no diploma)**, **Clube de Leitura & Gincana Entre Turmas (`CommunityHub`)**, **Heatmap CEFR + Boletim 1:1**, **Pré-carregamento Preditivo**, **Compactação Outbox + Resolução Visual de Conflitos**, **Auditoria Worker Admin (`/api/admin/quotas`)** e **Web Worker de Busca** |
| **Interfaces & Plataformas** | Web/PWA (`https://fluentbridge.pages.dev`, bundle `index` `< 320 kB`, `0 > 500 kB`), Edge API `v15.0.0` (`https://fluentbridge-api.silaswf.workers.dev`), Windows `.exe`, Android `.apk`/`.aab`, iPhone/iPad Safari PWA (`$0/ano`, Apple App Store fora do roadmap) |
| **Qualidade, Ciclo 3 & Ciclo 4** | `tsc --noEmit` (`0` erros) · `lint:headers` (`100%` `@file`) · `lint:rls` (`20` tabelas RLS, `53` políticas idempotentes, `9` multi-tenant) · `@axe-core` (`0` violações WCAG 2.1 AA) · **Ciclo 3 `100%` concluído (`24/24` P0–P2)** · **Ciclo 4 (`v15.1 → v17.0` · `28` propostas `P0–P3`) catalogado** |
