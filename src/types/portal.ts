export type SectionId =
  | 'overview'
  | 'wizard'
  | 'examples'
  | 'hmk'
  | 'saved'
  | 'caselaw'
  | 'legislation'
  | 'checklist'
  | 'uyap'
  | 'tables'
  | 'education'
  | 'knowledge'
  | 'archive'
  | 'profile'
  | 'guide'
  | 'legal';

export type BranchDiscipline = 'ziraat' | 'gida' | 'veteriner';

export interface ReportExample {
  id: number;
  slug: string;
  discipline: BranchDiscipline;
  branchLabel: string;
  templateName: string;
  title: string;
  courtMeta: string;
  parties: string;
  task: string;
  documents: string;
  method: string;
  findings: string;
  calculation: string;
  conclusion: string;
  commonMistake: string;
  sourceNote?: string;
}

export interface WizardStepData {
  kunye: string;
  taraflar: string;
  konu: string;
  yontem: string;
  tespit: string;
  gorus: string;
  sonucImza: string;
}

export interface SavedReport {
  id: string;
  title: string;
  templateIndex: number;
  templateName: string;
  updatedAt: string;
  hmkScore: number;
  steps: WizardStepData;
}

export interface HmkCriterion {
  id: string;
  title: string;
  question: string;
  goodExample: string;
  badExample: string;
  suggestion: string;
  keywords: string[];
}

export interface HmkScanResult {
  id: string;
  timestamp: string;
  excerpt: string;
  score: number;
  matchedIds: string[];
  missingIds: string[];
}

export interface CaseLawItem {
  id: string;
  subject: string;
  court: 'Asliye Hukuk' | 'Sulh Hukuk' | 'Yargıtay — Temsili Daire';
  year: number;
  title: string;
  dispute: string;
  summary: string;
  principle: string;
  expertNote: string;
  relatedLaw: string;
}

export interface LegislationArticle {
  id: string;
  code: string;
  title: string;
  summary: string;
  practiceNote: string;
  commonMistake: string;
}

export interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  guidance: string;
  critical: boolean;
}

export interface UyapStage {
  step: number;
  title: string;
  description: string;
  documents: string;
  commonMistake: string;
}

export interface CropYieldRow {
  crop: string;
  region: string;
  year: number;
  yieldKgDa: number;
  yieldTonHa: number;
  priceTlKg: number;
}

export interface LivestockRow {
  breed: string;
  type: string;
  yieldMetric: string;
  region: string;
}

export interface FeedRow {
  name: string;
  energy: string;
  protein: string;
  note: string;
}

export interface EducationLesson {
  id: string;
  title: string;
  durationMin: number;
  outcomes: string;
  sections: string[];
  practiceNote: string;
  keyPoints: string[];
  question: string;
  answer: string;
}

export interface EducationModule {
  id: string;
  number: number;
  title: string;
  level: 'Başlangıç' | 'Orta' | 'İleri';
  totalMinutes: number;
  summary: string;
  lessons: EducationLesson[];
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  readMinutes: number;
  relatedSection: SectionId;
  relatedLabel: string;
  lead: string;
  body: string[];
  checklistTakeaway: string;
}

export interface ArchiveEntry {
  id: string;
  tab: 'Raporlar' | 'Belgeler' | 'Taramalar';
  name: string;
  note: string;
  addedAt: string;
}

export interface UserProfile {
  fullName: string;
  role: string;
  specialty: string;
  chamberNo: string;
  updatedAt?: string;
}

export interface LegalConsent {
  accepted: boolean;
  timestamp: string;
}
