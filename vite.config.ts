/**
 * @file vite.config.ts
 * @description Configuração do bundler Vite, plugin PWA (Workbox) e fatiamento manualChunks por idioma para manter todos os chunks abaixo de 500 kB.
 * @exports default
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: false,
      workbox: {
        importScripts: ['sw-push.js'],
        globPatterns: [
          'index.html',
          'manifest.webmanifest',
          'favicon.ico',
          'favicon.png',
          'assets/index-*.{js,css}',
          'assets/react-vendor-*.js',
          'assets/supabase-vendor-*.js',
          'assets/icons-vendor-*.js',
          'assets/relational-sync-*.js',
          'assets/checkpoint-engine-*.js',
          'assets/regional-accents-*.js',
          'assets/specialized-tracks-builder-*.js',
        ],
        globIgnores: ['**/*.map'],
        maximumFileSizeToCacheInBytes: 1.5 * 1024 * 1024,
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: /\/assets\/.*\.js$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'fb-dynamic-chunks-v7',
              expiration: {
                maxEntries: 350,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
            },
          },
          {
            urlPattern: /\/icons\/.*\.png$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'fb-icons-v1',
              expiration: {
                maxEntries: 16,
                maxAgeSeconds: 60 * 24 * 60 * 60,
              },
            },
          },
        ],
      },
    }),
  ],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@supabase/')) return 'supabase-vendor';
            if (id.includes('lucide-react')) return 'icons-vendor';
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor';
          }
          if (
            id.includes('/curriculum/levelA1') ||
            id.includes('/curriculum/levelA2') ||
            id.includes('/curriculum/grammarA1A2')
          ) {
            return 'curriculum-a1a2';
          }
          if (
            id.includes('/curriculum/levelB1') ||
            id.includes('/curriculum/levelB2') ||
            id.includes('/curriculum/grammarB1B2')
          ) {
            return 'curriculum-b1b2';
          }
          if (
            id.includes('/curriculum/levelC1') ||
            id.includes('/curriculum/grammarC1')
          ) {
            return 'curriculum-c1';
          }
          if (
            id.includes('/curriculum/enSpecialTracks') ||
            id.includes('/curriculum/enExpansion')
          ) {
            return 'curriculum-en-special';
          }
          if (
            id.includes('/curriculum/spanishCourse') ||
            id.includes('/curriculum/spanishExtra') ||
            id.includes('/curriculum/spanishExpansion')
          ) {
            return 'curriculum-es';
          }
          if (
            id.includes('/curriculum/frenchCourse') ||
            id.includes('/curriculum/frenchExtra') ||
            id.includes('/curriculum/frenchExpansion')
          ) {
            return 'curriculum-fr';
          }
          if (
            id.includes('/curriculum/italianCourse') ||
            id.includes('/curriculum/italianExtra') ||
            id.includes('/curriculum/italianExpansion')
          ) {
            return 'curriculum-it';
          }
          if (
            id.includes('/curriculum/germanCourse') ||
            id.includes('/curriculum/germanExtra') ||
            id.includes('/curriculum/germanExpansion')
          ) {
            return 'curriculum-de';
          }
          if (
            id.includes('/curriculum/russianCourse') ||
            id.includes('/curriculum/russianExtra')
          ) {
            return 'curriculum-ru';
          }
          if (
            id.includes('/curriculum/japaneseCourse') ||
            id.includes('/curriculum/japaneseExtra')
          ) {
            return 'curriculum-ja';
          }
          if (
            id.includes('/curriculum/chineseCourse') ||
            id.includes('/curriculum/chineseExtra')
          ) {
            return 'curriculum-zh';
          }
          if (id.includes('/curriculum/enExpansionV4')) return 'curriculum-en-v4';
          if (id.includes('/curriculum/spanishExpansionV4')) return 'curriculum-es-v4';
          if (id.includes('/curriculum/frenchExpansionV4')) return 'curriculum-fr-v4';
          if (id.includes('/curriculum/italianExpansionV4')) return 'curriculum-it-v4';
          if (id.includes('/curriculum/germanExpansionV4')) return 'curriculum-de-v4';
          if (id.includes('/curriculum/russianExpansionV4')) return 'curriculum-ru-v4';
          if (id.includes('/curriculum/japaneseExpansionV4')) return 'curriculum-ja-v4';
          if (id.includes('/curriculum/chineseExpansionV4')) return 'curriculum-zh-v4';
          if (id.includes('/curriculum/arabicCourse')) return 'curriculum-ar';
          if (id.includes('/curriculum/arabicExpansion')) return 'curriculum-ar-exp';
          if (id.includes('/curriculum/dutchCourse')) return 'curriculum-nl';
          if (id.includes('/curriculum/dutchExpansion')) return 'curriculum-nl-exp';
          if (id.includes('/curriculum/afrikaansCourse')) return 'curriculum-af';
          if (id.includes('/curriculum/afrikaansExpansion')) return 'curriculum-af-exp';
          if (id.includes('/curriculum/swedishCourse')) return 'curriculum-sv';
          if (id.includes('/curriculum/vocabExpansion/vocabExpEn')) return 'vocab-exp-en';
          if (id.includes('/curriculum/vocabExpansion/vocabExpEs')) return 'vocab-exp-es';
          if (id.includes('/curriculum/vocabExpansion/vocabExpFr')) return 'vocab-exp-fr';
          if (id.includes('/curriculum/vocabExpansion/vocabExpIt')) return 'vocab-exp-it';
          if (id.includes('/curriculum/vocabExpansion/vocabExpDe')) return 'vocab-exp-de';
          if (id.includes('/curriculum/vocabExpansion/vocabExpRu')) return 'vocab-exp-ru';
          if (id.includes('/curriculum/vocabExpansion/vocabExpJa')) return 'vocab-exp-ja';
          if (id.includes('/curriculum/vocabExpansion/vocabExpZh')) return 'vocab-exp-zh';
          if (id.includes('/curriculum/vocabExpansion/vocabExpAr')) return 'vocab-exp-ar';
          if (id.includes('/curriculum/vocabExpansion/vocabExpNl')) return 'vocab-exp-nl';
          if (id.includes('/curriculum/vocabExpansion/vocabExpAf')) return 'vocab-exp-af';
          if (id.includes('/curriculum/vocabExpansion/vocabExpSv')) return 'vocab-exp-sv';
          if (id.includes('/curriculum/vocabExpansion/vocabExpNb')) return 'vocab-exp-nb';
          if (id.includes('/curriculum/vocabExpansion/vocabExpDa')) return 'vocab-exp-da';
          if (id.includes('/curriculum/vocabExpansion/vocabExpTr')) return 'vocab-exp-tr';
          if (id.includes('/curriculum/textDepth/depth_en_a1b1')) return 'text-depth-en-a1b1';
          if (id.includes('/curriculum/textDepth/depth_en_b2c1')) return 'text-depth-en-b2c1';
          if (id.includes('/curriculum/textDepth/depth_es_a1b1')) return 'text-depth-es-a1b1';
          if (id.includes('/curriculum/textDepth/depth_es_b2c1')) return 'text-depth-es-b2c1';
          if (id.includes('/curriculum/textDepth/depth_fr_a1b1')) return 'text-depth-fr-a1b1';
          if (id.includes('/curriculum/textDepth/depth_fr_b2c1')) return 'text-depth-fr-b2c1';
          if (id.includes('/curriculum/textDepth/depth_it_a1b1')) return 'text-depth-it-a1b1';
          if (id.includes('/curriculum/textDepth/depth_it_b2c1')) return 'text-depth-it-b2c1';
          if (id.includes('/curriculum/textDepth/depth_de_a1b1')) return 'text-depth-de-a1b1';
          if (id.includes('/curriculum/textDepth/depth_de_b2c1')) return 'text-depth-de-b2c1';
          if (id.includes('/curriculum/textDepth/depth_pt_a1b1')) return 'text-depth-pt-a1b1';
          if (id.includes('/curriculum/textDepth/depth_pt_b2c1')) return 'text-depth-pt-b2c1';
          if (id.includes('/curriculum/textDepth/depth_ru_a1b1')) return 'text-depth-ru-a1b1';
          if (id.includes('/curriculum/textDepth/depth_ru_b2c1')) return 'text-depth-ru-b2c1';
          if (id.includes('/curriculum/textDepth/depth_ja_a1b1')) return 'text-depth-ja-a1b1';
          if (id.includes('/curriculum/textDepth/depth_ja_b2c1')) return 'text-depth-ja-b2c1';
          if (id.includes('/curriculum/textDepth/depth_zh_a1b1')) return 'text-depth-zh-a1b1';
          if (id.includes('/curriculum/textDepth/depth_zh_b2c1')) return 'text-depth-zh-b2c1';
          if (id.includes('/curriculum/textDepth/depth_ar_a1b1')) return 'text-depth-ar-a1b1';
          if (id.includes('/curriculum/textDepth/depth_ar_b2c1')) return 'text-depth-ar-b2c1';
          if (id.includes('/curriculum/textDepth/depth_nl_a1b1')) return 'text-depth-nl-a1b1';
          if (id.includes('/curriculum/textDepth/depth_nl_b2c1')) return 'text-depth-nl-b2c1';
          if (id.includes('/curriculum/textDepth/depth_af_a1b1')) return 'text-depth-af-a1b1';
          if (id.includes('/curriculum/textDepth/depth_af_b2c1')) return 'text-depth-af-b2c1';
          if (id.includes('/curriculum/textDepth/depth_sv_a1b1')) return 'text-depth-sv-a1b1';
          if (id.includes('/curriculum/textDepth/depth_sv_b2c1')) return 'text-depth-sv-b2c1';
          if (id.includes('/curriculum/textDepth/depth_tr_a1b1')) return 'text-depth-tr-a1b1';
          if (id.includes('/curriculum/textDepth/depth_tr_b2c1')) return 'text-depth-tr-b2c1';
          if (id.includes('/curriculum/textDepth/depth_he_a1b1')) return 'text-depth-he-a1b1';
          if (id.includes('/curriculum/textDepth/depth_he_b2c1')) return 'text-depth-he-b2c1';
          if (id.includes('/curriculum/textDepth/depth_nb_a1b1')) return 'text-depth-nb-a1b1';
          if (id.includes('/curriculum/textDepth/depth_nb_b2c1')) return 'text-depth-nb-b2c1';
          if (id.includes('/curriculum/textDepth/depth_da_a1b1')) return 'text-depth-da-a1b1';
          if (id.includes('/curriculum/textDepth/depth_da_b2c1')) return 'text-depth-da-b2c1';
          if (id.includes('/curriculum/extensiveReading/ext_ru_b1b2')) return 'ext-ru-b1b2';
          if (id.includes('/curriculum/extensiveReading/ext_ru_c1')) return 'ext-ru-c1';
          if (id.includes('/curriculum/extensiveReading/ext_ar_b1b2')) return 'ext-ar-b1b2';
          if (id.includes('/curriculum/extensiveReading/ext_ar_c1')) return 'ext-ar-c1';
          if (id.includes('/curriculum/extensiveReading/ext_ja_b1b2')) return 'ext-ja-b1b2';
          if (id.includes('/curriculum/extensiveReading/ext_ja_c1')) return 'ext-ja-c1';
          if (id.includes('/curriculum/extensiveReading/ext_he_b1b2')) return 'ext-he-b1b2';
          if (id.includes('/curriculum/extensiveReading/ext_he_c1')) return 'ext-he-c1';
          if (id.includes('/curriculum/swedishExpansion')) return 'curriculum-sv-exp';
          if (id.includes('/curriculum/turkishCourse')) return 'curriculum-tr';
          if (id.includes('/curriculum/turkishExpansion')) return 'curriculum-tr-exp';
          if (id.includes('/curriculum/hebrewCourse')) return 'curriculum-he';
          if (id.includes('/curriculum/hebrewExpansionPart1')) return 'curriculum-he-exp-part1';
          if (id.includes('/curriculum/hebrewExpansionPart2')) return 'curriculum-he-exp-part2';
          if (id.includes('/curriculum/hebrewExpansion')) return 'curriculum-he-exp';
          if (id.includes('/curriculum/norwegianCourse')) return 'curriculum-nb';
          if (id.includes('/curriculum/norwegianExpansionPart1')) return 'curriculum-nb-exp-part1';
          if (id.includes('/curriculum/norwegianExpansionPart2')) return 'curriculum-nb-exp-part2';
          if (id.includes('/curriculum/norwegianExpansion')) return 'curriculum-nb-exp';
          if (id.includes('/curriculum/danishCourse')) return 'curriculum-da';
          if (id.includes('/curriculum/danishExpansion')) return 'curriculum-da-exp';
          if (id.includes('/curriculum/portugueseCourse')) return 'curriculum-pt';
          if (id.includes('/curriculum/portugueseExpansionA1B1')) return 'curriculum-pt-exp-a1b1';
          if (id.includes('/curriculum/portugueseExpansionB2C1')) return 'curriculum-pt-exp-b2c1';
          if (id.includes('/curriculum/portugueseExpansion')) return 'curriculum-pt-exp';
          if (id.includes('/curriculum/expansionV9/expV9_en')) return 'curriculum-v9-en';
          if (id.includes('/curriculum/expansionV9/expV9_es')) return 'curriculum-v9-es';
          if (id.includes('/curriculum/expansionV9/expV9_fr')) return 'curriculum-v9-fr';
          if (id.includes('/curriculum/expansionV9/expV9_it')) return 'curriculum-v9-it';
          if (id.includes('/curriculum/expansionV9/expV9_de')) return 'curriculum-v9-de';
          if (id.includes('/curriculum/expansionV9/expV9_ru')) return 'curriculum-v9-ru';
          if (id.includes('/curriculum/expansionV9/expV9_ja')) return 'curriculum-v9-ja';
          if (id.includes('/curriculum/expansionV9/expV9_zh')) return 'curriculum-v9-zh';
          if (id.includes('/curriculum/expansionV9/expV9_ar_part1')) return 'curriculum-v9-ar-part1';
          if (id.includes('/curriculum/expansionV9/expV9_ar_part2')) return 'curriculum-v9-ar-part2';
          if (id.includes('/curriculum/expansionV9/expV9_ar')) return 'curriculum-v9-ar';
          if (id.includes('/curriculum/expansionV9/expV9_nl')) return 'curriculum-v9-nl';
          if (id.includes('/curriculum/expansionV9/expV9_af')) return 'curriculum-v9-af';
          if (id.includes('/curriculum/expansionV9/expV9_sv')) return 'curriculum-v9-sv';
          if (id.includes('/grammar/enGrammarExtra') || id.includes('/grammar/enGrammarV4')) return 'grammar-en';
          if (id.includes('/grammar/esGrammarExtra') || id.includes('/grammar/esGrammarV4')) return 'grammar-es';
          if (id.includes('/grammar/frGrammarExtra') || id.includes('/grammar/frGrammarV4')) return 'grammar-fr';
          if (id.includes('/grammar/itGrammarExtra') || id.includes('/grammar/itGrammarV4')) return 'grammar-it';
          if (id.includes('/grammar/deGrammarExtra') || id.includes('/grammar/deGrammarV4')) return 'grammar-de';
          if (id.includes('/grammar/ruGrammarGuide') || id.includes('/grammar/ruGrammarV4')) return 'grammar-ru';
          if (id.includes('/grammar/jaGrammarGuide') || id.includes('/grammar/jaGrammarV4')) return 'grammar-ja';
          if (id.includes('/grammar/zhGrammarGuide') || id.includes('/grammar/zhGrammarV4')) return 'grammar-zh';
          if (id.includes('/grammar/arGrammarGuide')) return 'grammar-ar';
          if (id.includes('/grammar/nlGrammarGuide')) return 'grammar-nl';
          if (id.includes('/grammar/afGrammarGuide')) return 'grammar-af';
          if (id.includes('/grammar/svGrammarGuide')) return 'grammar-sv';
          if (id.includes('/grammar/trGrammarGuide')) return 'grammar-tr';
          if (id.includes('/grammar/heGrammarGuide')) return 'grammar-he';
          if (id.includes('/grammar/nbGrammarGuide')) return 'grammar-nb';
          if (id.includes('/grammar/daGrammarGuide')) return 'grammar-da';
          if (id.includes('/grammar/ptGrammarGuide')) return 'grammar-pt';
          if (id.includes('/data/exams/examsPortuguese')) return 'exams-pt';
          if (id.includes('/data/exams/examsNordicSemitic')) return 'exams-nordic-semitic';
          if (id.includes('/data/exams/examsEnglish')) return 'exams-en';
          if (id.includes('/data/exams/examsCelpip')) return 'exams-celpip';
          if (id.includes('/data/exams/examGermanicNordicSeeds')) return 'exams-germanic-nordic';
          if (id.includes('/data/exams/examScriptsSemiticSeeds')) return 'exams-scripts-semitic';
          if (id.includes('/data/exams/examEnrichment')) return 'exams-enrichment';
          if (id.includes('/data/exams/examRomanceSeeds')) return 'exams-romance-seeds';
          if (id.includes('/data/exams/examsRomance')) return 'exams-romance';
          if (id.includes('/data/exams/examsGermanic')) return 'exams-germanic';
          if (id.includes('/data/exams/examsScripts')) return 'exams-scripts';
          if (id.includes('/data/gradedReaders/readersGroup1')) return 'graded-readers-g1';
          if (id.includes('/data/gradedReaders/readersGroup2')) return 'graded-readers-g2';
          if (id.includes('/data/gradedReaders/readersGroup3')) return 'graded-readers-g3';
          if (id.includes('/curriculum/a1a2Reading/a1a2_')) {
            const match = id.match(/a1a2_([a-z]{2})\.ts/);
            return match ? `a1a2-${match[1]}` : 'a1a2-reading';
          }
          if (id.includes('/data/interactiveVideosExtra')) return 'interactive-videos-extra';
          if (id.includes('/data/interactiveVideos')) return 'interactive-videos';
          if (id.includes('/curriculum/idiomsSlangExpansion')) return 'curriculum-idioms-slang';
          if (id.includes('/data/scriptTrainerData')) return 'script-trainer';
          if (id.includes('/data/podcastEpisodes')) return 'podcasts';
          if (id.includes('/data/tutorScenariosV9/')) return 'tutor-scenarios-v9';
          if (
            id.includes('/data/tutorScenariosTr') ||
            id.includes('/data/tutorScenariosHe') ||
            id.includes('/data/tutorScenariosNb') ||
            id.includes('/data/tutorScenariosDa')
          ) {
            return 'tutor-scenarios-nordic';
          }
          if (id.includes('/data/tutorScenariosPt')) return 'tutor-scenarios-pt';
          if (id.includes('TutorScenariosV4') || id.includes('ScenariosV4')) {
            return 'tutor-scenarios-v4';
          }
          if (
            id.includes('/data/tutorScenariosAr') ||
            id.includes('/data/tutorScenariosNl') ||
            id.includes('/data/tutorScenariosAf') ||
            id.includes('/data/tutorScenariosSv')
          ) {
            return 'tutor-scenarios-ext';
          }
          if (
            id.includes('/data/tutorScenariosRu') ||
            id.includes('/data/tutorScenariosJa') ||
            id.includes('/data/tutorScenariosZh')
          ) {
            return 'tutor-scenarios-scripts';
          }
          if (id.includes('/data/tutorScenarios')) return 'tutor-scenarios-core';
          if (id.includes('/data/placement/')) {
            if (id.includes('/data/placement/uiStrings') || id.includes('/data/placement/lazyPlacementLoader')) {
              return 'placement-ui';
            }
            const langMatch = id.match(/placement(?:Listening|Questions)?([A-Z][a-z])\.ts$/);
            if (langMatch) {
              return `placement-${langMatch[1].toLowerCase()}`;
            }
            return 'placement-bank';
          }
          if (id.includes('/data/grammarGuide')) {
            return 'grammar-guide';
          }
          if (id.includes('/utils/japaneseKana')) return 'japanese-kana';
          if (id.includes('/data/visualConcepts')) return 'visual-concepts';
          if (id.includes('/data/specializedTracks/constants')) return undefined;
          if (id.includes('/data/specializedTracks/builder')) return 'specialized-tracks-builder';
          if (id.includes('/data/specializedTracks/expansionWave2_core')) return 'specialized-wave2-core';
          if (id.includes('/data/specializedTracks/expansionWave2_ext1')) return 'specialized-wave2-ext1';
          if (id.includes('/data/specializedTracks/expansionWave2_ext2')) return 'specialized-wave2-ext2';
          if (id.includes('/data/specializedTracks/survivalTrackA1A2')) return 'specialized-tracks-survival';
          if (id.includes('/data/specializedTracks/tracks_')) {
            const m = id.match(/tracks_([a-z]{2})\.ts/);
            if (m) return `specialized-tracks-${m[1]}`;
          }
          if (id.includes('/data/regionalAccents')) return 'regional-accents';
          if (id.includes('/utils/relationalSync')) return 'relational-sync';
          if (id.includes('/data/specializedTracks')) return 'specialized-tracks';
          if (
            id.includes('/utils/curriculum/curriculumPlanner') ||
            id.includes('/utils/curriculum/syllabus') ||
            id.includes('/data/curriculum/syllabus/')
          ) {
            return 'curriculum-planner';
          }
          if (id.includes('/utils/curriculum/vocabLedger')) return 'vocab-ledger';
          if (id.includes('/utils/curriculum/checkpointEngine')) return 'checkpoint-engine';
          if (
            id.includes('/data/legalDocuments') ||
            id.includes('/components/LegalDocumentModal')
          ) {
            return 'legal-docs';
          }
          return undefined;
        },
      },
    },
  },
}));
