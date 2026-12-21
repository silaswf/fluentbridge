<!-- @file docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques (17 idiomas × 65 sotaques) do FluentBridge Academy -->

# FluentBridge Academy — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques

> **Versão do documento:** `2.4.0` (Base: `v25.0.0` / Cloudflare Worker **`v22.8.0`** — Azure `F0` Tier 2A ativo nos 17 idiomas)
> **Resumo Rápido (`v25.0.0`): Feito vs. Falta**
> - ✅ **Feito (`AUD-01` a `AUD-18`):** incluindo `preferredDialectCode` no `PlacementTestModal` e selo explícito quando áudio é pulado.
> - ⏳ **Falta (ver Adendo no final e [docs/03](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3.3):** **`AUD-20`/`A7`** (`P1`, escuta humana nativa dos **17 idiomas × 65 sotaques** — hoje **`NÃO AVALIADO AUDITIVAMENTE`**) e **`AUD-19`** (`P3`, rodar sonda `audio-sanity-probe.mjs` autenticada em stage incluindo roteiros do placement).

---

## PARTE 1 — Arquitetura Atual do Sistema de Áudio

### 1.1 Mapa de Fluxo Ponta a Ponta (TTS)

```mermaid
flowchart TD
  UI["20 Componentes de UI (DualAudioButtons, LessonPlayer, AITutor, TipsLibrary, NewsHub, Podcasts, Videos, Exams, etc.)"] --> SP["src/utils/speech.ts (speakText / speakTextAsync / fetchNeuralTtsDetailed)"]
  SP --> CACHE["src/utils/speechAudioCache.ts (tts-v7 · FNV-1a 64-bit · via audioDb.ts)"]
  CACHE -->|"Cache Hit (Tier 1)"| AUDIO["HTMLAudioElement (playbackRate seguro zh/ja [0.8,1.15], preservesPitch=true)"]
  CACHE -->|"Cache Miss"| AUTH["src/utils/workerApiClient.ts (JWT Supabase · Authorization Bearer · cooldown 401)"]
  AUTH --> WORKER["Cloudflare Worker /api/tts (v22.4.0 · auth + rate limit + cota diária R2)"]
  WORKER --> EDGE["Cloudflare Edge Cache (tts/v7/gemini-neural-tts · max-age=604800)"]
  EDGE -->|"Miss"| R2["Cloudflare R2 (fluentbridge-media · tts/v7 SHA-256)"]
  R2 -->|"Miss"| T1["Tier 1: Gemini 2.5 Flash Preview TTS (AbortController 8-18s)"]
  T1 -->|"Falha / 429 / Timeout"| T2A["Tier 2A: Azure AI Speech F0 Neural (17 idiomas / 65 sotaques · 15k chars/dia R2)"]
  T2A -->|"Falha / Cota"| T2B["Tier 2B: Deepgram Aura-2 (en/es)"]
  T2B -->|"Falha ou outros 15 idiomas"| T3["Tier 3: Google Translate TTS chunked (<=180 chars)"]
  T1 -->|"Cacheavel (Edge 7d + R2)"| EDGE
  T2A -->|"X-TTS-Fallback: true · no-store / BYPASS (nao polui T1)"| CACHE
  T2B -->|"X-TTS-Fallback: true · no-store / BYPASS (nao polui T1)"| CACHE
  T3 -->|"X-TTS-Fallback: true · no-store / BYPASS (nao polui T1)"| CACHE
  SP -->|"fetchNeuralTtsDetailed() === null (401/offline/erro)"| T4["Tier 4: src/utils/webSpeechFallback.ts (waitForVoicesReady 250ms · timeout 3-45s)"]
```

### 1.2 Mapa de Dependências por Funcionalidade

| Funcionalidade | Componentes principais | Mecanismo de áudio | Cache / Armazenamento |
| --- | --- | --- | --- |
| **Vocabulário & Flashcards** | `VocabReview.tsx`, `DualAudioButtons.tsx` | `speakText` → `/api/tts` → Tier 4 | IndexedDB TTS + Edge + R2 |
| **Lições & Exercícios** | `LessonPlayer.tsx`, `MicroLessonModal.tsx`, `ExpressReviewModal.tsx` | `speakText` / `DualAudioButtons` | IndexedDB TTS + Edge + R2 |
| **Listening & Minimal Pairs** | `LessonPlayer.tsx` (`listening`, `dictation`, `picture_choice`, `minimal_pairs`) | `speakText` → `/api/tts` → Tier 4 | IndexedDB TTS + Edge + R2 |
| **Pronúncia & Repetição (STT)** | `LessonPlayer.tsx`, `AITutor.tsx`, `speech.ts` (`startSpeechRecognition`) | Web Speech API (browser) → fallback Cloud Whisper `/api/stt` | Gravação local `audioDb.ts` (cap 150 MB) + Supabase `fb-audio` (retenção 60d) |
| **Diálogos & Podcasts** | `PodcastImmersionView.tsx`, `AccentComparatorBar.tsx` | `speakText` com troca de `langCode` / `accent` | IndexedDB TTS + Edge + R2 |
| **Tutor IA & Debate Multi-Locutor** | `AITutor.tsx`, `realtimeVoiceSession.ts` | `speakText` (`autoSpeak`) + `/api/voice-session` (RTT/fallback) | IndexedDB TTS + Edge + R2 |
| **Vídeos Interativos & YouTube Lab** | `InteractiveVideoView.tsx`, `YouTubeStudyLab.tsx` | Vídeo externo + `speakText` em vocabulário/legendas | IndexedDB TTS (apenas TTS) |
| **Leitores Graduados & Dicas** | `GradedReadersView.tsx`, `TipsLibrary.tsx`, `GrammarDrillLab.tsx`, `ScriptStrokeTrainer.tsx` | `DualAudioButtons` (compacto/padrão) | IndexedDB TTS + Edge + R2 |
| **Jornal Diário** | `NewsHub.tsx` | `DualAudioButtons` + `speakText` | IndexedDB TTS + Edge + R2 |
| **Tradutor do Curso** | `CourseTranslatorView.tsx` | `speakText` | IndexedDB TTS + Edge + R2 |
| **Caderno de Erros** | `MistakeNotebookView.tsx` | `speakText` | IndexedDB TTS + Edge + R2 |
| **Modo Hands-Free** | `HandsFreeAudioModal.tsx` | `speakTextAsync` sequencial | IndexedDB TTS + Edge + R2 |
| **Trilhas Pro & Sobrevivência** | `SpecializedTracksHub.tsx` → `LessonPlayer.tsx` | `speakText` / `DualAudioButtons` | IndexedDB TTS + Edge + R2 |
| **Exames & Checkpoints** | `TrailCheckpointModal.tsx`, `MockExamsView.tsx` | `speakText` quando aplicável | IndexedDB TTS + Edge + R2 |
| **Estúdio do Professor** | `TeacherStudio.tsx` | Reprodução de áudio do aluno (`cloudAudioStorage.ts` → `fb-audio` / Data URL) | Supabase Storage `fb-audio` |
| **Pacotes Offline** | `offlineUnitPack.ts` | `fetchNeuralTtsBlob` + Cache API (`fb-offline-packs-v1` SVGs) | IndexedDB TTS + Cache API |
| **Pré-carregamento Preditivo** | `predictivePrefetch.ts`, `LearningPath.tsx` | `fetchNeuralTtsBlob({ prefetch: true })` em idle (respeita `saveData`) | IndexedDB TTS + Edge + R2 |
| **Efeitos Sonoros (UI)** | `soundFx.ts`, `PomodoroFocusWidget.tsx` | Web Audio API (osciladores locais `sine`) | Nenhum (local determinístico) |

### 1.3 Inventário de Caches e Armazenamentos de Áudio

| Camada | Local / Nome | Finalidade | Chave atual | Retenção / Cap |
| --- | --- | --- | --- | --- |
| **IndexedDB (TTS)** | `fluentbridge_audio_v1` (via `audioDb.ts` / `speechAudioCache.ts`) | Cache local apenas de sínteses **Tier 1** | `tts-v7:{normLocale}:{voiceTag}:{len}:{fnv1a64}` | Limpeza seletiva em `SettingsModal` (`clearTtsAudioCache()`); **compartilha pool LRU `150 MB` com Speaking (ver `AUD-12`)** |
| **IndexedDB (Gravações)** | `fluentbridge_audio_v1` (`audioDb.ts`) | Gravações de Speaking do aluno (gzip/Opus) | ID da submissão/clipe | LRU `150 MB` **compartilhado com `tts-v7` (ver `AUD-12`)** |
| **Cache API (Offline)** | `fb-offline-packs-v1` (`offlineUnitPack.ts`) | Ilustrações SVG das unidades baixadas | URL do SVG | Manual (`clearOfflinePackCache`) |
| **Cloudflare Edge Cache** | Cache API do Worker (`routes/tts.js`) | Cache de borda isolado para TTS neural Tier 1 | `tts/v7/gemini-neural-tts/{model}/p7/{locale}` + texto | `7 dias` (`max-age=604800`); Tier 2A/2B/3 em `no-store` (ver `AUD-11`) |
| **Cloudflare R2** | Bucket `fluentbridge-media` (`routes/tts.js`) | Cache persistente global de TTS neural Tier 1 | `tts/v7/...` (SHA-256) | Persistente (somente Tier 1) |
| **Supabase Storage** | Bucket `fb-audio` (`cloudAudioStorage.ts`) | Áudio de Speaking enviado para correção | `speaking/{submissionId}.{ext}` | `60 dias` (`AGENTS.md §3`) |

---

## PARTE 2 — Diagnóstico Técnico (Causas-Raiz da Inconsistência entre Vozes Naturais e Robóticas)

> **Resumo executivo:** A variação abrupta entre uma voz neural natural e uma voz robótica dentro da mesma sessão **não é aleatória**. Ela decorre de **10 falhas arquiteturais comprovadas no código**: um modelo secundário inexistente no Gemini, ausência de timeout no `fetch` do Tier 1, fallback assimétrico (15 de 17 idiomas caem direto para Google Translate TTS truncado em 200 caracteres), poluição permanente do cache Edge/R2 por áudio Deepgram no mesmo slot do Gemini, e degradação 100% silenciosa no cliente.

| ID | Severidade | Causa-raiz comprovada | Evidência exata no código | Impacto no usuário |
| --- | --- | --- | --- | --- |
| **AUD-01** | **P0** | **Modelo secundário Gemini inexistente + ausência de timeout** | **CORRIGIDO (`v22.3.0`)**: removido `'gemini-3.8-flash-lite-tts'`; adicionado `AbortController` timeout (`8–18s`) e retry curto para `429`/`5xx`. | Eliminado desperdício de tempo em modelo inexistente. |
| **AUD-02** | **P0** | **Abismo assimétrico de fallback (15 de 17 idiomas sem Tier 2 neural)** | **RESOLVIDO (`v22.4.0`)**: **Azure AI Speech `F0` Neural (`azureTts.js`)** ativado como **Tier 2A** para **todos os 17 idiomas / 65 sotaques** (cota diária de `15.000 chars/dia` no R2 ≈ 450k/mês < 500k/mês grátis), seguido de **Tier 2B** Deepgram Aura-2 (`en`/`es`) e **Tier 3** Google Translate chunked (`≤180` chars). | Fallback neural realista em todos os 17 idiomas sem poluir o cache do Tier 1. |
| **AUD-03** | **P0** | **Poluição permanente do cache Edge e R2 por Tier 2 (Deepgram)** | **CORRIGIDO (`v22.3.0` / `v24.3.0`)**: namespace isolado `tts/v7/gemini-neural-tts/{model}/p7/{locale}` e `tts-v7:` no IndexedDB. Nem Tier 2 nem Tier 3 jamais gravam no slot do Tier 1 (`Cache-Control: no-store`, `X-TTS-Cache: BYPASS`). | Zero mistura permanente de timbres entre frases do mesmo idioma. |
| **AUD-04** | **P0** | **Degradação 100% silenciosa no cliente e diagnóstico hardcoded** | **CORRIGIDO (`v24.3.0`)**: `fetchNeuralTtsDetailed` propaga provedor/model/tier/motivo; `DualAudioButtons` exibe chip discreto `"Voz básica"` (Tier 3) / `"Voz offline"` (Tier 4); `AdminVoicesTab` mostra telemetria ao vivo sem PII; `getSelectedVoiceLabels()` reporta offline/fallback honestamente. | Usuário e suporte sempre sabem quando um fallback está ativo. |
| **AUD-05** | **P1** | **Guardrail rígido demais para textos curtos descarta áudio neural válido** | **CORRIGIDO (`v22.3.0`)**: limite relaxado de `216_000` bytes (~4,5s) para `480_000` bytes (~10s PCM 24kHz). | Saudações e palavras curtas com pausa natural não são mais descartadas. |
| **AUD-06** | **P1** | **Limitações estruturais do Tier 4 (`webSpeechFallback.ts`)** | **CORRIGIDO (`v24.3.0`)**: `waitForVoicesReady(250)` antes de sintetizar e timeout proporcional ao texto/velocidade (`3s–45s`) limpo em `onend`/`onerror`. | Reduz cortes prematuros e seleção vazia de voz inicial. |
| **AUD-07** | **P1** | **Sotaques regionais via *prompt engineering* + retry sem `languageCode`** | **CORRIGIDO (`v22.3.0` / `v24.3.0`)**: retry sem `languageCode` injeta `[Language: ${cfg.bcp47}]` e emite `X-TTS-Language-Fallback: true`; `regionalAccents.ts` expõe `getAccentFidelity()` (`native_bcp47` vs `prompt_guided`). | Transparência total sobre fidelidade acústica vs prompt. |
| **AUD-08** | **P1** | **Bugs no empacotamento offline (`offlineUnitPack.ts`)** | **CORRIGIDO (`v24.3.0`)**: `downloadCefrPackInBackground` aceita e repassa `dialectCode` ativo (`en-GB`, `pt-BR-RJ`, etc.) e pré-aquece áudios essenciais também no caminho `BackgroundFetchManager`. | Pacotes offline respeitam o sotaque escolhido pelo aluno. |
| **AUD-09** | **P2** | **Truncamentos divergentes + FNV-1a 32-bit no cliente** | **CORRIGIDO (`v22.3.0` / `v24.3.0`)**: `MAX_TTS_CHARS = 750` unificado com corte limpo `clipTtsText()` em fronteira de frase/palavra + hash **FNV-1a 64-bit dual-lane** (16 hex) no IndexedDB. | Reuso consistente e zero corte abrupto no meio da palavra. |
| **AUD-10** | **P2** | **Resampling cliente e falta de gestão do cache TTS na UI** | **CORRIGIDO (`v24.3.0`)**: `computeSafePlaybackRate()` limita `zh`/`ja` a `[0.8, 1.15]`; `SettingsModal` (aba `Offline & Push`) exibe estatísticas e botão `Limpar cache TTS` preservando gravações de Speaking (`audioDb`). | Preserva tons/pitch accent e dá controle ao aluno sobre o cache local. |

> **Observação sobre erro `401` em produção:** quando `workerApiClient.ts` recebe `401` (sessão expirada/não autenticada ou cooldown de 30s), `fetchNeuralTtsBlob` retorna `null` e `speech.ts` aciona silenciosamente Tier 4 (`webSpeechFallback`). O `webSpeechFallback` **não** faz chamadas ao Worker e não cria loop de retry — a causa do som robótico nesse cenário é a queda silenciosa para a voz local do sistema operacional.

---

## PARTE 3 — Matriz Completa de Qualidade (17 Idiomas × 65 Sotaques)

> **Diferenciação obrigatória (§4 e §10):**
> - **Suporte anunciado:** listado em `src/data/regionalAccents.ts`.
> - **Suporte implementado:** mapeado em `cloudflare-worker/routes/ttsVoices.js` (`65/65` exatos via `resolveTtsConfig`) e **`cloudflare-worker/routes/azureTts.js`** (**Tier 2A Azure AI Speech `F0`**, cobrindo `65/65` sotaques com **`40` pares neurais nativos em `40` locales + `25` sub-variantes regionais em `14` grupos compartilhando a voz base do idioma** — ver `AUD-15`).
> - **Funcionamento técnico:** validado por script Node contra `resolveTtsConfig(code, 'female'|'male')` em `2026-12-14` (`65/65` sem fallback desconhecido) + smoke test real do Tier 2A Azure em produção (`pt-BR-FranciscaNeural` `HTTP 200`, `38.304 bytes`; `ja-JP-NanamiNeural` `HTTP 200`, `22.464 bytes`).
> - **Qualidade auditiva:** **`NÃO AVALIADO AUDITIVAMENTE`** nesta rodada (nenhuma escuta humana comparativa executada).
> - **Validação nativa:** **`REVISÃO_HUMANA_PENDENTE`** para todos os 17 idiomas e 65 sotaques.

| Idioma | Código | Região / Sotaque | BCP-47 Worker | Voz Gemini (F / M) | Tier 2 (Deepgram) | Tier 3 (`googleLang`) | Impl. / Téc. | Qualidade Auditiva | Validação Nativa |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `en` | `en-US` | Inglês Americano (Geral) | `en-US` | `Zephyr` / `Puck` | `aura-2-en` (`thalia`) | `en-US` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `en` | `en-GB` | Inglês Britânico (RP / Londres) | `en-GB` | `Aoede` / `Charon` | `aura-2-en` (`pandora`) | `en-GB` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `en` | `en-AU` | Inglês Australiano (Sydney) | `en-AU` | `Zephyr` / `Puck` | `aura-2-en` (`thalia`) | `en-AU` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `en` | `en-CA` | Inglês Canadense (Toronto) | `en-CA` | `Zephyr` / `Puck` | `aura-2-en` (`thalia`) | `en-CA` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `en` | `en-IE` | Inglês Irlandês (Dublin) | `en-IE` | `Zephyr` / `Puck` | `aura-2-en` (`pandora`) | `en-IE` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `en` | `en-GB-SCT` | Inglês Escocês (Edimburgo) | `en-GB` | `Aoede` / `Charon` | `aura-2-en` (`pandora`) | `en-GB` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `en` | `en-IN` | Inglês Indiano (Global Tech) | `en-IN` | `Zephyr` / `Puck` | `aura-2-en` (`thalia`) | `en-IN` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `en` | `en-ZA` | Inglês Sul-Africano | `en-ZA` | `Zephyr` / `Puck` | `aura-2-en` (`thalia`) | `en-ZA` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `es` | `es-ES` | Espanhol da Espanha (Madri) | `es-ES` | `Aoede` / `Charon` | `aura-2-es` (`carina`) | `es-ES` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `es` | `es-MX` | Espanhol Mexicano (CDMX) | `es-MX` | `Zephyr` / `Puck` | `aura-2-es` (`estrella`) | `es` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `es` | `es-AR` | Espanhol Rioplatense (Buenos Aires) | `es-AR` | `Aoede` / `Charon` | `aura-2-es` (`estrella`) | `es-AR` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `es` | `es-CO` | Espanhol Colombiano (Bogotá) | `es-CO` | `Aoede` / `Charon` | `aura-2-es` (`estrella`) | `es-CO` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `es` | `es-CL` | Espanhol Chileno (Santiago) | `es-CL` | `Aoede` / `Charon` | `aura-2-es` (`estrella`) | `es-CL` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `es` | `es-PR` | Espanhol Caribenho (Porto Rico) | `es-PR` | `Aoede` / `Charon` | `aura-2-es` (`estrella`) | `es-PR` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `fr` | `fr-FR` | Francês Parisiense (Padrão) | `fr-FR` | `Aoede` / `Charon` | Nenhum | `fr` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `fr` | `fr-CA` | Francês Quebequense (Canadá) | `fr-CA` | `Zephyr` / `Puck` | Nenhum | `fr-ca` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `fr` | `fr-BE` | Francês Belga (Bruxelas) | `fr-BE` | `Zephyr` / `Puck` | Nenhum | `fr-be` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `fr` | `fr-CH` | Francês Suíço (Genebra) | `fr-CH` | `Zephyr` / `Puck` | Nenhum | `fr-ch` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `it` | `it-IT` | Italiano Padrão (Roma / Florença) | `it-IT` | `Leda` / `Orus` | Nenhum | `it` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `it` | `it-IT-MIL` | Italiano do Norte (Milão) | `it-IT` | `Leda` / `Orus` | Nenhum | `it` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `it` | `it-IT-NAP` | Italiano do Sul (Nápoles) | `it-IT` | `Leda` / `Orus` | Nenhum | `it` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `it` | `it-CH` | Italiano Suíço (Ticino) | `it-IT` | `Leda` / `Orus` | Nenhum | `it` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `de` | `de-DE` | Alemão Padrão (Hochdeutsch) | `de-DE` | `Vindemiatrix` / `Charon` | Nenhum | `de` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `de` | `de-AT` | Alemão Austríaco (Viena) | `de-DE` | `Vindemiatrix` / `Charon` | Nenhum | `de` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `de` | `de-CH` | Alemão Suíço (Zurique) | `de-DE` | `Vindemiatrix` / `Charon` | Nenhum | `de` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `de` | `de-DE-BY` | Alemão Bávaro (Munique) | `de-DE` | `Vindemiatrix` / `Charon` | Nenhum | `de` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ru` | `ru-RU` | Russo de Moscou (Padrão) | `ru-RU` | `Kore` / `Fenrir` | Nenhum | `ru` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ru` | `ru-SPB` | Russo de São Petersburgo | `ru-RU` | `Leda` / `Orus` | Nenhum | `ru` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ru` | `ru-KZ` | Russo da Ásia Central (Almaty) | `ru-RU` | `Leda` / `Orus` | Nenhum | `ru` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ja` | `ja-JP` | Japonês Padrão (Tóquio / Hyōjungo) | `ja-JP` | `Aoede` / `Fenrir` | Nenhum | `ja` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ja` | `ja-KANSAI` | Japonês de Kansai (Osaka / Quioto) | `ja-JP` | `Aoede` / `Fenrir` | Nenhum | `ja` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ja` | `ja-FUK` | Japonês de Kyushu (Fukuoka) | `ja-JP` | `Aoede` / `Fenrir` | Nenhum | `ja` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `zh` | `zh-CN` | Mandarim Padrão (Pequim / Putonghua) | `cmn-CN` | `Kore` / `Puck` | Nenhum | `zh-CN` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `zh` | `zh-TW` | Mandarim de Taiwan (Taipé) | `cmn-TW` | `Kore` / `Puck` | Nenhum | `zh-TW` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `zh` | `zh-SG` | Mandarim de Singapura | `cmn-CN` | `Kore` / `Puck` | Nenhum | `zh-CN` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ar` | `ar-SA` | Árabe Padrão Moderno (Fusha / Golfo) | `ar-XA` | `Sadaltager` / `Alnilam` | Nenhum | `ar` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ar` | `ar-EG` | Árabe Egípcio (Cairo) | `ar-EG` | `Sadaltager` / `Alnilam` | Nenhum | `ar` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ar` | `ar-LB` | Árabe Levantino (Líbano / Beirute) | `ar-XA` | `Sadaltager` / `Alnilam` | Nenhum | `ar` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ar` | `ar-MA` | Árabe Magrebino (Marrocos) | `ar-XA` | `Sadaltager` / `Alnilam` | Nenhum | `ar` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `ar` | `ar-AE` | Árabe do Golfo (Dubai / EAU) | `ar-XA` | `Sadaltager` / `Alnilam` | Nenhum | `ar` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `nl` | `nl-NL` | Holandês dos Países Baixos (Amsterdã) | `nl-NL` | `Despina` / `Schedar` | Nenhum | `nl` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `nl` | `nl-BE` | Flamengo Belga (Antuérpia / Gante) | `nl-BE` | `Despina` / `Schedar` | Nenhum | `nl` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `nl` | `nl-SR` | Holandês do Suriname (Paramaribo) | `nl-NL` | `Despina` / `Schedar` | Nenhum | `nl` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `af` | `af-ZA` | Africâner Padrão (Pretória / Joanesburgo) | `af-ZA` | `Gacrux` / `Iapetus` | Nenhum | `af` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `af` | `af-CPT` | Africâner do Cabo (Cidade do Cabo) | `af-ZA` | `Gacrux` / `Iapetus` | Nenhum | `af` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `af` | `af-NA` | Africâner da Namíbia (Windhoek) | `af-ZA` | `Gacrux` / `Iapetus` | Nenhum | `af` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `sv` | `sv-SE` | Sueco Padrão (Estocolmo) | `sv-SE` | `Callirrhoe` / `Umbriel` | Nenhum | `sv` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `sv` | `sv-GBG` | Sueco da Costa Oeste (Gotemburgo) | `sv-SE` | `Callirrhoe` / `Umbriel` | Nenhum | `sv` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `sv` | `sv-FI` | Sueco da Finlândia (Helsinque) | `sv-SE` | `Callirrhoe` / `Umbriel` | Nenhum | `sv` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `tr` | `tr-TR` | Turco Padrão (Istambul) | `tr-TR` | `Kore` / `Orus` | Nenhum | `tr` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `tr` | `tr-TR-ANK` | Turco da Anatólia Central (Ancara) | `tr-TR` | `Kore` / `Orus` | Nenhum | `tr` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `tr` | `tr-CY` | Turco Cipriota (Lefkoşa) | `tr-TR` | `Kore` / `Orus` | Nenhum | `tr` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `he` | `he-IL` | Hebraico Moderno (Tel Aviv) | `he-IL` | `Zephyr` / `Fenrir` | Nenhum | `iw` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `he` | `he-IL-JER` | Hebraico de Jerusalém | `he-IL` | `Zephyr` / `Fenrir` | Nenhum | `iw` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `he` | `he-IL-SEP` | Hebraico Sefardita / Formal | `he-IL` | `Zephyr` / `Fenrir` | Nenhum | `iw` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `nb` | `nb-NO` | Norueguês Bokmål (Oslo / Østlandet) | `nb-NO` | `Callirrhoe` / `Umbriel` | Nenhum | `no` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `nb` | `nb-NO-BGO` | Norueguês Ocidental (Bergen) | `nb-NO` | `Callirrhoe` / `Umbriel` | Nenhum | `no` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `nb` | `nb-NO-TRD` | Norueguês Central (Trondheim) | `nb-NO` | `Callirrhoe` / `Umbriel` | Nenhum | `no` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `da` | `da-DK` | Dinamarquês Padrão (Copenhague) | `da-DK` | `Despina` / `Schedar` | Nenhum | `da` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `da` | `da-DK-AAR` | Dinamarquês da Jutlândia (Aarhus) | `da-DK` | `Despina` / `Schedar` | Nenhum | `da` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `da` | `da-DK-ODE` | Dinamarquês de Fyn (Odense) | `da-DK` | `Despina` / `Schedar` | Nenhum | `da` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `pt` | `pt-BR-SP` | Português Brasileiro (São Paulo / Neutro) | `pt-BR` | `Aoede` / `Orus` | Nenhum | `pt-BR` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `pt` | `pt-BR-RJ` | Português Brasileiro (Rio de Janeiro) | `pt-BR` | `Aoede` / `Orus` | Nenhum | `pt-BR` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `pt` | `pt-BR-NE` | Português Brasileiro (Nordeste) | `pt-BR` | `Aoede` / `Orus` | Nenhum | `pt-BR` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |
| `pt` | `pt-PT` | Português Europeu (Lisboa) | `pt-PT` | `Leda` / `Charon` | Nenhum | `pt-PT` | Impl. / Téc. 100% | `NÃO AVALIADO AUDITIVAMENTE` | `REVISÃO_HUMANA_PENDENTE` |

### 3.1 Escala Padronizada de Avaliação Auditiva (1 a 5)

| Critério | Pergunta avaliativa | Gatilho de substituição / reconfiguração |
| --- | --- | --- |
| **Naturalidade** | A voz soa humana e fluida (não robótica)? | Nota `< 3` → substituir provedor/voz |
| **Pronúncia** | Fonemas, vogais e consoantes estão corretos? | Nota `< 4` → bloquear para uso pedagógico |
| **Prosódia** | Entonação de perguntas, ênfases e finais de frase é natural? | Nota `< 3` → ajustar prompt/modelo |
| **Ritmo** | Velocidade e pausas são confortáveis e autênticas? | Nota `< 3` → revisar `playbackRate`/pontuação |
| **Sotaque** | Corresponde à variante regional selecionada? | Nota `< 3` → reclassificar como "prompt aproximado" |
| **Clareza** | É fácil distinguir sílabas e fronteiras de palavras? | Nota `< 4` → revisar áudio/codec |
| **Consistência** | Mesma frase em sessões diferentes mantém o mesmo timbre? | Variação perceptível → auditar chave de cache |
| **Inteligibilidade** | O conteúdo é compreendido sem esforço? | Nota `< 4` → descontinuar combinação voz/provedor |

### 3.2 Bateria Padronizada de Testes (12 Categorias Obrigatórias)

Aplicar em cada idioma e variante regional comparando Tier 1 (Gemini), Tier 2 (quando houver), Tier 3 (Google Translate) e Tier 4 (Web Speech):

1. **Palavras isoladas** (ex.: cognatos curtos e pares mínimos).
2. **Frases curtas** (3–6 palavras, ex.: cumprimentos).
3. **Frases longas (`> 200` chars)** — detecta truncamento silencioso do Tier 3.
4. **Perguntas** (sim/não e abertas, validando curva ascendente/descendente).
5. **Afirmações e exclamações** (validando expressividade sem exagero).
6. **Contrações e expressões naturais** (ex.: *I'd've*, *c'est*, *tá*).
7. **Números, datas e horários** (ex.: `2026-12-14`, `14:35`, `1.250,50`).
8. **Nomes próprios** (cidades, pessoas locais e estrangeiras).
9. **Pontuação e pausas** (vírgulas, dois-pontos, travessões e reticências).
10. **Diálogos e conversas cotidianas** (alternância rápida de turnos).
11. **Sons específicos de cada idioma** (`stød` em `da`, tons em `zh`, *pitch accent* em `ja`, R uvular em `fr`/`nb`, guturais `ع/ح` em `ar` e `ע/ח` em `he`, `ı/ğ/ü/ö` em `tr`).
12. **Variantes regionais** (marcadores lexicais/fonéticos ex.: *voseo* `es-AR`, *septante* `fr-BE`, *S chiado* `pt-BR-RJ`, *Kansai* `ja-KANSAI`).

---

## PARTE 4 — Arquitetura Futura Recomendada

### 4.1 Chave de Cache Isolada `tts-v7` (Worker + IndexedDB)
```text
tts-v7:{provider}:{model}:{promptVersion}:{locale}:{speaker}:{sha256(cleanText)}
```
- **Regra inegociável:** áudio de fallback (`X-TTS-Fallback: true`, Tier 3 Google Translate ou Tier 2 Deepgram quando diferente do Tier 1) **nunca** é gravado na chave do provedor neural principal (`gemini-2.5-flash-preview-tts`).
- Unificar teto de texto (`750` chars no cliente e no Worker) e, quando Tier 3 assumir, quebrar sentenças em blocos `≤ 180` chars ou sinalizar explicitamente áudio parcial.

### 4.2 Política de Fallback Transparente
- **Tier 1 (Gemini 2.5 Neural):** Timeout explícito via `AbortController` (`6–8s`); remover modelo inexistente `'gemini-3.8-flash-lite-tts'`.
- **Tier 2 (Provedor neural secundário multilíngue):** avaliar comparativamente provedores com cobertura real nos 15 idiomas restantes antes de qualquer troca global.
- **Tier 3 / Tier 4 (Degraded / Offline):** propagar `{ blob, provider, model, isFallback, fallbackReason }` de `speechAudioCache.ts` até `speech.ts` e exibir indicador discreto (tooltip/chip `"Voz básica/offline"`) em vez de downgrade silencioso.

### 4.3 Schema de Observabilidade Segura (Zero PII / Zero Tokens / Zero Texto Privado)
```json
{
  "event": "tts_playback",
  "locale": "pt-BR-RJ",
  "bcp47": "pt-BR",
  "provider": "gemini-tts",
  "model": "gemini-2.5-flash-preview-tts",
  "speaker": "Aoede",
  "playbackMode": "neural-cache-hit",
  "isFallback": false,
  "fallbackReason": null,
  "cacheStatus": "idb-hit",
  "latencyMs": 18,
  "audioDurationMs": 2340,
  "playbackRate": 1.0,
  "textLengthBucket": "short_1_40"
}
```

### 4.4 Configurações Prosódicas por Grupo Linguístico
- **Línguas tonais / *pitch accent* (`zh`, `ja`):** limitar `playbackRate` do cliente ou gerar variante lenta dedicada no backend para preservar contornos tonais.
- **Línguas RTL (`ar`, `he`):** garantir normalização de pontuação/niqqud antes da síntese e revisão específica de vozes femininas/masculinas.
- **Nórdicos (`sv`, `nb`, `da`):** priorizar avaliação auditiva de vogais e `stød` dinamarquês antes de liberar sotaques regionais como nativos.

---

## PARTE 5 — Plano de Execução por Fases (`A0–A7`)

| Fase | Objetivo | Problemas resolvidos | Componentes | Dep. | Risco | Testes / Critério de aceite | Rollback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **A0** | Inventário, telemetria e bateria automatizada | Baseline de `tts_playback` + remoção de diagnóstico hardcoded | `docs/10`, `webSpeechFallback.ts`, `speech.ts` | — | Baixo | Eventos sem PII emitidos; diagnóstico reflete provedor real | Revert PR |
| **A1** | Corrigir Tier 1 (timeout, modelo 2, guardrail curto) | `AUD-01`, `AUD-05`, `AUD-07` | `cloudflare-worker/routes/tts.js` | A0 | Baixo | Zero retry em modelo inexistente; timeout ≤8s; testes unitários do Worker | Rollback deploy Worker |
| **A2** | Transparência de fallback e Tier 2 multilíngue | `AUD-02`, `AUD-04` | `speechAudioCache.ts`, `speech.ts`, `DualAudioButtons.tsx`, Worker | A1 | Médio | UI sinaliza fallback; comparativo técnico documentado para os 15 idiomas | Feature flag / revert |
| **A3** | Isolamento de cache `tts-v7` + fix `offlineUnitPack` | `AUD-03`, `AUD-08`, `AUD-09`, `AUD-10` | `tts.js`, `speechAudioCache.ts`, `offlineUnitPack.ts`, `SettingsModal.tsx` | A1 | Médio | Zero poluição cruzada Edge/R2/IDB; botão limpar cache TTS; `activeDialect` preservado | Voltar prefixo `v6` |
| **A4** | Otimização de naturalidade, prosódia e velocidade | `AUD-10` (`zh`/`ja`) | `ttsVoices.js`, `speech.ts` | A2 | Baixo | Notas médias ≥ 4/5 nos testes de prosódia/ritmo | Revert config |
| **A5** | Cobertura real de sotaques regionais | `AUD-07` | `regionalAccents.ts`, `ttsVoices.js` | A4 | Médio | Sotaques sem suporte acústico real rotulados como aproximados | Manter rótulos atuais |
| **A6** | Performance, concorrência, cancelamento e mobile/PWA | `AUD-06` (timeout Web Speech, `voiceschanged`) | `webSpeechFallback.ts`, `speech.ts` | A2, A3 | Baixo | Zero sobreposição de áudio, cancelamento imediato ao trocar idioma/aba | Revert PR |
| **A7** | Validação auditiva humana/nativa e auditoria independente | Fechar `REVISÃO_HUMANA_PENDENTE` | 17 idiomas × 65 sotaques + `docs/08` | A0–A6 | Baixo | Planilha assinada por avaliadores nativos (escala 1–5) | Rebaixar variante reprovada |

**Definition of Done por fase:** gates completos do `AGENTS.md §12` (`lint`, `lint:headers`, `lint:rls`, `tsc`, `vitest`, `build`, `playwright`) + evidência de observabilidade sem PII/segredos + separação `§G7`.

---

## PARTE 6 — Governança, Segurança e Limitações Conhecidas

- **Segurança preservada:** `/api/tts` permanece autenticado via JWT Supabase com rate limit por minuto e cota diária no R2 (`/api/admin/quotas`). Nenhum secret (`GEMINI_API_KEY`, `DEEPGRAM_API_KEY`) ou dado pessoal é exposto.
- **Limitações explicitamente registradas (`v24.3.0 / Worker v22.4.0`):**
  - **Azure AI Speech `F0`** foi adicionado como **Tier 2A** complementar nos 17 idiomas / 65 sotaques **sem remover o Tier 1 (Gemini 2.5 Neural)** e sem alterar a política de autenticação JWT/rate limit.
  - Nenhum teste auditivo humano comparativo em dispositivos físicos (Windows, Android, iOS) foi realizado nesta sessão.
  - Os **17 idiomas / 65 sotaques** permanecem **`NÃO AVALIADO AUDITIVAMENTE`** e **`REVISÃO_HUMANA_PENDENTE`** até a execução da fase `A7`.

---

## PARTE 7 — Auditoria Rodada 2 (Pós-Worker `v22.4.0`) & Novas Sugestões (`AUD-11` a `AUD-17`)

> **Escopo desta rodada:** auditoria estática aprofundada após a ativação de `AUD-01..AUD-10` e do Tier 2A Azure `F0` (`v22.4.0`), inspecionando `cloudflare-worker/routes/tts.js`, `azureTts.js`, `stt.js`, `adminQuotas.js`, `src/utils/audioDb.ts`, `speechAudioCache.ts` e players sequenciais de UI. Nenhum código de produção foi alterado nesta etapa e nenhum segredo foi exposto.

### 7.1 Radar Áudio, TTS & STT Rodada 2 (`AUD-11` a `AUD-17` — Matriz `P0–P3`)

| ID | Severidade | Achado / Oportunidade | Evidência Verificada no Código | Impacto | Recomendação Técnica | Critério de Aceite |
| --- | --- | --- | --- | --- | --- | --- |
| **AUD-11** | **P1** | **Ausência de cache curto isolado para Tier 2A Azure em quedas do Tier 1** | `cloudflare-worker/routes/tts.js`: respostas não-Tier 1 sempre emitem `Cache-Control: no-store` e `X-TTS-Cache: BYPASS` | Alto — em queda prolongada do Gemini, frases repetidas reconsomem os `15.000 chars/dia` da cota `F0` gratuita | Criar namespace **100% isolado** `tts/v7/azure-neural-tts/{voiceName}/p1/{locale}/{sha256}` no Edge Cache com TTL curto (`24h`), mantendo proibição absoluta de gravar no slot do Gemini (`tts/v7/gemini-neural-tts/...`) | Em teste de queda simulada do Tier 1, `2ª` requisição igual recebe Edge HIT isolado (`0` consumo extra de `F0`) sem poluir R2/Tier 1 |
| **AUD-12** | **P1** | **Pool LRU compartilhado (`150 MB`) em `audioDb.ts` entre cache TTS e gravações de Speaking** | `speechAudioCache.ts` armazena `tts-v7:*` no mesmo banco `fluentbridge_audio_v1` via `saveAudioClip()`, que dispara `enforceAudioCacheLru(AUDIO_CACHE_MAX_BYTES)` (`audioDb.ts:318`, `150 MB`) | Alto — downloads offline pesados de pacotes TTS (`offlineUnitPack.ts`) podem **expulsar gravações locais de Speaking ainda não sincronizadas** (`G5`) | Particionar cotas LRU (`100 MB` para prefixo `tts-*` com eviction isolada vs. `50 MB` protegidos/pinados para gravações de Speaking) ou migrar `tts-v7:*` para object store separada | Teste unitário comprova que encher `100 MB` de `tts-v7:*` nunca remove clipes de Speaking |
| **AUD-13** | **P1** | **Lacunas na pipeline de entrada de voz `/api/stt`** | `cloudflare-worker/routes/stt.js`: (a) fallback `@cf/openai/whisper` (`linha 111`) **omite `language: isoLang`**, degradando palavras curtas em `da/nb/af/he/tr`; (b) `env.AI.run` (`linhas 87, 111`) não possui timeout explícito (`G5`); (c) falha dupla retorna `{ ok: true, text: '', fallback: true }` (`linhas 123–128`, `G4`) | Alto — transcrição errada para inglês em idiomas menores e indisponibilidade externa mascarada como sucesso | Propagar `language: isoLang` no fallback Whisper, adicionar timeout (`12s` primário / `8s` fallback), sinalizar `degraded: true, reason: 'stt_providers_unavailable'` de forma retrocompatível e testar `resolveSttLanguage('nb')` (`→ 'no'`) | Testes unitários validam `language` no fallback, timeout e contrato `degraded` sem quebrar consumidores |
| **AUD-14** | **P1** | **Projeção mensal & concorrência da cota Azure `F0`** | `cloudflare-worker/routes/adminQuotas.js:125–168` (`buildTenantProjections`): `projectedMonthlyTtsChars` soma apenas `translate + stt` (ignora `azureTts` e não alerta frente ao teto gratuito de `500.000 chars/mês`); `consumeAzureTtsDailyChars` faz `R2.get → R2.put` não atômico (Azure `F0` limita `20 TPS`) | Médio/Alto — risco de estourar cota gratuita sem alerta preventivo no Admin e race condition sob rajadas | Incluir `azureTts` nas projeções e alertas (`warning ≥ 75%`, `critical ≥ 90%` de `500k/mês`) em `adminQuotas.js`/`AdminPanel`; tratar `429` do Azure com fallback imediato sem retry bloqueante e avaliar Durable Object/KV para contadores se a concorrência crescer | `/api/admin/quotas` reporta projeção Azure `F0` e alerta preventivo; `429` cai limpo para Tier 2B/3 |
| **AUD-15** | **P2** | **SSML `<prosody rate>` ausente no Azure & transparência dos `25` sub-sotaques compartilhados** | `cloudflare-worker/routes/azureTts.js`: `65` sotaques mapeados em `40` pares neurais nativos (`40` locales) + **`25` sub-variantes em `14` grupos compartilhando voz base** (`en-gb-sct`, `it-it-mil/nap/ch`, `de-de-by`, `ru-spb/kz`, `ja-kansai/fuk`, `zh-sg`, `nl-sr`, `af-cpt/na`, `sv-gbg/fi`, `tr-tr-ank/cy`, `he-il-jer/sep`, `nb-no-bgo/trd`, `da-dk-aar/ode`, `pt-br-rj/ne`); `linha 138` envia SSML plano sem `<prosody rate>` | Médio — `zh`/`ja` ainda dependem de resampling cliente no Tier 2A e UI não distingue fidelidade regional no fallback Azure | Suportar `rate` validado (`0.75–1.25`) em `<prosody>` no SSML do Azure e expor metadado `tier2Fidelity` (`native_regional` 40/65 vs `base_language_voice` 25/65) para transparência no painel/diagnóstico | SSML gera `<prosody rate="...">` sanitizado para `zh`/`ja` e `65/65` sotaques têm fidelidade Tier 2 classificada |
| **AUD-16** | **P2** | **Ausência de prefetch *turn-ahead* (gapless) em players sequenciais** | Varredura estática confirmou `prefetch: false` em `PodcastImmersionView.tsx`, `HandsFreeAudioModal.tsx`, `AITutor.tsx` e `GradedReadersView.tsx` | Médio — pausas de `1–3s` entre falas não cacheadas degradam imersão de diálogo contínuo | Disparar `fetchNeuralTtsBlob(turn[i+1], { prefetch: true })` assim que `turn[i]` inicia reprodução (respeitando `saveData`, limite de 1 turno à frente e abortando ao sair da tela) | Latência percebida entre turnos consecutivos reduzida em sessões longas sem burst de quota |
| **AUD-17** | **P2** | **Falta sonda automatizada de sanidade acústica pré-`A7`** | Antes de alocar revisores nativos humanos (`A7`), não existe script autenticado de varredura automática cobrindo os 17 idiomas nos Tiers 1 e 2A | Baixo/Médio — desperdício de tempo humano caso algum idioma tenha silêncio, truncamento ou `X-TTS-Language-Fallback` elevado | Criar `scripts/audio-sanity-probe.mjs` (execução manual autenticada em `stage` respeitando cotas) verificando `HTTP 200`, razão duração/caracteres, energia RMS > limiar de silêncio e taxa de `X-TTS-Language-Fallback` | Relatório JSON reproduzível gerado em `stage` antes da abertura formal de `A7` |

### 7.2 Roadmap Onda 2 de Áudio (`A8–A11`)

| Fase | Objetivo | Itens Cobertos | Dep. | Risco | Critério de Aceite | Rollback |
| --- | --- | --- | --- | --- | --- | --- |
| **A8** | **Proteção de Dados & STT** | `AUD-12`, `AUD-13` | `A3` | Baixo/Médio | Speaking imune a eviction TTS no `audioDb`; `/api/stt` com `language` no fallback, timeout e `degraded` | Reverter deploy Worker / manter cap unificado |
| **A9** | **Eficiência & Observabilidade Azure `F0`** | `AUD-11`, `AUD-14` | `v22.4.0` | Baixo | Cache Edge 24h isolado para Azure Tier 2A; projeção mensal e alertas `75%/90%` no Admin | Desligar flag de cache Azure / rollback Worker |
| **A10** | **Prosódia SSML & Latência Gapless** | `AUD-15`, `AUD-16` | `A9` | Baixo | `<prosody rate>` ativo no Azure para `zh`/`ja`; prefetch 1 turno à frente nos 4 players sequenciais | Remover `<prosody>` / desligar prefetch |
| **A11** | **Sonda Pré-`A7` & Validação Humana** | `AUD-17` + `A7` | `A8–A10` | Baixo | Sonda verde nos 17 idiomas em `stage` + planilha `docs/08` assinada por avaliadores nativos | Rebaixar variante reprovada para `base_language_voice` |

---

# Adendo — Reauditoria Integral 2026-12-16 (`v24.7.0`, somente-leitura)

> **Método:** revalidação estática sobre a entrega `v24.7.0` (CI `49725711047`/`49725720966` verdes) + impacto da C8.3. Nenhuma rota de áudio foi alterada nesta auditoria. A sonda `scripts/audio-sanity-probe.mjs` (`AUD-17`) **existe** no repositório.

## Impacto da C8.3 (placement listening) — revalidado

- **Confirmado:** os 255 itens de listening são falados pelo mesmo pipeline (`speakTextAsync` em `src/utils/speech.ts`, Tier 1→2A→3→4 com isolamento de cache §14) — nenhum caminho paralelo de áudio foi criado. O roteiro (`audioText`) nunca é renderizado como texto; no máximo 3 reproduções por sessão de placement (scripts curtos), impacto de cota desprezível frente aos tetos documentados.
- **Confirmado:** erro/silêncio de TTS no item de listening degrada com honestidade (mensagem localizada + botão pular), sem travar o CAT — coerente com a política de fallback explícito (nunca exibir provedor neural quando degradado).

## Novos achados (não executados)

| ID | Achado | Evidência | Status | Sev. |
| --- | --- | --- | --- | --- |
| **AUD-18** | Áudio do placement usa sempre o **dialeto padrão** do curso (`getLanguageCourseMeta(...).dialects[0]`), ignorando o sotaque selecionado pelo usuário nas demais telas — inconsistência perceptível para quem escolheu variante regional | `src/components/PlacementTestModal.tsx` (`dialectCode`); contraste com seleção de accent nas lições (`speech.ts` `SpeakOptions.accent/langCode`) | **Confirmado** | P3 |
| **AUD-19** | Cobertura da sonda `AUD-17` sobre os **roteiros de placement** não está demonstrada (a sonda mira Tiers 1/2A genéricos; os 255 `audioText` novos entrariam na varredura pré-`A7`) | `scripts/audio-sanity-probe.mjs` (existe); sem relatório arquivado | **Não validado** | P3 |
| **AUD-20** | `A7` (escuta nativa 17 idiomas × 65 sotaques) segue pendente — naturalidade/prosódia **não avaliadas auditivamente** | Parte 6 acima; `docs/08` | **Confirmado** | P1 (bloqueia declaração de naturalidade, não o uso) |

## Plano (proposta)

1. `AUD-18`: placement respeitar o accent ativo do usuário quando houver (fallback ao padrão do curso), com telemetria de provedor/fallback sem PII. Aceite: mesmo `langCode` resolvido do `LessonPlayer` em teste unitário do modal.
2. `AUD-19`: incluir amostra dos 255 roteiros na sonda pré-`A7` (stage, autenticado, dentro das cotas). Aceite: relatório JSON arquivado com 0 silêncios/truncamentos.
3. `AUD-20/A7`: executar a fase `A7` com a planilha do `docs/08`; até lá manter **`NÃO AVALIADO AUDITIVAMENTE`**.


---

# Adendo II — Reauditoria Independente Integral de Áudio, TTS & STT (`2026-12-20` · `v25.0.0` / Worker `v22.8.0` / commit `b4dc659`)

## 1. Data e Identificação
- **Data:** `2026-12-20` · **Documento:** `docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md` (Adendo II não-destrutivo)
- **Área:** Áudio, TTS (4 Tiers), Vozes, Sotaques (17×65), Cache e STT (Auditoria O) · **Modo:** Read-only

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main` · **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe` · **App:** `v25.0.0` · **Worker:** `v22.8.0`

## 3. Escopo & 4. Metodologia
Confronto linha a linha de `docs/10` contra `cloudflare-worker/routes/{tts,azureTts,ttsVoices,stt,adminQuotas}.js`, `cloudflare-worker/lib/http.js`, `src/utils/{speech,speechAudioCache,audioDb,webSpeechFallback}.ts`, `src/components/{PlacementTestModal,DualAudioButtons,AccentComparatorBar,AITutor}.tsx` e `src/components/teacher/SchoolSettingsTab.tsx`.

## 5. Resumo Executivo & Revalidação de `AUD-01..AUD-20`
- **Confirmados implementados:** `AUD-01..10`, `AUD-11` (cache Edge 24h isolado Azure), `AUD-12` (LRU particionado 100 MB TTS / 50 MB Speaking), `AUD-13` (Whisper fallback com `language` + timeouts + `degraded: true`), `AUD-14` (projeção Azure no Admin, mas contador R2 segue não atômico), `AUD-15` (SSML `<prosody rate>` — **porém quebrado cross-origin por CORS!**), `AUD-16` (parcial — **ausente em `AITutor.tsx`**) e `AUD-17` (script existe, **sem relatório JSON arquivado**).
- **Claim desatualizado/parcial encontrado:** `AUD-18` (marcado "Feito" em `docs/10:7`) **rejeita 31 de 65 sotaques regionais** no `PlacementTestModal.tsx:78-86`.
- **Novo bug crítico `P0` encontrado (`AUD-NEW-01`):** `Access-Control-Expose-Headers` omite `X-TTS-Native-Rate`, causando **slowdown duplo (`0,8 × 0,8 = 0,64×`)** em `zh`/`ja` no modo lento em produção!
- **Avaliação auditiva humana (`AUD-20/A7`):** permanece corretamente **`NÃO AVALIADO AUDITIVAMENTE`** e **`REVISÃO_HUMANA_PENDENTE`**.

## 6. Inventário — Por Que a Mesma Língua/Voz Alterna Entre Natural e Robótica (8 Causas-Raiz Comprovadas)
1. **IDB Cache Hit (Tier 1 Gemini) vs. Cache Miss Cascade (Tier 2A → 2B → 3 → 4):** frases cacheadas tocam em Gemini neural mesmo offline/429/JWT expirado, enquanto a frase seguinte sem cache cai para Azure/Google/OS.
2. **Cooldown de `401` (`workerApiClient.ts:87-140`):** falha única no refresh JWT ativa cooldown e desvia **todas** as frases não cacheadas direto para Tier 4 Web Speech robótico.
3. **Cap global de `15.000 chars/dia` Azure F0 + `20 TPS` (`azureTts.js:8,151,185`):** quando Gemini falha, todos os usuários disputam o mesmo cap diário; esgotando-o, **15/17 idiomas** caem direto para Google Translate TTS.
4. **Rate-limit `429` (`120/min`) sem retry no cliente (`speechAudioCache.ts:276-285`):** apenas `status >= 500` recebe retry; `429` devolve `null` → Tier 4 imediato.
5. **Códigos regionais customizados inválidos passados crus ao Web Speech Tier 4 (`speech.ts:261,313` → `webSpeechFallback.ts:126`):** `pt-BR-RJ`, `ja-KANSAI`, `he-IL-JER` perdem o bônus `+220` e caem em vozes SAPI5/OS robóticas.
6. **CORS remove `X-TTS-Native-Rate` → slowdown duplo `0,64×` em `zh`/`ja` (`lib/http.js:46` + `speech.ts:230`).**
7. **Gemini Attempt 2 (`languageFallback: true`) gravado permanentemente como Tier 1 em R2/IDB (`tts.js:173-179, 576`).**
8. **Bloqueio de autoplay (`NotAllowedError`) engolido silenciosamente após emitir telemetria Tier 1 (`speech.ts:271-291`)**, caindo para Web Speech Tier 4.

## 7. Resultados e 8. Evidências (`AUD-NEW-01` .. `AUD-NEW-09`)

| ID | Sev. | Classif. | Arquivo / Linha | Resumo | Recomendação |
|---|:---:|:---:|---|---|---|
| **`AUD-NEW-01`** | **P0** | CONFIRMADO | `cloudflare-worker/lib/http.js:46`, `speechAudioCache.ts:296-301`, `speech.ts:230` | CORS omite `X-TTS-Native-Rate` e `X-TTS-Tier2-Fidelity` → **double slowdown `0,64×` em `zh`/`ja`** no Azure em prod | Adicionar ambos headers em `Access-Control-Expose-Headers` + teste |
| **`AUD-NEW-02`** | **P1** | CONFIRMADO | `src/components/PlacementTestModal.tsx:78-86` | `AUD-18` parcial: valida contra `meta.dialects` (`34`) em vez de `getRegionalAccents` (`65`), descartando 31 sotaques | Validar contra `getRegionalAccents(languageCode)` |
| **`AUD-NEW-03`** | **P1** | CONFIRMADO | `src/utils/speech.ts:261,313`, `webSpeechFallback.ts:126` | Passa códigos não-BCP-47 (`pt-BR-RJ`, `ja-KANSAI`) crus ao Web Speech Tier 4 | Normalizar via `resolveBcp47ForLocale()` |
| **`AUD-NEW-04`** | **P1** | CONFIRMADO | `cloudflare-worker/routes/tts.js:173-179,537,576`, `speechAudioCache.ts:307` | Attempt 2 (`languageFallback: true`) é gravado permanentemente em R2/IDB como Tier 1 saudável | Não persistir `languageFallback === true` em R2/IDB |
| **`AUD-NEW-09`** | **P1** | CONFIRMADO | `docs/08`, `docs/10`, `scripts/audio-sanity-probe.mjs` | `AUD-20/A7` (`65` sotaques) sem escuta humana nativa; `AUD-19` sem relatório JSON arquivado | Executar sonda em stage (65 sotaques + placement) e fase `A7` |
| **`AUD-NEW-05`** | **P2** | CONFIRMADO | `cloudflare-worker/worker.js:343-376`, `azureTts.js:151` | Sem cota diária persistente para Gemini TTS Tier 1; contador Azure global não atômico | Adicionar cota diária por usuário em Gemini TTS e Azure |
| **`AUD-NEW-06`** | **P2** | CONFIRMADO | `cloudflare-worker/routes/tts.js:485-516` | Deepgram Tier 2B sem timeout e retry omite `encoding: 'mp3'` mantendo `audio/mpeg` | Timeout 8s + alinhar `Content-Type` |
| **`AUD-NEW-07`** | **P2** | CONFIRMADO | `speech.ts:271-291`, `DualAudioButtons.tsx:96`, `AccentComparatorBar.tsx:19-37`, `SchoolSettingsTab.tsx:464` | Telemetria Tier 1 antes de `play()`, falta chip de fallback fora de `DualAudioButtons`, copy obsoleta "Deepgram Aura-2" | Emitir telemetria pós-`play()`, distinguir `autoplay_blocked`, atualizar copy |
| **`AUD-NEW-08`** | **P2** | CONFIRMADO | `AITutor.tsx`, `speechAudioCache.ts:307` | `prefetchNextSpeechTurn` ausente em `AITutor.tsx`; modo lento `zh`/`ja` descarta Tier 1 do IDB | Salvar Tier 1 `!nativeRateApplied` no IDB e ligar prefetch no `AITutor` |

## 9. Resumo por Severidade (Adendo II)
- **P0 (1):** `AUD-NEW-01`. · **P1 (4):** `AUD-NEW-02`, `03`, `04`, `09`. · **P2 (4):** `AUD-NEW-05`, `06`, `07`, `08`.

## 10. Pontos Positivos · 11. Riscos · 12. Recomendações · 13. Critérios de Aceitação · 14. Pendências · 15. Limitações
- **Pontos positivos:** Arquitetura 4 tiers bem desenhada, `tts-v7` isolado, LRU particionado 100/50 MB, Azure Edge 24h e STT Whisper endurecido.
- **Riscos:** Distorção tonal em `zh`/`ja` em produção (`0,64×`), troca abrupta de timbre na mesma lição e poluição permanente de R2 por `languageFallback`.
- **Recomendações:** Corrigir CORS (`AUD-NEW-01`) na Onda 0; corrigir `AUD-NEW-02/03/04` na Onda 1; endurecer cotas/Deepgram/telemetria (`AUD-NEW-05..08`).
- **Critérios de aceitação:** `X-TTS-Native-Rate` exposto; `zh`/`ja` a `0.75x` no Azure tocam com `playbackRate === 1`; `PlacementTestModal` preserva 65/65 sotaques.
- **Pendências:** `AUD-19` (sonda stage) e `AUD-20/A7` (escuta humana nativa).
- **Limitações (`§G7`):** Nenhuma escuta auditiva humana ou chamada autenticada em produção foi executada nesta auditoria.


---

## Atualização Pós-Remediação — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `AUD-NEW-01` | CONFIRMADO (P0) | Headers `X-TTS-Native-Rate`/`X-TTS-Tier2-Fidelity` não expostos em CORS e risco de slowdown duplo (~0,64×) em `zh`/`ja` | Expostos `X-TTS-Native-Rate, X-TTS-Tier2-Fidelity` em `Access-Control-Expose-Headers`, `applyCorsHeaders` remove `ACAO` para origens rejeitadas, preservado `X-TTS-Native-Rate: true` em `AZURE-EDGE-HIT` para `zh`/`ja` | `cloudflare-worker/lib/http.js`, `cloudflare-worker/routes/tts.js` | `onda0SecurityWorker.test.ts`, `onda1TutorAndAudio.test.ts` | Vitest verde | Deploy do Worker e avaliação auditiva humana/nativa de `zh`/`ja` pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `AUD-NEW-02` | CONFIRMADO (P1) | Validação incompleta de sotaques em `PlacementTestModal` | Validação conectada a `getRegionalAccents(languageCode)` cobrindo 65/65 sotaques | `src/components/PlacementTestModal.tsx` | `onda1TutorAndAudio.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `AUD-NEW-03` | CONFIRMADO (P1) | Normalização BCP-47 inconsistente no Tier 4 (Web Speech) | `speech.ts` normaliza `targetLocale` via `resolveBcp47ForLocale()` antes de chamar Web Speech | `src/utils/speech.ts` | `onda1TutorAndAudio.test.ts` | Vitest verde | Variação natural de vozes entre navegadores/SOs | `RESOLVIDO E VALIDADO` |
| `AUD-NEW-04` | CONFIRMADO (P1) | Respostas com `languageFallback: true` podiam ser cacheadas como idioma nativo | Cache de Worker (`tts.js`) e cliente (`speechAudioCache.ts`) ignoram respostas com `languageFallback: true` | `cloudflare-worker/routes/tts.js`, `src/utils/speechAudioCache.ts` | `onda1TutorAndAudio.test.ts` | Vitest verde | Deploy do Worker pendente para metade server-side | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
