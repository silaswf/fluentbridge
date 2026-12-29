/**
 * @file src/types/learning.ts
 * @description Definições TypeScript centrais do domínio pedagógico: LanguageCode (17 idiomas), CEFRLevel, Topic, LessonStep, VocabCard, MockExam, UserProfile e PlatformState.
 * @exports CEFRLevel, SkillType, TipCategory, Accent, LanguageCode, UserRole, StudentEnrollmentType, LanguageDialect (+46)
 */
import type { LessonAttemptRecord } from '../utils/curriculum/masteryEngine';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

/** F3/F8 — taxonomia de erro persistida em `MistakeEntry.errorTag`. */
export type ErrorTag =
  | 'tense'
  | 'article'
  | 'preposition'
  | 'word_order'
  | 'agreement'
  | 'register'
  | 'vocabulary'
  | 'spelling'
  | 'pronunciation'
  | 'unknown';

export type SkillType = 'listening' | 'reading' | 'speaking' | 'writing';

export type TipCategory = 'grammar' | 'pronunciation' | 'false_friend' | 'culture';

export type Accent = 'en-US' | 'en-GB';

export type LanguageCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'it'
  | 'ru'
  | 'ja'
  | 'zh'
  | 'ar'
  | 'nl'
  | 'af'
  | 'sv'
  | 'tr'
  | 'he'
  | 'nb'
  | 'da'
  | 'pt';

export type UserRole = 'teacher' | 'student';

export type StudentEnrollmentType = 'class' | 'vip' | 'independent';

export interface LanguageDialect {
  code: string;
  label: string;
  flag: string;
}

export interface LanguageCourse {
  code: LanguageCode;
  namePt: string;
  nativeName: string;
  flag: string;
  dialects: LanguageDialect[];
  available: boolean;
  descriptionPt: string;
}

export interface TipExample {
  en: string;
  pt: string;
  highlight?: string;
}

export interface GrammarFormula {
  aff: string;
  neg: string;
  int: string;
  keywords?: string;
}

export interface TipContent {
  id: string;
  category: TipCategory;
  title: string;
  summary: string;
  details: string;
  grammarFormula?: GrammarFormula;
  examples: TipExample[];
  warning?: string;
}

export interface GlossWord {
  word: string;
  translation: string;
  ipa?: string;
  note?: string;
}

export interface TipStep {
  id: string;
  type: 'tip';
  tip: TipContent;
}

export interface ListeningStep {
  id: string;
  type: 'listening';
  audioText: string;
  speakerLabel: string;
  contextPt: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hintTip: string;
}

