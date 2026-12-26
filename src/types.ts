export type Lang = 'en' | 'hi' | 'mr';
export type ThemeMode = 'light' | 'dark';

export type ScreenPreviewId = 'home' | 'calendar' | 'pcod' | 'wellness' | 'sync';

export interface CycleCalcResult {
  nextDate: string;
  ovulationDate: string;
  fertileStart: string;
  fertileEnd: string;
  daysRemaining: number;
  currentPhase: string;
}

export type AdminTab = 'overview' | 'releases' | 'cms' | 'inbox' | 'audit';

export interface ApkRelease {
  id: string;
  version: string;
  versionCode: number;
  apkUrl: string;
  sizeLabel: string;
  minSdk: string;
  targetSdk: string;
  sha256?: string;
  releaseDate: string;
  notes: string;
  highlights: string[];
  published: boolean;
  isActive: boolean;
  updatedAt: string;
}

export interface AndroidUpdateConfig {
  latestVersion: string;
  latestVersionCode: number;
  minRequiredVersionCode: number;
  apkUrl: string;
  forceUpdate: boolean;
  maintenanceMode: boolean;
  title: Record<Lang, string>;
  message: Record<Lang, string>;
  updatedAt: string;
}

export type TicketStatus = 'new' | 'in_review' | 'planned' | 'resolved' | 'archived';
export type TicketCategory = 'bug' | 'feature' | 'health' | 'ui' | 'privacy';

export interface FeedbackTicket {
  id: string;
  category: TicketCategory;
  title: string;
  description: string;
  steps?: string;
  contact?: string;
  lang: Lang;
  status: TicketStatus;
  adminNotes?: string;
  githubIssueUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DailyAnalytics {
  date: string;
  views: number;
  apkClicks: number;
  lang_en: number;
  lang_hi: number;
  lang_mr: number;
  updatedAt?: string;
}

export interface AuditLogEntry {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  summary: string;
  timestamp: string;
}

export interface AnnouncementConfig {
  enabled: boolean;
  badge: string;
  text: Record<Lang, string>;
  ctaLabel: Record<Lang, string>;
  ctaHref: string;
}

export interface DevLogItem {
  id: string;
  version: string;
  date: string;
  badge: string;
  tone: 'emerald' | 'sky' | 'amber' | 'purple';
  title: string;
  summary: string;
  highlights: string[];
  showApkLink: boolean;
}

export interface RoadmapItem {
  id?: string;
  title: string;
  category: string;
  description: string;
  status: 'In Progress' | 'Coming Soon' | 'Planned';
  target: string;
  icon: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SiteOverrides {
  announcement?: AnnouncementConfig;
  heroTitleLine1?: Partial<Record<Lang, string>>;
  heroTitleHighlight?: Partial<Record<Lang, string>>;
  heroSubtitle?: Partial<Record<Lang, string>>;
  heroReleasePill?: Partial<Record<Lang, string>>;
  githubRepoUrl?: string;
  visibleSections?: {
    screens: boolean;
    features: boolean;
    calculator: boolean;
    pdfPreview: boolean;
    privacy: boolean;
    download: boolean;
    devLog: boolean;
    roadmap: boolean;
    faq: boolean;
    issues: boolean;
  };
  devLogItems?: DevLogItem[];
  roadmapItems?: RoadmapItem[];
  faqs?: Partial<Record<Lang, FaqItem[]>>;
  updatedAt?: string;
}
