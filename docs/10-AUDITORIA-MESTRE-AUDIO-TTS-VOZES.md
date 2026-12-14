<!-- @file docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques (17 idiomas × 65 sotaques) do FluentBridge Academy -->

# FluentBridge Academy — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques

> **Versão do documento:** `1.0.0` (Base de código: `v24.2.0` / Cloudflare Worker `v22.2.1`)  
> **Escopo:** Diagnóstico técnico completo da arquitetura de áudio, síntese de voz (TTS), seleção de vozes, fallback, cache, observabilidade, matriz dos 17 idiomas × 65 sotaques, bateria padronizada de testes e plano de execução em fases (`A0–A7`).  
> **Fronteira obrigatória (§10):** Esta auditoria **não** realiza troca global de provedores nem alteração no Worker em produção sem evidência comparativa e estratégia de migração. Nenhuma avaliação auditiva humana foi inventada: todos os 17 idiomas e 65 sotaques permanecem explicitamente marcados como **`NÃO AVALIADO AUDITIVAMENTE` / `REVISÃO_HUMANA_PENDENTE`**.

---

## PARTE 1 — Arquitetura Atual do Sistema de Áudio

### 1.1 Mapa de Fluxo Ponta a Ponta (TTS)

```mermaid
flowchart TD
  UI["20 Componentes de UI (DualAudioButtons, LessonPlayer, AITutor, TipsLibrary, NewsHub, Podcasts, Videos, Exams, etc.)"] --> SP["src/utils/speech.ts (speakText / speakTextAsync / fetchNeuralTtsBlob)"]
  SP --> CACHE["src/utils/speechAudioCache.ts (IndexedDB: fluentbridge_tts_audio_v1 · FNV-1a 32-bit · cap 750 chars)"]
  CACHE -->|"Cache Hit (Blob sem metadado de provedor)"| AUDIO["HTMLAudioElement (playbackRate 0.65–1.25x, preservesPitch=true)"]
  CACHE -->|"Cache Miss"| AUTH["src/utils/workerApiClient.ts (JWT Supabase · Authorization Bearer · cooldown 401)"]
  AUTH --> WORKER["Cloudflare Worker /api/tts (v22.2.1 · auth + rate limit + cota diária R2)"]
  WORKER --> EDGE["Cloudflare Edge Cache (v6|locale|speaker|text)"]
  EDGE -->|"Miss"| R2["Cloudflare R2 (fluentbridge-media · SHA-256)"]
  R2 -->|"Miss"| T1["Tier 1: Gemini 2.5 Flash Preview TTS (gemini-2.5-flash-preview-tts · fallback 2 inexistente)"]
  T1 -->|"Falha / 429 / Timeout"| T2["Tier 2: Deepgram Aura-2 (APENAS en e es · 2 sotaques base)"]
  T2 -->|"Falha ou outros 15 idiomas"| T3["Tier 3: Google Translate TTS (translate_tts · truncado em 200 chars · no-store)"]
  T1 -->|"Cacheavel (Edge + R2 1 ano)"| EDGE
  T2 -->|"ATENCAO: Cacheado no MESMO slot do Tier 1!"| EDGE
  T3 -->|"X-TTS-Fallback: true (sem cache)"| CACHE
  SP -->|"fetchNeuralTtsBlob() === null (401/offline/erro)"| T4["Tier 4: src/utils/webSpeechFallback.ts (window.speechSynthesis · OS/SAPI5)"]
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
| **IndexedDB (TTS)** | `fluentbridge_tts_audio_v1` (`speechAudioCache.ts`) | Cache local de sínteses TTS | `tts-v6:{normLocale}:{voiceTag}:{len}:{fnv1a32}` | Persistente local (sem UI de limpeza) |
| **IndexedDB (Gravações)** | `fluentbridge_audio_v1` (`audioDb.ts`) | Gravações de Speaking do aluno (gzip/Opus) | ID da submissão/clipe | LRU `150 MB` |
| **Cache API (Offline)** | `fb-offline-packs-v1` (`offlineUnitPack.ts`) | Ilustrações SVG das unidades baixadas | URL do SVG | Manual (`clearOfflinePackCache`) |
| **Cloudflare Edge Cache** | Cache API do Worker (`routes/tts.js`) | Cache de borda para TTS neural | URL normalizada `v6` + `locale` + `speaker` + `text` | `1 ano` (`immutable`) |
| **Cloudflare R2** | Bucket `fluentbridge-media` (`routes/tts.js`) | Cache persistente global de TTS neural | SHA-256 de `v6\|locale\|speaker\|text` | Persistente |
| **Supabase Storage** | Bucket `fb-audio` (`cloudAudioStorage.ts`) | Áudio de Speaking enviado para correção | `speaking/{submissionId}.{ext}` | `60 dias` (`AGENTS.md §3`) |

---

## PARTE 2 — Diagnóstico Técnico (Causas-Raiz da Inconsistência entre Vozes Naturais e Robóticas)

> **Resumo executivo:** A variação abrupta entre uma voz neural natural e uma voz robótica dentro da mesma sessão **não é aleatória**. Ela decorre de **10 falhas arquiteturais comprovadas no código**: um modelo secundário inexistente no Gemini, ausência de timeout no `fetch` do Tier 1, fallback assimétrico (15 de 17 idiomas caem direto para Google Translate TTS truncado em 200 caracteres), poluição permanente do cache Edge/R2 por áudio Deepgram no mesmo slot do Gemini, e degradação 100% silenciosa no cliente.

| ID | Severidade | Causa-raiz comprovada | Evidência exata no código | Impacto no usuário |
| --- | --- | --- | --- | --- |
| **AUD-01** | **P0** | **Modelo secundário Gemini inexistente + ausência de timeout** | `cloudflare-worker/routes/tts.js:60` tenta `['gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-lite-tts']`. O 2º modelo não existe, e `fetch(endpoint)` em `synthesizeGeminiNeuralTts` não possui `AbortController` timeout. | Quando o modelo principal oscila (`429`/`503`/latência alta), a retentativa falha sempre e desperdiça tempo antes de cair para voz inferior. |
| **AUD-02** | **P0** | **Abismo assimétrico de fallback (15 de 17 idiomas sem Tier 2 neural)** | `cloudflare-worker/routes/tts.js:253-303` + `ttsVoices.js`: apenas `en` (8 sotaques) e `es` (6 sotaques) possuem `fallbackModel` Deepgram Aura-2 — e só com 2 vozes (`thalia`/`pandora` e `carina`/`estrella`), perdendo `AU/CA/IE/IN/ZA/SCT/AR/CO/CL/PR`. Os outros **15 idiomas (51/65 sotaques = 78,5%)** não têm Tier 2 e caem direto para **Tier 3 (`translate.googleapis.com/translate_tts`, robótico e truncado em 200 chars)**. | Mesma sessão mistura voz neural Gemini com voz robótica truncada de Google Translate em `fr`, `it`, `de`, `ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da`, `pt`. |
| **AUD-03** | **P0** | **Poluição permanente do cache Edge e R2 por Tier 2 (Deepgram)** | `cloudflare-worker/routes/tts.js:205, 253-270`: a chave de cache `v6\|locale\|speaker\|text` **não inclui `provider`, `model` nem `promptVersion`**, e `isEmergencyFallback` é `false` para Deepgram. | Se o Gemini falha uma única vez em uma frase `en`/`es`, o áudio Deepgram Aura-2 é gravado **por 1 ano** no mesmo slot de cache do Gemini, causando mistura permanente de timbres entre frases do mesmo idioma. |
| **AUD-04** | **P0** | **Degradação 100% silenciosa no cliente e diagnóstico hardcoded** | `src/utils/speechAudioCache.ts:145-153` lê `X-TTS-Fallback` apenas para pular o IndexedDB e retorna um `Blob` puro, descartando `X-TTS-Provider` e `X-TTS-Fallback`. `src/utils/speech.ts` cai para Tier 4 sem avisar a UI nem emitir telemetria. Além disso, `src/utils/webSpeechFallback.ts:149-231` hardcoda `"Gemini 2.5 Native TTS"` nos diagnósticos sempre que `DEFAULT_BACKEND_API_URL` existe. | Usuário ouve voz robótica sem saber que houve fallback; suporte/diagnóstico exibe erroneamente `"Gemini 2.5 Native TTS"`. |
| **AUD-05** | **P1** | **Guardrail rígido demais para textos curtos descarta áudio neural válido** | `cloudflare-worker/routes/tts.js:97-99`: `if (text.length <= 25 && pcmBytes.byteLength > 216_000) return null;`. | Palavras/expressões curtas com pausa natural (>4,5 s) são descartadas silenciosamente e substituídas por Tier 2/Tier 3. |
| **AUD-06** | **P1** | **Limitações estruturais do Tier 4 (`webSpeechFallback.ts`)** | `src/utils/webSpeechFallback.ts:26-148`: é genuinamente independente de `/api/tts` (sem loops de retry), mas sofre de: (a) `getVoices()` retorna `[]` antes do evento `voiceschanged`; (b) no Windows/Chrome/Electron recai em vozes SAPI5 robóticas (`David`/`Zira`/`Maria`); (c) idiomas menores (`af`, `nb`, `da`, `he`, `tr`, `ar`) frequentemente não têm voz instalada; (d) timeout `Math.min(9000, text.length * 75)` dispara `onEnd` cedo demais em frases longas (>120 chars). | Qualidade imprevisível entre dispositivos; corte ou dessincronia em textos longos. |
| **AUD-07** | **P1** | **Sotaques regionais via *prompt engineering* + retry sem `languageCode`** | `cloudflare-worker/routes/ttsVoices.js`: os 65 sotaques compartilham apenas **9 vozes femininas e 8 masculinas** (`Zephyr`, `Aoede`, `Leda`, `Vindemiatrix`, `Kore`, `Sadaltager`, `Despina`, `Gacrux`, `Callirrhoe` / `Puck`, `Charon`, `Orus`, `Fenrir`, `Alnilam`, `Schedar`, `Iapetus`, `Umbriel`). E `tts.js:65-70` retenta **sem `languageCode`** se a 1ª chamada falhar. | Variantes como `de-CH`, `de-DE-BY`, `it-IT-MIL`, `it-IT-NAP`, `ja-KANSAI`, `ja-FUK`, `ar-LB`, `ar-MA`, `ar-AE`, `pt-BR-RJ`, `pt-BR-NE`, `da-DK-AAR`, `nb-NO-BGO` dependem exclusivamente de instrução de texto ao LLM; sem `languageCode`, cognatos podem sair com sotaque híbrido. |
| **AUD-08** | **P1** | **Bugs no empacotamento offline (`offlineUnitPack.ts`)** | `src/utils/offlineUnitPack.ts:367, 392`: no fluxo `BackgroundFetchManager`, apenas URLs de **SVGs** são baixadas (zero áudios), mas as unidades são marcadas como `"Offline"`. No fallback `chunked-queue`, passa `languageCode` (`'en'`) em vez do `activeDialect` (`'en-GB'`). | Usuário baixa pacote offline esperando áudio no sotaque preferido, mas recebe sotaque base ou cai para Tier 4 sem rede. |
| **AUD-09** | **P2** | **Truncamentos divergentes + FNV-1a 32-bit no cliente** | Cliente (`speechAudioCache.ts:92`) trunca em `750` chars com hash FNV-1a 32-bit (sem `provider`/`model`); Worker (`tts.js`) trunca em `800` chars com SHA-256; Tier 3 Google Translate trunca em `200` chars. | Frases entre 200 e 750 chars são cortadas abruptamente quando Tier 3 assume; pequenas diferenças de hash impedem reuso consistente. |
| **AUD-10** | **P2** | **Resampling cliente e falta de gestão do cache TTS na UI** | `DualAudioButtons.tsx:77` e `speech.ts:190` aplicam `playbackRate` (`0.65x–1.25x`) no cliente (pode distorcer tons em `zh` e *pitch accent* em `ja`). `SettingsModal.tsx:582` mostra estatísticas apenas de `audioDb.ts` (gravações Speaking), sem expor stats/limpeza de `fluentbridge_tts_audio_v1`. | Velocidade lenta/rápida pode soar artificial em línguas tonais; não há forma de usuário limpar áudios TTS antigos no app. |

> **Observação sobre erro `401` em produção:** quando `workerApiClient.ts` recebe `401` (sessão expirada/não autenticada ou cooldown de 30s), `fetchNeuralTtsBlob` retorna `null` e `speech.ts` aciona silenciosamente Tier 4 (`webSpeechFallback`). O `webSpeechFallback` **não** faz chamadas ao Worker e não cria loop de retry — a causa do som robótico nesse cenário é a queda silenciosa para a voz local do sistema operacional.

---

## PARTE 3 — Matriz Completa de Qualidade (17 Idiomas × 65 Sotaques)

> **Diferenciação obrigatória (§4 e §10):**
> - **Suporte anunciado:** listado em `src/data/regionalAccents.ts`.
> - **Suporte implementado:** mapeado em `cloudflare-worker/routes/ttsVoices.js` (`65/65` exatos via `resolveTtsConfig`).
> - **Funcionamento técnico:** validado por script Node contra `resolveTtsConfig(code, 'female'|'male')` em `2026-12-14` (`65/65` sem fallback desconhecido).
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
- **Limitações explicitamente registradas:**
  - Nenhuma substituição global de provedores foi executada nesta rodada (`v24.2.0`), cumprindo a fronteira §10 do escopo.
  - Nenhum teste auditivo humano em dispositivos físicos (Windows, Android, iOS) foi realizado nesta sessão.
  - Os **17 idiomas / 65 sotaques** permanecem **`NÃO AVALIADO AUDITIVAMENTE`** e **`REVISÃO_HUMANA_PENDENTE`** até a execução da fase `A7`.