export interface ReadingStep {
  id: string;
  type: 'reading';
  title: string;
  format: 'chat' | 'menu' | 'email' | 'boarding_pass' | 'article';
  text: string;
  glossary: GlossWord[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hintTip: string;
}

export interface SpeakingStep {
  id: string;
  type: 'speaking';
  promptPt: string;
  targetSentence: string;
  translationPt: string;
  ipa: string;
  brPhoneticHint: string;
  focusTip: string;
}

export interface WritingBuilderStep {
  id: string;
  type: 'writing_builder';
  promptPt: string;
  targetSentence: string;
  words: string[];
  distractors?: string[];
  explanation: string;
  hintTip: string;
}

export interface WritingChecklistItem {
  label: string;
  keywords: string[];
}

export interface WritingFreeStep {
  id: string;
  type: 'writing_free';
  promptPt: string;
  scenarioPt: string;
  minWords: number;
  checklist: WritingChecklistItem[];
  modelAnswer: string;
  hintTip: string;
}

export interface MatchingPair {
  id: string;
  target: string;
  pt: string;
}

export interface MatchingStep {
  id: string;
  type: 'matching';
  promptPt: string;
  pairs: MatchingPair[];
  hintTip: string;
}

export interface FillBlankStep {
  id: string;
  type: 'fill_blank';
  promptPt: string;
  sentenceBefore: string;
  sentenceAfter: string;
  verbHint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hintTip: string;
}

export interface DictationStep {
  id: string;
  type: 'dictation';
  promptPt: string;
  audioText: string;
  translationPt: string;
  hintTip: string;
}

export interface MinimalPairOption {
  word: string;
  ipa: string;
  meaningPt: string;
}

export interface MinimalPairsStep {
  id: string;
  type: 'minimal_pairs';
  promptPt: string;
  targetWord: string;
  targetIpa: string;
  contrastWord: string;
  contrastIpa: string;
  options: MinimalPairOption[];
  correctIndex: number;
  explanation: string;
  hintTip: string;
}

export interface StoryDialogueLine {
  speaker: string;
  voice: 'female' | 'male';
  dialectCode: string;
  text: string;
  translationPt: string;
}

export interface StoryStep {
  id: string;
  type: 'story';
  title: string;
  settingPt: string;
  lines: StoryDialogueLine[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hintTip: string;
}

export interface VocabIntroStep {
  id: string;
  type: 'vocab_intro';
  titlePt?: string;
  cards: VocabCard[];
}

export interface ScriptPhonicsChar {
  char: string;
  reading: string;
  meaningPt: string;
  exampleWord: string;
  examplePt: string;
  strokes?: number;
  strokeHints?: string[];
  cursiveNote?: string;
  direction?: 'ltr' | 'rtl';
  jlptLevel?: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  forms?: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
}

export interface ScriptPhonicsStep {
  id: string;
  type: 'script_phonics';
  stageLabelPt?: string;
  categoryTitlePt: string;
  introPt: string;
  languageCode: 'ru' | 'ar' | 'ja' | 'zh' | 'he';
  items: ScriptPhonicsChar[];
  soundQuiz: {
    promptPt: string;
    audioText: string;
    options: Array<{ char: string; reading: string }>;
    correctIndex: number;
    explanationPt: string;
  };
}

export interface PictureChoiceStep {
  id: string;
  type: 'picture_choice';
  stageLabelPt?: string;
  promptPt: string;
  audioText: string;
  targetWord: string;
  options: Array<{
    conceptId: string;
    label: string;
    translationPt: string;
    imageUrl?: string;
  }>;
  correctIndex: number;
  explanationPt: string;
}

export interface WordBankStep {
  id: string;
  type: 'word_bank';
  stageLabelPt?: string;
  promptPt: string;
  targetSentence: string;
  tokens: string[];
  distractors?: string[];
  explanation: string;
  hintTip: string;
}

export interface SpotErrorStep {
  id: string;
  type: 'spot_error';
  stageLabelPt?: string;
  promptPt: string;
  sentenceWithError: string;
  errorSegment: string;
  correctedSegment: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hintTip: string;
}

/** F5 — leitura extensiva (etapa aditiva). Conteúdo autoral; `courseCohesion`/`contentLoader` não gera texto longo. */
export interface ExtensiveReadingStep {
  id: string;
  type: 'extensive_reading';
  /** `title` + `titlePt`. */
  title?: string;
  titlePt?: string;
  /** `source` (fonte autoral). */
  source?: string;
  /** `level`. */
  level?: CEFRLevel;
  /** `text` agregado (3-5 parágrafos `paragraphs`). */
  text?: string;
  /** 3-5 parágrafos. */
  paragraphs: string[];
  /** `wordCount` == contagem real ±2%. */
  wordCount: number;
  /** glossário = 8 (`GlossWord`). */
  glossary?: GlossWord[];
  /** `targetWords` 5-8 da unidade, presentes no texto. */
  targetWords?: string[];
  /** `literal`, `inference`, `vocabInContext`, `purpose`. */
  questions: Array<{
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    /** `literal|inference|vocab_in_context|purpose`. */
    kind?: 'literal' | 'inference' | 'vocab_in_context' | 'purpose' | 'vocabInContext';
  }>;
  /** `literal` `inference` `vocabInContext` `purpose` (compat docs). */
  literal?: string;
  inference?: string;
  vocabInContext?: string;
  purpose?: string;
  /** `hintTip`. */
  hintTip?: string;
}

/** F7 — parafrase (etapa aditiva, B1+). */
export interface ParaphraseStep {
  id: string;
  type: 'paraphrase';
  title?: string;
  titlePt?: string;
  promptPt: string;
  sourceSentence: string;
  targetMeaning: string;
  acceptedKeywords: string[];
  modelAnswer: string;
  explanation: string;
  hintTip?: string;
}

export type LessonStep =
  | VocabIntroStep
  | ScriptPhonicsStep
  | TipStep
  | ListeningStep
  | ReadingStep
  | SpeakingStep
  | WritingBuilderStep
  | WritingFreeStep
  | MatchingStep
  | FillBlankStep
  | DictationStep
  | MinimalPairsStep
  | StoryStep
  | PictureChoiceStep
  | WordBankStep
  | SpotErrorStep
  | ExtensiveReadingStep
  | ParaphraseStep;

export type TrackTag = 'travel' | 'business' | 'exam' | 'career' | 'daily';

export interface Topic {
  id: string;
  schoolId?: string;
  languageCode?: LanguageCode;
  titlePt: string;
  titleEn: string;
  subtitle: string;
  level: CEFRLevel;
  estimatedMinutes: number;
  icon: string;
  color: string;
  isCustom?: boolean;
  coverConceptId?: string;
  coverImageUrl?: string;
  trackTags?: TrackTag[];
  moduleIndex?: number;
  moduleTitlePt?: string;
  moduleId?: string;
  /** C10.1 (v25.0.0) — arco narrativo temático A1→C1 (ex.: Sobrevivência, Vida Urbana, Trabalho). */
  arcId?: string;
  arcTitlePt?: string;
  arcGoalPt?: string;
  conceptKey?: string;
  prerequisiteConcepts?: string[];
  /** F2 — posição determinística na trilha planejada (0..N-1 dentro do idioma). */
  syllabusOrder?: number;
  /** F2 — "can-do" pedagógico da unidade (ex.: apresentar-se e dizer de onde é). */
  canDoPt?: string;
  /** F2 — pré-requisito derivado do planejador (scaffold linear), separado dos pré-requisitos explícitos. */
  derivedPrerequisiteConcept?: string;
  /** CUR-NEW-09 (Onda 3) — indica unidade pertencente ao módulo introdutório Pré-A1 (scripts não latinos). */
  preA1Foundation?: boolean;
  recycledLinks?: Array<{ topicId: string; titlePt: string; words: string[] }>;
  topicTipsSummary: string[];
  steps: LessonStep[];
  /** F5 — `TEXT_PROFILE` medido. */
  textProfile?: {
    readingWordCount: number;
    listeningWordCount: number;
    speakingWordCount: number;
    writingModelWordCount: number;
    ok: boolean;
    violations: Array<{ kind: string; stepId?: string; wordCount: number; min: number; max: number; message: string }>;
    extensiveReadingWordCount?: number;
    readingProfileOk?: boolean;
  };
  /** F5 — `textProfilePending` + UI "conteúdo em expansão". Não simula. */
  textProfilePending?: boolean;
}

export interface VocabCard {
  id: string;
  topicId: string;
  languageCode?: LanguageCode;
  word: string;
  translation: string;
  ipa: string;
  exampleEn: string;
  examplePt: string;
  category: string;
  strength: 'weak' | 'medium' | 'mastered';
  reviewCount: number;
  nextReviewAt?: string;
  intervalDays?: number;
  easeFactor?: number;
  repetitions?: number;
  lapses?: number;
  isRecycled?: boolean;
  recycledFromTitle?: string;
  level?: CEFRLevel;
  visualConceptId?: string;
  imageUrl?: string;
  fsrsStability?: number;
  fsrsDifficulty?: number;
  fsrsLapses?: number;
}

export interface PronunciationRubric {
  clarity: number;
  intonation: number;
  rhythm: number;
}

export interface StudentSubmission {
  id: string;
  schoolId?: string;
  languageCode?: LanguageCode;
  type: 'writing' | 'speaking';
  studentId: string;
  studentName: string;
  classId?: string;
  teacherId?: string;
  topicId: string;
  topicTitle: string;
  promptPt: string;
  responseText: string;
  audioId?: string;
  audioDataUrl?: string;
  audioPath?: string;
  audioDurationSec?: number;
  targetSentence?: string;
  autoPronunciationScore?: number;
  createdAt: string;
  createdAtIso?: string;
  audioArchived?: boolean;
  audioExpiredAt?: string;
  status: 'pending' | 'reviewed';
  teacherFeedback?: string;
  correctedText?: string;
  teacherBadge?: string;
  pronunciationRubric?: PronunciationRubric;
  /** Ciclo 12 (PROF-12) — feedback opcional em áudio do professor (retrocompatível). */
  teacherAudioNoteUrl?: string;
  teacherAudioDurationSec?: number;
}

export interface ClassGroup {
  id: string;
  schoolId?: string;
  languageCode?: LanguageCode;
  teacherId?: string;
  name: string;
  code: string;
  level: CEFRLevel;
  schedule: string;
  description: string;
  recurringSchedule?: RecurringClassSlot[];
  fixedClassroom?: FixedLiveClassroomConfig;
  createdAt: string;
}

export interface CertificateRecord {
  id: string;
  schoolId?: string;
  languageCode?: LanguageCode;
  level: CEFRLevel;
  studentId: string;
  studentName: string;
  issuedAt: string;
  verificationCode: string;
  sha256Hash?: string;
  verifyUrl?: string;
  issuedBy: string;
  avgScore: number;
  totalHours: number;
  skillScores: Record<SkillType, number>;
}

export interface DailyQuestsProgress {
  lessonsCompletedToday: number;
  vocabReviewedToday: number;
  tutorSessionsToday: number;
  claimedQuestIds: string[];
}

export interface TeacherAssignment {
  id: string;
  schoolId?: string;
  title: string;
  description: string;
  classId?: string;
  studentId?: string;
  teacherId?: string;
  languageCode: LanguageCode;
  topicId?: string;
  dueDate: string;
  createdAt: string;
  createdBy: string;
}

export interface TopicProgressRecord {
  stepIdx: number;
  completedSteps: number[];
  totalSteps: number;
  updatedAt: string;
}

export interface MistakeEntry {
  id: string;
  languageCode: LanguageCode;
  topicId: string;
  topicTitle: string;
  skill: SkillType | 'grammar' | 'vocab';
  prompt: string;
  studentAnswer: string;
  expectedAnswer: string;
  explanation: string;
  createdAt: string;
  reviewCount: number;
  resolved?: boolean;
  /** F3/F8 — categoria taxonômica do erro; opcional por compatibilidade. */
  errorTag?: ErrorTag;
  /** F8 — chave conceitual associada ao erro (para recomendação). */
  conceptKey?: string;
  /** F8 — indica erro confirmado (diagnósticos incertos nunca entram como confirmados). */
  confirmed?: boolean;
}

export interface PronunciationHistoryEntry {
  id: string;
  languageCode: LanguageCode;
  topicId: string;
  score: number;
  weakWords: string[];
  createdAt: string;
}

export interface ExamAttemptRecord {
  id: string;
  examId: string;
  examTypeId: string;
  languageCode: LanguageCode;
  officialScoreLabel: string;
  rawPercent: number;
  passed: boolean;
  sectionScores: Record<string, number>;
  practiceCategory?: string;
  completedAt: string;
}

export interface CommunityReply {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatarColor: string;
  authorRole: UserRole;
  content: string;
  correctionSuggestion?: string;
  likes: string[];
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  schoolId?: string;
  languageCode: LanguageCode;
  authorId: string;
  authorName: string;
  authorAvatarColor: string;
  authorRole: UserRole;
  level: CEFRLevel;
  category: 'question' | 'correction' | 'culture' | 'milestone' | 'study_partner';
  title: string;
  body: string;
  targetSnippet?: string;
  likes: string[];
  reactions?: Record<string, string[]>;
  acceptedReplyId?: string;
  replies: CommunityReply[];
  pinned?: boolean;
  studyGroup?: string;
  createdAt: string;
}

export type LearningGoalType = 'travel' | 'career' | 'exam' | 'abroad' | 'culture';

export type DayOfWeekKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface RecurringClassSlot {
  id: string;
  dayOfWeek: DayOfWeekKey;
  startTime: string;
  durationMin: number;
  languageCode?: LanguageCode;
  note?: string;
}

export interface FixedLiveClassroomConfig {
  provider: 'jitsi' | 'google_meet' | 'ms_teams';
  meetingUrl: string;
  roomSlug?: string;
  calendarSeriesUrl?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface LiveSessionRecord {
  id: string;
  schoolId?: string;
  languageCode: LanguageCode;
  teacherId: string;
  teacherName: string;
  studentId?: string;
  classId?: string;
  title: string;
  scheduledAt: string;
  durationMin: number;
  roomSlug: string;
  provider?: 'jitsi' | 'google_meet' | 'ms_teams';
  meetingUrl?: string;
  calendarEventUrl?: string;
  transcriptMinutes?: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  notes: string;
  generatedAssignmentId?: string;
  attendance?: Record<string, 'present' | 'absent' | 'late'>;
  participationScore?: Record<string, number>;
  rescheduledAt?: string;
  rescheduleReason?: string;
  previousScheduledAt?: string;
  createdAt: string;
}

export type SubscriptionPlanId =
  | 'free'
  | 'school_grant'
  | 'student_pro'
  | 'student_vip'
  | 'school_b2b';

export type SubscriptionStatus =
  | 'lifetime_free'
  | 'active'
  | 'trialing'
  | 'past_due'
  | 'canceled';

export type BillingProvider = 'none' | 'manual' | 'stripe' | 'mercadopago';

export interface UserSubscription {
  planId: SubscriptionPlanId;
  status: SubscriptionStatus;
  provider?: BillingProvider;
  externalCustomerId?: string;
  externalSubscriptionId?: string;
  currentPeriodEnd?: string;
  grantedByAdmin?: boolean;
  updatedAt?: string;
}

export interface BillingConfig {
  billingEnabled: boolean;
  provider: BillingProvider;
  freeNoticePt?: string;
  updatedAt?: string;
}

export interface SchoolSsoConfig {
  enabled: boolean;
  provider: 'google-workspace' | 'microsoft-entra' | 'oidc';
  allowedDomains: string[];
  tenantId?: string;
  clientId?: string;
  issuerUrl?: string;
  autoProvisionStudents?: boolean;
  updatedAt?: string;
}

export interface SchoolLtiConfig {
  enabled: boolean;
  platform: 'canvas' | 'moodle' | 'google-classroom' | 'generic';
  issuer?: string;
  clientId?: string;
  deploymentId?: string;
  authLoginUrl?: string;
  jwksUrl?: string;
  gradePassbackEnabled?: boolean;
  updatedAt?: string;
}

export interface SchoolBillingAutomationConfig {
  enabled: boolean;
  pricePerSeatBrl: number;
  seatLimit: number;
  billingDayOfMonth: number;
  gracePeriodDays: number;
  autoReminderEnabled: boolean;
  reminderEmail?: string;
  updatedAt?: string;
}

export interface SchoolInvoiceRecord {
  id: string;
  schoolId: string;
  referenceMonth: string;
  activeSeats: number;
  amountBrl: number;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  reminderCount: number;
  createdAt: string;
}

export interface SchoolTenant {
  id: string;
  slug: string;
  name: string;
  inviteCode: string;
  ownerEmail?: string;
  primaryColor?: string;
  logoUrl?: string;
  geminiApiKey?: string;
  coordinatorSignatureName?: string;
  coordinatorTitle?: string;
  ssoConfig?: SchoolSsoConfig;
  ltiConfig?: SchoolLtiConfig;
  billingAutomation?: SchoolBillingAutomationConfig;
  nationalLeagueOptIn?: boolean;
  /** CUR-08 / PROF-05 / ADP-07 — política escolar de desbloqueio de módulos ('soft' padrão, 'strict' exige checkpoint; nunca bloqueia unidades já concluídas). */
  curriculumGateMode?: 'soft' | 'strict';
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface AdminAuditLogEntry {
  id: string;
  actorEmail: string;
  action: string;
  targetLabel: string;
  schoolId?: string;
  createdAt: string;
}

export interface WeeklyStudyDay {
  dayIndex: number;
  dayLabelPt: string;
  focusTitlePt: string;
  targetView: 'learn' | 'review' | 'tutor' | 'exams' | 'news';
  estimatedMinutes: number;
  completed?: boolean;
}

export interface WeeklyStudyPlan {
  weekKey: string;
  generatedAt: string;
  source: 'ai' | 'local';
  focusSummaryPt: string;
  days: WeeklyStudyDay[];
}

export interface AllocationHistoryEntry {
  id: string;
  changedAt: string;
  changedBy: string;
  fromSchoolId?: string;
  toSchoolId: string;
  fromTeacherId?: string;
  toTeacherId?: string;
  note?: string;
}

export interface CustomAssessmentQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation?: string;
}

export interface CustomAssessment {
  id: string;
  schoolId?: string;
  teacherId: string;
  languageCode: LanguageCode;
  title: string;
  description?: string;
  classId?: string;
  dueDate?: string;
  questions: CustomAssessmentQuestion[];
  createdAt: string;
}

export interface CustomAssessmentAttempt {
  id: string;
  assessmentId: string;
  schoolId?: string;
  studentId: string;
  studentName: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  answers: number[];
  completedAt: string;
}

/** F4 — resultado persistido de checkpoint. */
export interface CheckpointResult {
  scorePercent: number;
  passed: boolean;
  attempts: number;
  completedAt: string;
  /** `checkpointVersion` no momento da conclusão. */
  checkpointVersion?: number;
  /** F10 — verdadeiro quando inferido de ID legado sem evidência detalhada (não aprova novo certificado). */
  legacyInferred?: boolean;
}

export interface UserProfile {
  id: string;
  schoolId?: string;
  name: string;
  teacherDisplayName?: string;
  email: string;
  password: string;
  authProviders?: Array<'google' | 'password'>;
  hasPasswordAuth?: boolean;
  onboarding60sCompleted?: boolean;
  highContrastMode?: boolean;
  role: UserRole;
  isMasterAdmin?: boolean;
  isSchoolAdmin?: boolean;
  blocked?: boolean;
  blockedReason?: string;
  /**Timestamp ISO da última ação administrativa (bloqueio, papel, escola) para impedir autodesbloqueio no merge (DATA-NEW-04).*/
  adminUpdatedAt?: string;
  classId?: string;
  assignedTeacherId?: string;
  enrollmentType?: StudentEnrollmentType;
  teacherInviteCode?: string;
  unlinkedNoticePending?: boolean;
  unlinkedByTeacherName?: string;
  avatarColor: string;
  activeLanguage: LanguageCode;
  activeLanguageUpdatedAt?: number;
  crdtVectorClock?: Record<string, number>;
  dialectByLanguage: Record<string, string>;
  accent: Accent;
  recommendedLevel?: CEFRLevel;
  recommendedLevelByLanguage?: Partial<Record<LanguageCode, CEFRLevel>>;
  learningGoal?: LearningGoalType;
  goalTargetDate?: string;
  dailyGoalMinutes: number;
  todayMinutes: number;
  xp: number;
  xpByLanguage?: Partial<Record<LanguageCode, number>>;
  weeklyXpByLanguage?: Partial<Record<LanguageCode, number>>;
  weeklyXpWeekKey?: string;
  pronunciationHistory?: PronunciationHistoryEntry[];
  examAttempts?: ExamAttemptRecord[];
  streakDays: number;
  completedTopicIds: string[];
  completedCheckpoints?: string[];
  /** F4 — `checkpointResults[checkpointId] = { scorePercent, passed, attempts, completedAt }`. */
  checkpointResults?: Record<string, CheckpointResult>;
  /** F3 — domínio por conceito `masteryByConcept` (0..1); fonte de verdade; fallback `skillScores/100`. */
  masteryByConcept?: Record<string, number>;
  /** F3 — log de tentativas (`cap 200`, FIFO); idempotência por `lessonId`. */
  lessonAttemptLog?: LessonAttemptRecord[];
  /** F3/F10 — versão de schema curricular; migração pura `v0 → v1 → v2`. */
  curriculumSchemaVersion?: number;
  /** F10 — unidades de níveis anteriores puladas com confirmação explícita no nivelamento (sem XP retroativo). */
  placementSkippedTopicIds?: string[];
  /** Registra idiomas cujo Placement CAT foi concluído sem áudio (ADP-NEW-03). */
  placementSkippedListeningByLanguage?: Partial<Record<LanguageCode, boolean>>;
  topicStepProgress?: Record<string, TopicProgressRecord>;
  learnedVocabIds?: string[];
  mistakeBank?: MistakeEntry[];
  skillScores: Record<SkillType, number>;
  vocab: VocabCard[];
  issuedCertificates: CertificateRecord[];
  dailyQuests: DailyQuestsProgress;
  claimedChallengeIds?: string[];
  /** Opt-in de participação nas Ligas anonimizadas da escola (SQL §22 / v26.3.0). */
  leagueOptIn?: boolean;
  /** Apelido opcional exibido nas Ligas anonimizadas (máx. 40 chars; nunca e-mail). */
  leagueDisplayName?: string;
  streakFreezes?: number;
  lastStudyDate?: string;
  themeMode?: 'light' | 'dark' | 'system';
  reminderEnabled?: boolean;
  reminderTime?: string;
  srsAlgorithm?: 'sm2' | 'fsrs';
  fsrsTargetRetention?: number;
  weeklyStudyPlan?: WeeklyStudyPlan;
  allocationHistory?: AllocationHistoryEntry[];
  recurringSchedule?: RecurringClassSlot[];
  fixedClassroom?: FixedLiveClassroomConfig;
  googleCalendarConnected?: boolean;
  googleCalendarEmail?: string;
  newsArticlesReadIds?: string[];
  subscription?: UserSubscription;
  createdAt: string;
}

export interface CloudConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
  geminiApiKey: string;
  lastSyncedAt?: string;
}

export interface SchoolNotice {
  id: string;
  schoolId: string;
  authorName: string;
  title: string;
  body: string;
  pinned?: boolean;
  createdAt: string;
  expiresAt?: string;
}

export interface PlatformState {
  schoolName: string;
  schools?: SchoolTenant[];
  teacherName: string;
  teacherAccessCode?: string;
  currentUserId: string | null;
  classes: ClassGroup[];
  users: UserProfile[];
  customTopics: Topic[];
  submissions: StudentSubmission[];
  assignments?: TeacherAssignment[];
  communityPosts?: CommunityPost[];
  liveSessions?: LiveSessionRecord[];
  cloudConfig: CloudConfig;
  billingConfig?: BillingConfig;
  auditLogs?: AdminAuditLogEntry[];
  customAssessments?: CustomAssessment[];
  assessmentAttempts?: CustomAssessmentAttempt[];
  schoolNotices?: SchoolNotice[];
  deletedUserIds?: string[];
  deletedClassIds?: string[];
  deletedTopicIds?: string[];
  deletedAssignmentIds?: string[];
  deletedCommunityPostIds?: string[];
  deletedLiveSessionIds?: string[];
}

export interface AITutorScenario {
  id: string;
  languageCode?: LanguageCode;
  titlePt: string;
  titleEn: string;
  level: CEFRLevel;
  personaName: string;
  personaRole: string;
  settingPt: string;
  goalsPt: string[];
  openingEn: string;
  openingPt: string;
  initialSuggestions: string[];
}

export interface ProsodyAnalysis {
  wpm: number;
  paceLabel: 'Lento' | 'Natural' | 'Rápido';
  intonationScore: number;
  fluencyScore: number;
  speechDurationSec: number;
  fillerWords: string[];
  tipPt: string;
}

export interface TutorMessage {
  id: string;
  sender: 'tutor' | 'student';
  textEn: string;
  translationPt?: string;
  feedbackPt?: string;
  correctedEn?: string;
  prosody?: ProsodyAnalysis;
  timestamp: string;
  /** F8 — tags de erro confirmados (excluindo `unknown`). */
  errorTags?: ErrorTag[];
  /** F8 — palavras-alvo usadas naturalmente no turno. */
  targetWordsUsed?: string[];
}
