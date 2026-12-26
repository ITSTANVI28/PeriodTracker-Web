import { DevLogItem, Lang, RoadmapItem, ScreenPreviewId } from '../types';

export const APP_URLS = {
  githubRepo: 'https://github.com/ITSTANVI28/PeriodTracker',
  githubIssues: 'https://github.com/ITSTANVI28/PeriodTracker/issues',
  githubNewIssue: 'https://github.com/ITSTANVI28/PeriodTracker/issues/new',
  directApk: 'https://github.com/ITSTANVI28/PeriodTracker/releases/download/v1.0.0/app-release.apk',
};

export interface LandingCopy {
  nav: {
    brand: string;
    brandSub: string;
    screens: string;
    features: string;
    calculator: string;
    privacy: string;
    download: string;
    devLog: string;
    faq: string;
    guideBtn: string;
    downloadCta: string;
    themeLabel: string;
    languageLabel: string;
  };
  hero: {
    releasePill: string;
    pillCloud: string;
    pillAlarms: string;
    pillAndroid: string;
    pillAdFree: string;
    pillPrivate: string;
    policyChip: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    githubCta: string;
    offlineBadge: string;
    offlineTooltipTitle: string;
    offlineTooltipBody: string;
    subline: string;
    trustCloud: string;
    trustAlarms: string;
    trustNoAccount: string;
  };
  screensSection: {
    badge: string;
    title: string;
    subtitle: string;
    tabs: Record<ScreenPreviewId, { label: string; tagline: string; badge: string; highlights: string[] }>;
    ctaText: string;
  };
  whatsNew: {
    badge: string;
    title: string;
    subtitle: string;
    bannerBadge: string;
    bannerTitle: string;
    bannerBody: string;
    bannerCta: string;
    bannerFaqCta: string;
  };
  features: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      icon: string;
      badge: string;
      tone: 'primary' | 'tertiary' | 'amber' | 'violet';
      title: string;
      description: string;
      highlights: string[];
    }>;
  };
  calculator: {
    badge: string;
    title: string;
    subtitle: string;
    lastPeriodLabel: string;
    cycleLengthLabel: string;
    daysUnit: string;
    shortLabel: string;
    avgLabel: string;
    longLabel: string;
    calcButton: string;
    resultHeader: string;
    daysAwaySuffix: string;
    nextPeriodLabel: string;
    ovulationLabel: string;
    fertileLabel: string;
    phaseLabel: string;
    teaserPrompt: string;
    teaserCta: string;
  };
  pdfPreview: {
    badge: string;
    title: string;
    subtitle: string;
    docBadge: string;
    docTitle: string;
    formatPill: string;
    patientId: string;
    avgCycle: string;
    exportDate: string;
    pcodScore: string;
    lowRiskVal: string;
    remarksTitle: string;
    remarksBody: string;
    engineNote: string;
    downloadBtn: string;
  };
  privacy: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    pillars: Array<{ icon: string; title: string; desc: string }>;
    compBadge: string;
    compTitle: string;
    compSubtitle: string;
    swipeHint: string;
    colFeature: string;
    colCommercial: string;
    colCycleSync: string;
    rows: Array<{ feature: string; commercial: string; cyclesync: string }>;
  };
  download: {
    badge: string;
    title: string;
    subtitle: string;
    officialTag: string;
    versionTag: string;
    releaseTitle: string;
    releaseSummary: string;
    specsTitle: string;
    downloadBtn: string;
    supportPrompt: string;
    starGithub: string;
    qrTitle: string;
    qrSubtitle: string;
    androidSupport: string;
    installTitle: string;
    installSteps: Array<{ step: string; title: string; desc: string }>;
    specCards: Array<{ label: string; value: string; accent?: 'emerald' | 'sky' }>;
  };
  devLog: {
    pill: string;
    craftedBy: string;
    title: string;
    subtitle: string;
    creatorName: string;
    creatorRole: string;
    creatorQuote: string;
    viewRepo: string;
    readMore: string;
    readLess: string;
    downloadApkLink: string;
    roadmapBadge: string;
    roadmapTitle: string;
    roadmapSubtitle: string;
    suggestTitle: string;
    suggestSubtitle: string;
    suggestCta: string;
  };
  creatorNote: {
    badge: string;
    heading: string;
    greeting: string;
    paragraphs: string[];
    pillars: Array<{ icon: string; title: string; sub: string }>;
    roleLine: string;
    skillsLine: string;
    repoBtn: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  issues: {
    badge: string;
    title: string;
    subtitle: string;
    categoryLabel: string;
    titleLabel: string;
    titlePlaceholder: string;
    descLabel: string;
    descPlaceholder: string;
    stepsLabel: string;
    stepsPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    openGithubBtn: string;
    viewIssuesBtn: string;
    anotherBtn: string;
  };
  footer: {
    credit: string;
    sourceCode: string;
    directApk: string;
    privacy: string;
    copyright: string;
  };
  quickMenu: {
    buttonLabel: string;
    headerTitle: string;
    downloadTitle: string;
    downloadSub: string;
    screensTitle: string;
    screensSub: string;
    privacyTitle: string;
    privacySub: string;
    guideTitle: string;
    guideSub: string;
    issueTitle: string;
    issueSub: string;
  };
}

export const LANDING_COPY: Record<Lang, LandingCopy> = {
  en: {
    nav: {
      brand: 'CycleSync',
      brandSub: 'Android App',
      screens: 'App Screens',
      features: 'Features',
      calculator: 'Predictor',
      privacy: 'Privacy',
      download: 'Download APK',
      devLog: 'Dev Log',
      faq: 'FAQ',
      guideBtn: 'Guide',
      downloadCta: 'Get APK v1.0',
      themeLabel: 'Theme',
      languageLabel: 'Language',
    },
    hero: {
      releasePill: 'v1.0.0 Production Release • Material 3 Expressive',
      pillCloud: 'Optional Cloud Sync',
      pillAlarms: 'Reboot-Proof Alarms',
      pillAndroid: 'Android 14 Ready',
      pillAdFree: '100% Ad-Free',
      pillPrivate: 'Local-First SQLite',
      policyChip: 'Privacy Policy',
      titleLine1: 'Master Your Cycle',
      titleHighlight: 'Privately on Android.',
      subtitle:
        'Track periods, explore your 360° cycle ring, assess PCOD/PCOS risk, follow hormone & cramp-relief guides, and export doctor-ready PDF reports — all in a sleek Material 3 Expressive Android app.',
      primaryCta: 'Download Android APK (8.4 MB)',
      secondaryCta: 'Preview App Screens',
      githubCta: 'GitHub',
      offlineBadge: 'Works 100% Offline',
      offlineTooltipTitle: 'Zero Internet Required',
      offlineTooltipBody:
        'CycleSync stores every period, symptom, and note inside your phone’s local SQLite/Room database. Optional Google Cloud Sync is strictly user-initiated.',
      subline: 'Android 7.0 – 14 (API 34) • Lightweight ~8.4 MB • Signed Production APK • Free & Open Source',
      trustCloud: 'Optional Firebase Cloud Sync',
      trustAlarms: '5 Smart Built-In Alarms',
      trustNoAccount: 'No Mandatory Account',
    },
    screensSection: {
      badge: 'Interactive Android App Preview',
      title: 'Designed for Clarity & Calm',
      subtitle:
        'Explore the exact Material 3 Expressive + Liquid Glass screens inside the CycleSync Android app before you install.',
      tabs: {
        home: {
          label: '360° Cycle Ring',
          tagline: 'Interactive radial ring, hormone wave & quick daily check-ins',
          badge: 'Home Dashboard',
          highlights: [
            'Interactive 360° ring with phase arcs & day scrubbing',
            'Estrogen, Progesterone & LH Peak wave chart',
            'Prediction confidence badge & hydration stepper',
          ],
        },
        calendar: {
          label: 'Calendar & Day Sheet',
          tagline: 'Color-coded cycle grid with tap-to-inspect Bottom Sheet',
          badge: 'Interactive Calendar',
          highlights: [
            'Logged period, predicted cycle, fertile & ovulation markers',
            'Tap any date for pregnancy probability & cycle phase',
            'Instant Edit / Delete / Log flow & 12+ symptoms',
          ],
        },
        pcod: {
          label: 'PCOD Screener',
          tagline: 'Clinical checklist with animated Risk Score Gauge (0–12)',
          badge: 'Clinical Screening',
          highlights: [
            'Evidence-backed hormonal & metabolic screening quiz',
            'Instant Low / Moderate / High risk classification',
            'Actionable nutrition & doctor consultation guidance',
          ],
        },
        wellness: {
          label: 'Wellness & Relief',
          tagline: 'Phase-aligned diet, yoga cards & 4-4-6 cramp breathing orb',
          badge: 'Wellness Hub',
          highlights: [
            'Searchable yoga, herbal tea & PCOS recipes gallery',
            '4-4-6 guided diaphragmatic breathwork timer',
            'Cycle-phase nutrition protocols for all 4 phases',
          ],
        },
        sync: {
          label: 'Cloud, Alarms & Lock',
          tagline: 'Optional Firestore 2-way backup, reboot-proof alarms & PIN/Biometric lock',
          badge: 'Privacy & Control',
          highlights: [
            'Google Sign-In 2-way Firestore sync & multi-device restore',
            'Boot-resilient AlarmManager smart reminders + custom alerts',
            '4-digit PIN + native Android Fingerprint unlock',
          ],
        },
      },
      ctaText: 'Get All Features in CycleSync Android v1.0 →',
    },
    whatsNew: {
      badge: "WHAT'S NEW IN RELEASE v1.0.0",
      title: 'Built for Modern Android',
      subtitle:
        'Our latest stable release pairs zero-compromise local privacy with optional Google Cloud backup, persistent alarms, and clinical exports.',
      bannerBadge: 'Production Release v1.0.0 Live',
      bannerTitle: 'Everything You Need for Total Cycle Harmony',
      bannerBody:
        'CycleSync combines fast offline Room/SQLite storage with optional Google Cloud Firestore sync, reboot-proof reminders, and doctor-ready PDF exports — completely free and ad-free.',
      bannerCta: 'Download Signed APK (~8.4 MB)',
      bannerFaqCta: 'Cloud Sync & Alarm FAQs',
    },
    features: {
      badge: 'Core Android Capabilities',
      title: 'Engineered for Every Cycle Phase',
      subtitle:
        'Every feature inside the CycleSync APK is crafted for clinical clarity, daily comfort, and total data ownership.',
      items: [
        {
          id: 'cloud-sync',
          icon: 'cloud_sync',
          badge: 'Cloud & Local',
          tone: 'tertiary',
          title: 'Google Cloud Sync & 2-Way Backup',
          description:
            'Optionally sign in with Google in Settings to sync period history, symptoms, and preferences to Firestore in real time and restore smoothly on a new phone.',
          highlights: ['Optional Google Sign-In', 'Real-time 2-way Firestore sync', '1-tap new-device restore'],
        },
        {
          id: 'smart-reminders',
          icon: 'notifications_active',
          badge: 'Reboot-Proof',
          tone: 'amber',
          title: 'Smart Cycle Reminders & Custom Alerts',
          description:
            '5 built-in cycle & hydration alerts plus unlimited custom reminders powered by AlarmManager and a BOOT_COMPLETED receiver so alarms survive device restarts.',
          highlights: ['Period, Ovulation & Fertile alerts', 'Daily Hydration & Symptom prompts', 'Auto-reschedules on reboot'],
        },
        {
          id: 'day-details',
          icon: 'calendar_month',
          badge: 'Bottom Sheet UI',
          tone: 'primary',
          title: 'Interactive Day Details Popup',
          description:
            'Tap any date on the calendar to open a sleek Bottom Sheet displaying cycle phase, pregnancy probability rating, and instant log/edit/delete actions.',
          highlights: ['Real-time cycle phase status', 'Pregnancy chance indicator', 'Quick flow & symptom editor'],
        },
        {
          id: 'local-privacy',
          icon: 'verified_user',
          badge: 'Zero Ad Trackers',
          tone: 'tertiary',
          title: '100% Local-First Privacy',
          description:
            'All cycle logs and personal notes live inside your Android device’s Room/SQLite database. Zero ad SDKs, zero data brokers, and full offline operation.',
          highlights: ['Room / SQLite local DB', 'Zero ads or telemetry', 'No mandatory account'],
        },
        {
          id: 'pcod-screener',
          icon: 'clinical_notes',
          badge: 'Self-Screening',
          tone: 'violet',
          title: 'PCOD / PCOS Risk Assessment',
          description:
            'Structured clinical questionnaire checking cycle regularity, acne, hirsutism, and metabolic trends with Low/Moderate/High risk scoring and lifestyle tips.',
          highlights: ['Animated risk score gauge', 'Instant risk stratification', 'Actionable health guidance'],
        },
        {
          id: 'symptom-logger',
          icon: 'favorite',
          badge: '12+ Metrics',
          tone: 'primary',
          title: 'Symptom, Mood & Water Logger',
          description:
            'Track cramps, headache, acne, bloating, fatigue, cravings, sleep, anxiety, mood emojis, and daily hydration with 1–5 severity sliders.',
          highlights: ['12+ tracked symptoms', '1–5 severity intensity', 'Cycle phase pattern insights'],
        },
        {
          id: 'pdf-export',
          icon: 'picture_as_pdf',
          badge: 'Doctor-Ready',
          tone: 'violet',
          title: 'Clinical PDF Health Reports',
          description:
            'Generate clean, printable PDF medical summaries showing cycle averages, flow history, symptom trends, and PCOD screening scores for gynecologist visits.',
          highlights: ['Native Android PDF export', 'Structured clinical table', 'Share or print offline'],
        },
        {
          id: 'biometric-lock',
          icon: 'fingerprint',
          badge: 'App Protection',
          tone: 'amber',
          title: 'PIN & Biometric Fingerprint Lock',
          description:
            'Protect your intimate health journal with a 4-digit encrypted PIN, security question recovery, and native Android BiometricPrompt fingerprint unlock.',
          highlights: ['4-digit PIN lock', 'Fingerprint unlock', 'EN / हिन्दी / मराठी UI'],
        },
      ],
    },
    calculator: {
      badge: 'Interactive Android Preview',
      title: 'Quick Cycle Predictor Teaser',
      subtitle:
        'Test CycleSync’s prediction math right here, then download the Android APK for automated history-based tracking and smart alerts.',
      lastPeriodLabel: '1. Start Date of Last Period',
      cycleLengthLabel: '2. Average Cycle Length',
      daysUnit: 'Days',
      shortLabel: '21 Days (Short)',
      avgLabel: '28 Days (Avg)',
      longLabel: '35 Days (Long)',
      calcButton: 'Calculate Next Cycle',
      resultHeader: 'Estimated Cycle Window',
      daysAwaySuffix: 'Days Away',
      nextPeriodLabel: 'Next Period Date',
      ovulationLabel: 'Peak Ovulation',
      fertileLabel: 'Fertile Window Range',
      phaseLabel: 'Estimated Phase Today',
      teaserPrompt: 'Want history-aware predictions, 12+ symptom logs & reboot-proof reminders?',
      teaserCta: 'Download Android APK for Full Tracking',
    },
    pdfPreview: {
      badge: 'Clinical Health Export',
      title: 'Doctor-Ready PDF Reports',
      subtitle: 'Preview the clean clinical summary generated natively inside the CycleSync Android app.',
      docBadge: 'OFFICIAL CLINICAL EXPORT',
      docTitle: 'CYCLESYNC — HEALTH SUMMARY',
      formatPill: 'PDF Format',
      patientId: 'Patient ID',
      avgCycle: 'Avg Cycle Length',
      exportDate: 'Export Date',
      pcodScore: 'PCOD Screening',
      lowRiskVal: 'Low Risk',
      remarksTitle: 'Gynecologist Clinical Remarks',
      remarksBody: 'Patient maintains a regular 28-day cycle. Cycle history and symptom logs stored locally on device.',
      engineNote: 'Built-in offline PDF generator included in CycleSync Android APK',
      downloadBtn: 'Download Sample PDF Preview',
    },
    privacy: {
      eyebrow: 'Uncompromising Security',
      titleStart: 'ENGINEERED FOR',
      titleHighlight: 'PRIVACY.',
      subtitle:
        'Your reproductive health belongs strictly to you. CycleSync keeps every log on your device by default — with zero ads, zero tracking SDKs, and optional cloud backup only when you ask for it.',
      pillars: [
        {
          icon: 'database',
          title: 'Local Room / SQLite DB',
          desc: 'All period dates, symptoms, PCOD results, and notes stay stored locally on your Android phone.',
        },
        {
          icon: 'cloud_off',
          title: 'Offline-First Default',
          desc: 'No account required and zero mandatory servers. Cloud Sync activates only if you sign in.',
        },
        {
          icon: 'lock',
          title: 'PIN & Biometric Lock',
          desc: 'Native Android BiometricPrompt fingerprint authentication and encrypted 4-digit PIN lock.',
        },
      ],
      compBadge: 'Commercial Apps vs. CycleSync',
      compTitle: 'Why CycleSync is Different',
      compSubtitle: 'See how CycleSync protects intimate reproductive data compared to ad-driven trackers.',
      swipeHint: 'Swipe table horizontally',
      colFeature: 'Feature / Privacy Standard',
      colCommercial: 'Commercial Trackers',
      colCycleSync: 'CycleSync Android',
      rows: [
        { feature: 'Default Data Storage', commercial: 'Mandatory Remote Cloud', cyclesync: '100% Local Room/SQLite (Optional Sync)' },
        { feature: 'Ads & Data Brokers', commercial: 'Targeted Ads & Profiling', cyclesync: 'Zero Ads & Zero Data Selling' },
        { feature: 'Account Requirement', commercial: 'Forced Sign-Up Gate', cyclesync: 'Works Instantly Without Account' },
        { feature: 'Pricing & Paywalls', commercial: 'Monthly Subscriptions', cyclesync: '100% Free & Open Source' },
        { feature: 'App Security Lock', commercial: 'Paid / Missing', cyclesync: 'Free PIN & Fingerprint Lock' },
      ],
    },
    download: {
      badge: 'GET THE OFFICIAL ANDROID APK',
      title: 'Download & Install CycleSync',
      subtitle:
        'Download the signed v1.0.0 production APK directly from GitHub Releases or scan the QR code with your Android phone.',
      officialTag: 'OFFICIAL SIGNED RELEASE',
      versionTag: 'v1.0.0 Production',
      releaseTitle: 'CycleSync Android APK (Universal Release)',
      releaseSummary:
        'Optimized for Android 14 (API 34) and compatible back to Android 7.0 (API 24). ProGuard/R8 shrunk & cryptographically signed.',
      specsTitle: 'Release Package Details',
      downloadBtn: 'Download Signed APK (~8.4 MB)',
      supportPrompt: 'Love CycleSync? Support the open-source project!',
      starGithub: 'Star on GitHub',
      qrTitle: 'Scan to Download on Phone',
      qrSubtitle: 'Point your Android camera at this QR code to download app-release.apk directly.',
      androidSupport: 'Supports Android 7.0+ (Optimized for Android 14)',
      installTitle: 'How to Install APK in 3 Simple Steps',
      installSteps: [
        { step: '01', title: 'Download APK', desc: 'Tap "Download Signed APK" or scan the QR code on your Android phone.' },
        { step: '02', title: 'Allow Source', desc: 'When prompted by Android, tap Settings → Allow from this source (browser/files).' },
        { step: '03', title: 'Install & Track', desc: 'Tap Install, open CycleSync, and track 100% offline with zero login required.' },
      ],
      specCards: [
        { label: 'App Build Version', value: 'v1.0.0 Stable' },
        { label: 'APK Package Size', value: '~8.4 MB', accent: 'emerald' },
        { label: 'Android Target SDK', value: 'Android 14 (API 34)', accent: 'emerald' },
        { label: 'Storage & Sync', value: 'SQLite + Optional Cloud', accent: 'sky' },
      ],
    },
    devLog: {
      pill: 'DEV LOG',
      craftedBy: 'Crafted with care by Tanvi Yadav',
      title: 'Behind the Build',
      subtitle: 'Tracking every milestone of CycleSync Android’s privacy-first engineering journey.',
      creatorName: 'Tanvi Yadav',
      creatorRole: 'Full-Stack Developer & Solo Creator',
      creatorQuote:
        '"Built with 100% commitment to women’s health dignity — local-first SQLite by default, zero ads, and transparent optional backup."',
      viewRepo: 'View Android Source on GitHub',
      readMore: 'Technical Details',
      readLess: 'Show Less',
      downloadApkLink: 'Get Signed APK (~8.4 MB)',
      roadmapBadge: 'Android Roadmap',
      roadmapTitle: "Planned Features & What's Next",
      roadmapSubtitle: 'Upcoming enhancements planned for future CycleSync Android releases.',
      suggestTitle: 'Have a feature idea for the Android app?',
      suggestSubtitle: 'Share suggestions directly with Tanvi Yadav on GitHub.',
      suggestCta: 'Suggest Feature',
    },
    creatorNote: {
      badge: 'Message from Creator',
      heading: 'A Personal Note from Tanvi Yadav',
      greeting: 'Dear CycleSync Community,',
      paragraphs: [
        'I — Tanvi Yadav (Full-Stack Developer & Creator) — built CycleSync with an uncompromising commitment to women’s health, dignity, and personal privacy. Menstrual cycles, symptom logs, and PCOD screenings are deeply intimate, and no user should have to surrender private health data to ad networks.',
        'That is why CycleSync is engineered local-first with Room/SQLite database storage right on your Android device — zero advertising SDKs, zero mandatory accounts, and zero data selling, with strictly optional encrypted Cloud Sync if you ever switch phones.',
        'Whether you are forecasting upcoming cycles, evaluating PCOD risk indicators, or exporting a clean PDF summary for your gynecologist, CycleSync puts complete ownership back in your hands.',
      ],
      pillars: [
        { icon: 'verified_user', title: 'Local-First', sub: 'Room SQLite Storage' },
        { icon: 'block', title: 'Zero Ads', sub: 'No Data Brokers' },
        { icon: 'clinical_notes', title: 'Clinical Clarity', sub: 'Doctor PDF Reports' },
        { icon: 'fingerprint', title: 'Biometric Lock', sub: 'PIN & Fingerprint' },
      ],
      roleLine: 'Full-Stack Developer & Solo Project Creator',
      skillsLine: 'Android Architecture • Room SQLite • Material 3 Expressive • Security',
      repoBtn: 'GitHub Repository',
    },
    faq: {
      eyebrow: 'Got Questions?',
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'Is my menstrual and symptom data private by default?',
          a: 'Yes, 100%. CycleSync uses a local-first architecture: all period logs, symptoms, PCOD results, and notes are saved in your phone’s local Room/SQLite database. Google Cloud Sync is completely optional.',
        },
        {
          q: 'Do I need an internet connection or account to use CycleSync?',
          a: 'No account or internet connection is required. CycleSync works completely offline anywhere. Google Sign-In is only needed if you choose to enable multi-device cloud backup.',
        },
        {
          q: 'How does optional Google Cloud Sync work?',
          a: 'Inside the Android app Settings, you can optionally sign in with Google to back up your cycle history to Firebase Firestore and restore everything if you change phones.',
        },
        {
          q: 'Will reminders still work after my phone restarts?',
          a: 'Yes! CycleSync includes a persistent BOOT_COMPLETED receiver that automatically reschedules your 5 built-in and custom reminders whenever your Android device reboots.',
        },
        {
          q: 'Is it safe to install the APK directly from GitHub Releases?',
          a: 'Yes. The APK is compiled, shrunk with R8/ProGuard, and cryptographically signed directly from the open-source ITSTANVI28/PeriodTracker repository.',
        },
        {
          q: 'Can I export reports for my gynecologist?',
          a: 'Yes. CycleSync generates clean, printable PDF medical summaries directly on your phone with your average cycle length, flow history, symptom patterns, and PCOD screening scores.',
        },
      ],
    },
    issues: {
      badge: 'GitHub Issue & Feedback Hub',
      title: 'Report an Issue or Request a Feature',
      subtitle: 'Found a bug in the Android APK or want a new capability? Draft a formatted issue directly for ITSTANVI28/PeriodTracker.',
      categoryLabel: 'Select Issue Type / Category:',
      titleLabel: 'Issue Title',
      titlePlaceholder: 'e.g., Reminder timing adjustment or Dark theme enhancement',
      descLabel: 'Issue Description & Details',
      descPlaceholder: 'Describe what happened on your Android device or suggest a new feature...',
      stepsLabel: 'Device / Android Version / Steps (Optional)',
      stepsPlaceholder: 'e.g., Android 14 • 1. Open Calendar 2. Tap date...',
      contactLabel: 'Your Name or Handle (Optional)',
      contactPlaceholder: 'e.g., Priya Sharma',
      submitBtn: 'Prepare Issue on GitHub',
      successTitle: 'Issue Draft Ready for GitHub!',
      successBody: 'Your issue details have been pre-filled for ITSTANVI28/PeriodTracker. Click below if the new tab did not open automatically.',
      openGithubBtn: 'Open Issue Form on GitHub',
      viewIssuesBtn: 'Browse All Issues',
      anotherBtn: 'Submit Another',
    },
    footer: {
      credit: 'Designed & Engineered by Tanvi Yadav (Full-Stack Developer)',
      sourceCode: 'Source Code',
      directApk: 'Download APK',
      privacy: 'Privacy',
      copyright: 'CycleSync Android App by Tanvi Yadav. Local-First Privacy & Zero Ads.',
    },
    quickMenu: {
      buttonLabel: 'Quick Menu',
      headerTitle: 'Quick Navigation',
      downloadTitle: 'Download APK v1.0',
      downloadSub: 'Signed Android (~8.4 MB)',
      screensTitle: 'Preview App Screens',
      screensSub: 'Interactive Android UI',
      privacyTitle: 'Privacy Guarantee',
      privacySub: 'Local SQLite & Optional Sync',
      guideTitle: 'Interactive Guide',
      guideSub: '4-Step Feature Tour',
      issueTitle: 'Report Issue',
      issueSub: 'GitHub Feedback Hub',
    },
  },
  hi: {
    nav: {
      brand: 'CycleSync',
      brandSub: 'Android ऐप',
      screens: 'ऐप स्क्रीन',
      features: 'विशेषताएं',
      calculator: 'कैलकुलेटर',
      privacy: 'गोपनीयता',
      download: 'APK डाउनलोड',
      devLog: 'देव लॉग',
      faq: 'प्रश्न',
      guideBtn: 'गाइड',
      downloadCta: 'APK v1.0 पाएं',
      themeLabel: 'थीम',
      languageLabel: 'भाषा',
    },
    hero: {
      releasePill: 'v1.0.0 ऑफिशियल रिलीज़ • Material 3 Expressive',
      pillCloud: 'वैकल्पिक क्लाउड सिंक',
      pillAlarms: 'रीबूट-प्रूफ अलार्म',
      pillAndroid: 'Android 14 तैयार',
      pillAdFree: '100% विज्ञापन मुक्त',
      pillPrivate: 'लोकल-फर्स्ट SQLite',
      policyChip: 'प्रायवेसी नीति',
      titleLine1: 'अपने चक्र को समझें',
      titleHighlight: 'पूरी गोपनीयता के साथ।',
      subtitle:
        'पीरियड्स ट्रैक करें, 360° साइकिल रिंग देखें, PCOD जोखिम जांचें, हार्मोन व दर्द-निवारण गाइड पाएं और डॉक्टर के लिए PDF रिपोर्ट बनाएं — सब कुछ खूबसूरत Material 3 Android ऐप में।',
      primaryCta: 'Android APK डाउनलोड करें (8.4 MB)',
      secondaryCta: 'ऐप स्क्रीन देखें',
      githubCta: 'GitHub',
      offlineBadge: '100% ऑफलाइन काम करता है',
      offlineTooltipTitle: 'इंटरनेट की आवश्यकता नहीं',
      offlineTooltipBody:
        'CycleSync आपका सारा डेटा फोन के लोकल SQLite/Room डेटाबेस में सुरक्षित रखता है। गूगल क्लाउड सिंक पूरी तरह वैकल्पिक है।',
      subline: 'Android 7.0 – 14 (API 34) • हल्का ~8.4 MB • साइन किया हुआ APK • मुफ्त व ओपन-सोर्स',
      trustCloud: 'वैकल्पिक Firebase सिंक',
      trustAlarms: '5 स्मार्ट इन-बिल्ट अलार्म',
      trustNoAccount: 'अकाउंट जरूरी नहीं',
    },
    screensSection: {
      badge: 'इंटरैक्टिव Android ऐप प्रीव्यू',
      title: 'सादगी और स्पष्टता के लिए डिज़ाइन',
      subtitle: 'APK डाउनलोड करने से पहले CycleSync Android ऐप की असली Material 3 Expressive स्क्रीन्स यहां देखें।',
      tabs: {
        home: {
          label: '360° साइकिल रिंग',
          tagline: 'इंटरैक्टिव रिंग, हार्मोन वेव और दैनिक हाइड्रेशन ट्रैकर',
          badge: 'होम डैशबोर्ड',
          highlights: [
            'सभी 4 चरणों वाली इंटरैक्टिव 360° साइकिल रिंग',
            'एस्ट्रोजन, प्रोजेस्टेरोन व LH वेव चार्ट',
            'प्रेडिक्शन कॉन्फिडेंस और हाइड्रेशन स्टेपर',
          ],
        },
        calendar: {
          label: 'कैलेंडर व डे शीट',
          tagline: 'तारीख पर टैप करते ही खुलने वाला डिटेल बॉटम शीट',
          badge: 'स्मार्ट कैलेंडर',
          highlights: [
            'दर्ज व अनुमानित पीरियड, फर्टाइल और ओव्यूलेशन मार्कर',
            'किसी भी दिन पर टैप करें और गर्भधारण संभावना जानें',
            'तुरंत फ्लो, नोट्स और 12+ लक्षण जोड़ें या बदलें',
          ],
        },
        pcod: {
          label: 'PCOD स्क्रीनिंग',
          tagline: 'एनिमेटेड रिस्क गेज (0–12) के साथ क्लिनिकल जांच',
          badge: 'स्वास्थ्य जांच',
          highlights: [
            'हार्मोनल व मेटाबोलिक संकेतों की वैज्ञानिक जांच',
            'कम, मध्यम व उच्च जोखिम का तुरंत वर्गीकरण',
            'आहार व डॉक्टर परामर्श के लिए उपयोगी सुझाव',
          ],
        },
        wellness: {
          label: 'वेलनेस व श्वास व्यायाम',
          tagline: 'फेज़ डाइट, योग कार्ड और 4-4-6 क्रैम्प-रिलीफ ब्रीदिंग',
          badge: 'वेलनेस हब',
          highlights: [
            'योग, हर्बल टी और PCOS रेसिपी गैलरी',
            '4-4-6 गाइडेड श्वास व्यायाम टाइमर',
            'चारों मासिक चरणों के लिए पोषण गाइड',
          ],
        },
        sync: {
          label: 'क्लाउड, अलार्म व लॉक',
          tagline: 'वैकल्पिक क्लाउड बैकअप, रीबूट-प्रूफ अलार्म और बायोमेट्रिक लॉक',
          badge: 'सुरक्षा व नियंत्रण',
          highlights: [
            'नया फोन बदलने पर 1-टैप गूगल क्लाउड रीस्टोर',
            'फोन रीस्टार्ट के बाद भी चलने वाले स्मार्ट अलार्म',
            '4-अंकीय PIN और फिंगरप्रिंट लॉक सुरक्षा',
          ],
        },
      },
      ctaText: 'CycleSync Android v1.0 में सभी फीचर्स पाएं →',
    },
    whatsNew: {
      badge: 'रिलीज़ v1.0.0 की नई विशेषताएं',
      title: 'आधुनिक Android के लिए निर्मित',
      subtitle: 'लोकल-फर्स्ट गोपनीयता के साथ वैकल्पिक गूगल क्लाउड सिंक, रीबूट-प्रूफ अलार्म और क्लिनिकल PDF रिपोर्ट।',
      bannerBadge: 'प्रोडक्शन रिलीज़ v1.0.0 लाइव',
      bannerTitle: 'संपूर्ण साइकिल स्वास्थ्य के लिए सब कुछ एक ऐप में',
      bannerBody:
        'CycleSync तेज़ ऑफलाइन Room/SQLite स्टोरेज को वैकल्पिक क्लाउड बैकअप, स्मार्ट रिमाइंडर और डॉक्टर PDF रिपोर्ट के साथ जोड़ता है — बिल्कुल मुफ्त।',
      bannerCta: 'साइन किया APK डाउनलोड करें (~8.4 MB)',
      bannerFaqCta: 'क्लाउड व अलार्म प्रश्न',
    },
    features: {
      badge: 'मुख्य Android क्षमताएं',
      title: 'हर चरण के लिए सटीक साथी',
      subtitle: 'CycleSync APK की हर सुविधा रोज़मर्रा की आसानी और मेडिकल स्पष्टता के लिए बनाई गई है।',
      items: [
        {
          id: 'cloud-sync',
          icon: 'cloud_sync',
          badge: 'क्लाउड व लोकल',
          tone: 'tertiary',
          title: 'गूगल क्लाउड सिंक और 2-वे बैकअप',
          description: 'सेटिंग्स में वैकल्पिक गूगल साइन-इन से अपने पीरियड लॉग व लक्षण Firestore पर बैकअप करें और नए फोन में तुरंत पाएं।',
          highlights: ['वैकल्पिक गूगल साइन-इन', 'रियल-टाइम 2-वे सिंक', '1-टैप डेटा रीस्टोर'],
        },
        {
          id: 'smart-reminders',
          icon: 'notifications_active',
          badge: 'रीबूट-प्रूफ',
          tone: 'amber',
          title: 'स्मार्ट रिमाइंडर व कस्टम अलर्ट',
          description: '5 इन-बिल्ट अलर्ट्स और अनलिमिटेड कस्टम रिमाइंडर्स जो फोन रीस्टार्ट होने के बाद भी अपने-आप शेड्यूल रहते हैं।',
          highlights: ['पीरियड, ओव्यूलेशन व फर्टाइल अलर्ट', 'हाइड्रेशन व लक्षण प्रॉम्प्ट', 'रीबूट के बाद ऑटो-रीशेड्यूल'],
        },
        {
          id: 'day-details',
          icon: 'calendar_month',
          badge: 'बॉटम शीट UI',
          tone: 'primary',
          title: 'इंटरैक्टिव डे डिटेल्स पॉप-अप',
          description: 'कैलेंडर की किसी भी तारीख पर टैप करके साइकिल फेज़, गर्भधारण संभावना और त्वरित एडिट विकल्प देखें।',
          highlights: ['रियल-टाइम साइकिल फेज़', 'गर्भधारण संभावना रेटिंग', 'त्वरित फ्लो व लक्षण लॉगिंग'],
        },
        {
          id: 'local-privacy',
          icon: 'verified_user',
          badge: 'विज्ञापन मुक्त',
          tone: 'tertiary',
          title: '100% लोकल-फर्स्ट गोपनीयता',
          description: 'आपका पूरा डेटा फोन के लोकल Room/SQLite स्टोरेज में रहता है। कोई विज्ञापन SDK या डेटा बिक्री नहीं।',
          highlights: ['Room / SQLite लोकल DB', 'शून्य विज्ञापन व ट्रैकिंग', 'लॉगिन की बाध्यता नहीं'],
        },
        {
          id: 'pcod-screener',
          icon: 'clinical_notes',
          badge: 'स्वास्थ्य जांच',
          tone: 'violet',
          title: 'PCOD / PCOS जोखिम मूल्यांकन',
          description: 'पीरियड्स की अनियमितता, मुंहासे और अन्य लक्षणों के आधार पर कम, मध्यम या अधिक जोखिम की जांच करें।',
          highlights: ['एनिमेटेड रिस्क गेज', 'तुरंत जोखिम स्तर', 'जीवनशैली व आहार सलाह'],
        },
        {
          id: 'symptom-logger',
          icon: 'favorite',
          badge: '12+ लक्षण',
          tone: 'primary',
          title: 'लक्षण, मूड व पानी ट्रैकर',
          description: 'ऐंठन, सिरदर्द, मुंहासे, थकान, मूड स्विंग्स और पानी के सेवन को 1–5 तीव्रता के साथ रिकॉर्ड करें।',
          highlights: ['12+ दैनिक लक्षण', '1–5 तीव्रता स्लाइडर', 'साइकिल पैटर्न विश्लेषण'],
        },
        {
          id: 'pdf-export',
          icon: 'picture_as_pdf',
          badge: 'डॉक्टर रिपोर्ट',
          tone: 'violet',
          title: 'क्लिनिकल PDF स्वास्थ्य रिपोर्ट',
          description: 'स्त्रीरोग विशेषज्ञ को दिखाने के लिए साइकिल इतिहास व लक्षणों की साफ-सुथरी प्रिंटेबल PDF तैयार करें।',
          highlights: ['ऑफलाइन PDF जनरेटर', 'साइकिल व फ्लो तालिका', 'प्रिंट या शेयर करें'],
        },
        {
          id: 'biometric-lock',
          icon: 'fingerprint',
          badge: 'ऐप लॉक',
          tone: 'amber',
          title: 'PIN व फिंगरप्रिंट सुरक्षा',
          description: '4-अंकीय एन्क्रिप्टेड PIN और Android फिंगरप्रिंट लॉक से अपनी निजी डायरी हमेशा सुरक्षित रखें।',
          highlights: ['4-अंकीय PIN लॉक', 'फिंगरप्रिंट अनलॉक', 'EN / हिन्दी / मराठी सपोर्ट'],
        },
      ],
    },
    calculator: {
      badge: 'लाइव ऐप डेमो',
      title: 'त्वरित साइकिल प्रेडिक्टर',
      subtitle: 'यहां तुरंत अनुमान जांचें, और सटीक इतिहास-आधारित ट्रैकिंग के लिए Android APK डाउनलोड करें।',
      lastPeriodLabel: '1. पिछले पीरियड की शुरुआती तारीख',
      cycleLengthLabel: '2. औसत साइकिल अवधि',
      daysUnit: 'दिन',
      shortLabel: '21 दिन (छोटा)',
      avgLabel: '28 दिन (औसत)',
      longLabel: '35 दिन (लंबा)',
      calcButton: 'अगली तारीख की गणना करें',
      resultHeader: 'अनुमानित साइकिल विंडो',
      daysAwaySuffix: 'दिन शेष',
      nextPeriodLabel: 'अगला पीरियड',
      ovulationLabel: 'मुख्य ओव्यूलेशन',
      fertileLabel: 'फर्टाइल विंडो अवधि',
      phaseLabel: 'आज का अनुमानित चरण',
      teaserPrompt: 'दैनिक लक्षण लॉगिंग और स्मार्ट अलार्म के लिए Android ऐप इंस्टॉल करें।',
      teaserCta: 'पूरा Android ऐप डाउनलोड करें',
    },
    pdfPreview: {
      badge: 'क्लिनिकल रिपोर्ट प्रीव्यू',
      title: 'डॉक्टर के लिए तैयार PDF रिपोर्ट',
      subtitle: 'CycleSync Android ऐप में बनने वाली मेडिकल समरी PDF का नमूना देखें।',
      docBadge: 'क्लिनिकल एक्सपोर्ट',
      docTitle: 'CYCLESYNC — स्वास्थ्य सारांश',
      formatPill: 'PDF फॉर्मेट',
      patientId: 'रोगी ID',
      avgCycle: 'औसत साइकिल',
      exportDate: 'तारीख',
      pcodScore: 'PCOD जांच',
      lowRiskVal: 'कम जोखिम',
      remarksTitle: 'डॉक्टर के लिए क्लिनिकल टिप्पणी',
      remarksBody: 'साइकिल नियमित 28 दिनों की है। सारा डेटा फोन पर पूरी तरह सुरक्षित है।',
      engineNote: 'CycleSync Android APK में अंतर्निहित ऑफलाइन PDF इंजन शामिल है',
      downloadBtn: 'सैंपल PDF डाउनलोड करें',
    },
    privacy: {
      eyebrow: 'अटूट सुरक्षा',
      titleStart: 'गोपनीयता के लिए',
      titleHighlight: 'निर्मित।',
      subtitle:
        'आपका स्वास्थ्य डेटा सिर्फ आपका है। CycleSync डिफ़ॉल्ट रूप से सारा डेटा आपके फोन पर ही रखता है — शून्य विज्ञापन, शून्य ट्रैकिंग।',
      pillars: [
        { icon: 'database', title: 'लोकल Room / SQLite DB', desc: 'सभी पीरियड तिथियां, लक्षण और नोट्स केवल आपके Android फोन में सुरक्षित रहते हैं।' },
        { icon: 'cloud_off', title: 'ऑफलाइन-फर्स्ट आर्किटेक्चर', desc: 'बिना लॉगिन के पूरा ऐप काम करता है। क्लाउड सिंक केवल आपकी अनुमति से चलता है।' },
        { icon: 'lock', title: 'PIN व बायोमेट्रिक लॉक', desc: 'फिंगरप्रिंट और 4-अंकीय PIN सुरक्षा हर समय आपके रिकॉर्ड लॉक रखती है।' },
      ],
      compBadge: 'अन्य ऐप्स बनाम CycleSync',
      compTitle: 'CycleSync क्यों अलग है',
      compSubtitle: 'देखें कि CycleSync विज्ञापन-आधारित ऐप्स से कैसे बेहतर सुरक्षा देता है।',
      swipeHint: 'तालिका दाएं-बाएं स्क्रॉल करें',
      colFeature: 'सुरक्षा मानक',
      colCommercial: 'अन्य व्यावसायिक ऐप्स',
      colCycleSync: 'CycleSync Android',
      rows: [
        { feature: 'डेटा स्टोरेज', commercial: 'क्लाउड सर्वर अनिवार्य', cyclesync: '100% लोकल SQLite (वैकल्पिक सिंक)' },
        { feature: 'विज्ञापन व डेटा बिक्री', commercial: 'लक्षित विज्ञापन व ट्रैकिंग', cyclesync: 'शून्य विज्ञापन व डेटा सुरक्षा' },
        { feature: 'अकाउंट की बाध्यता', commercial: 'अनिवार्य साइन-अप', cyclesync: 'बिना अकाउंट तुरंत उपयोग' },
        { feature: 'शुल्क व सब्सक्रिप्शन', commercial: 'मासिक सब्सक्रिप्शन', cyclesync: '100% मुफ्त व ओपन-सोर्स' },
        { feature: 'ऐप लॉक सुरक्षा', commercial: 'पेड या अनुपस्थित', cyclesync: 'मुफ्त PIN व फिंगरप्रिंट लॉक' },
      ],
    },
    download: {
      badge: 'आधिकारिक Android APK प्राप्त करें',
      title: 'CycleSync डाउनलोड व इंस्टॉल करें',
      subtitle: 'GitHub Releases से सीधे साइन किया हुआ v1.0.0 APK डाउनलोड करें या QR कोड स्कैन करें।',
      officialTag: 'आधिकारिक साइन किया APK',
      versionTag: 'v1.0.0 प्रोडक्शन',
      releaseTitle: 'CycleSync Android APK (यूनिवर्सल रिलीज़)',
      releaseSummary: 'Android 14 (API 34) के लिए ऑप्टिमाइज्ड और Android 7.0+ (API 24) पर समर्थित। हल्का ~8.4 MB बिल्ड।',
      specsTitle: 'पैकेज विवरण',
      downloadBtn: 'साइन किया APK डाउनलोड करें (~8.4 MB)',
      supportPrompt: 'ऐप पसंद आया? GitHub पर स्टार देकर सहयोग करें!',
      starGithub: 'GitHub पर स्टार दें',
      qrTitle: 'फोन से स्कैन करके डाउनलोड करें',
      qrSubtitle: 'सीधे app-release.apk डाउनलोड करने के लिए अपने मोबाइल कैमरे से QR कोड स्कैन करें।',
      androidSupport: 'Android 7.0+ समर्थित (Android 14 के लिए अनुकूलित)',
      installTitle: '3 आसान चरणों में APK इंस्टॉल करें',
      installSteps: [
        { step: '01', title: 'APK डाउनलोड करें', desc: 'ऊपर डाउनलोड बटन पर टैप करें या मोबाइल से QR कोड स्कैन करें।' },
        { step: '02', title: 'इंस्टॉल अनुमति दें', desc: 'Android प्रॉम्प्ट आने पर "Allow from this source" चालू करें।' },
        { step: '03', title: 'इंस्टॉल व उपयोग', desc: 'Install दबाएं और बिना किसी लॉगिन के तुरंत ट्रैकिंग शुरू करें।' },
      ],
      specCards: [
        { label: 'ऐप वर्ज़न', value: 'v1.0.0 स्टेबल' },
        { label: 'पैकेज आकार', value: '~8.4 MB', accent: 'emerald' },
        { label: 'Android टारगेट', value: 'Android 14 (API 34)', accent: 'emerald' },
        { label: 'स्टोरेज व सिंक', value: 'SQLite + वैकल्पिक क्लाउड', accent: 'sky' },
      ],
    },
    devLog: {
      pill: 'DEV LOG',
      craftedBy: 'तन्वी यादव द्वारा निर्मित',
      title: 'निर्माण यात्रा (Dev Log)',
      subtitle: 'CycleSync Android के हर महत्वपूर्ण अपडेट और तकनीकी विकास का विवरण।',
      creatorName: 'तन्वी यादव',
      creatorRole: 'फुल-स्टैक डेवलपर एवं एकमात्र निर्माता',
      creatorQuote: '"महिलाओं के स्वास्थ्य और गोपनीयता के पूर्ण सम्मान के साथ निर्मित — लोकल-फर्स्ट डेटा, शून्य विज्ञापन और पारदर्शी सुरक्षा।"',
      viewRepo: 'GitHub पर सोर्स कोड देखें',
      readMore: 'तकनीकी विवरण',
      readLess: 'कम दिखाएं',
      downloadApkLink: 'APK डाउनलोड करें (~8.4 MB)',
      roadmapBadge: 'भविष्य की योजना',
      roadmapTitle: 'आगामी फीचर्स (Roadmap)',
      roadmapSubtitle: 'आने वाले Android अपडेट्स में जोड़े जाने वाले नए फीचर्स।',
      suggestTitle: 'Android ऐप के लिए कोई सुझाव है?',
      suggestSubtitle: 'सीधे GitHub पर तन्वी यादव को नया आइडिया भेजें।',
      suggestCta: 'फीचर सुझाएं',
    },
    creatorNote: {
      badge: 'निर्माता का संदेश',
      heading: 'तन्वी यादव की ओर से विशेष संदेश',
      greeting: 'प्रिय CycleSync समुदाय,',
      paragraphs: [
        'मैंने — तन्वी यादव (Full-Stack Developer & Creator) — महिलाओं के स्वास्थ्य, सम्मान और 100% गोपनीयता के संरक्षण हेतु CycleSync का निर्माण किया है। पीरियड्स व PCOD से जुड़ा डेटा अत्यंत व्यक्तिगत होता है।',
        'इसीलिए CycleSync डिफ़ॉल्ट रूप से आपके Android फोन के Room/SQLite स्टोरेज में पूरी तरह ऑफलाइन चलता है — शून्य विज्ञापन, शून्य डेटा बिक्री और केवल आपकी इच्छा पर वैकल्पिक क्लाउड बैकअप।',
        'चाहे आप अगले चक्र का अनुमान लगाएं, PCOD जांच करें या डॉक्टर के लिए PDF बनाएं — आपका स्वास्थ्य डेटा हमेशा आपके नियंत्रण में रहता है।',
      ],
      pillars: [
        { icon: 'verified_user', title: 'लोकल-फर्स्ट', sub: 'Room SQLite स्टोरेज' },
        { icon: 'block', title: 'शून्य विज्ञापन', sub: 'कोई डेटा बिक्री नहीं' },
        { icon: 'clinical_notes', title: 'क्लिनिकल रिपोर्ट', sub: 'डॉक्टर PDF एक्सपोर्ट' },
        { icon: 'fingerprint', title: 'बायोमेट्रिक लॉक', sub: 'PIN व फिंगरप्रिंट' },
      ],
      roleLine: 'फुल-स्टैक डेवलपर एवं प्रोजेक्ट निर्माता',
      skillsLine: 'Android आर्किटेक्चर • Room SQLite • Material 3 • सुरक्षा',
      repoBtn: 'GitHub रिपॉजिटरी',
    },
    faq: {
      eyebrow: 'सवाल-जवाब',
      title: 'अक्सर पूछे जाने वाले प्रश्न',
      items: [
        {
          q: 'क्या मेरा स्वास्थ्य डेटा पूरी तरह गोपनीय रहता है?',
          a: 'जी हां, 100%। आपके सभी पीरियड लॉग, लक्षण और नोट्स फोन के लोकल Room/SQLite डेटाबेस में सुरक्षित रहते हैं। क्लाउड सिंक पूरी तरह वैकल्पिक है।',
        },
        {
          q: 'क्या इस ऐप के लिए इंटरनेट या अकाउंट ज़रूरी है?',
          a: 'नहीं। CycleSync पूरी तरह ऑफलाइन काम करता है। गूगल साइन-इन केवल तब ज़रूरी है जब आप खुद क्लाउड बैकअप चालू करना चाहें।',
        },
        {
          q: 'वैकल्पिक गूगल क्लाउड सिंक कैसे काम करता है?',
          a: 'ऐप की सेटिंग्स में गूगल से साइन-इन करके आप अपना डेटा Firebase Firestore पर बैकअप कर सकते हैं और नए फोन में तुरंत रीस्टोर कर सकते हैं।',
        },
        {
          q: 'क्या फोन रीस्टार्ट होने पर रिमाइंडर अलार्म काम करेंगे?',
          a: 'हां! ऐप का BOOT_COMPLETED रिसीवर फोन चालू होते ही सभी स्मार्ट और कस्टम अलार्म को फिर से शेड्यूल कर देता है।',
        },
        {
          q: 'क्या GitHub Releases से APK इंस्टॉल करना सुरक्षित है?',
          a: 'बिल्कुल। यह APK आधिकारिक ओपन-सोर्स रिपॉजिटरी से सीधे R8/ProGuard और क्रिप्टोग्राफिक सिग्नेचर के साथ बिल्ड किया गया है।',
        },
        {
          q: 'क्या मैं अपने डॉक्टर के लिए PDF रिपोर्ट निकाल सकती हूं?',
          a: 'हां, CycleSync आपके फोन पर ही डॉक्टर-रेडी क्लिनिकल PDF समरी तैयार कर देता है जिसे आप प्रिंट या शेयर कर सकती हैं।',
        },
      ],
    },
    issues: {
      badge: 'GitHub इश्यू व फीडबैक हब',
      title: 'समस्या रिपोर्ट करें या फीचर सुझाएं',
      subtitle: 'Android APK में कोई बग मिला या नया सुझाव है? सीधे ITSTANVI28/PeriodTracker पर रिपोर्ट भेजें।',
      categoryLabel: 'श्रेणी चुनें:',
      titleLabel: 'शीर्षक',
      titlePlaceholder: 'उदा., रिमाइंडर समय या डार्क थीम सुधार',
      descLabel: 'विवरण',
      descPlaceholder: 'अपने Android डिवाइस पर हुई समस्या या सुझाव लिखें...',
      stepsLabel: 'डिवाइस / चरण (वैकल्पिक)',
      stepsPlaceholder: 'उदा., Android 14 • 1. कैलेंडर खोलें...',
      contactLabel: 'आपका नाम या ईमेल (वैकल्पिक)',
      contactPlaceholder: 'उदा., प्रिया शर्मा',
      submitBtn: 'GitHub पर इश्यू तैयार करें',
      successTitle: 'GitHub इश्यू ड्राफ्ट तैयार है!',
      successBody: 'आपकी रिपोर्ट ITSTANVI28/PeriodTracker के लिए तैयार कर दी गई है।',
      openGithubBtn: 'GitHub पर खोलें',
      viewIssuesBtn: 'सभी इश्यू देखें',
      anotherBtn: 'नया सबमिट करें',
    },
    footer: {
      credit: 'तन्वी यादव (फुल-स्टैक डेवलपर) द्वारा डिज़ाइन व विकसित',
      sourceCode: 'सोर्स कोड',
      directApk: 'APK डाउनलोड',
      privacy: 'गोपनीयता',
      copyright: 'CycleSync Android ऐप — तन्वी यादव द्वारा निर्मित। लोकल-फर्स्ट सुरक्षा व विज्ञापन मुक्त।',
    },
    quickMenu: {
      buttonLabel: 'त्वरित मेनू',
      headerTitle: 'त्वरित नेविगेशन',
      downloadTitle: 'APK v1.0 डाउनलोड',
      downloadSub: 'साइन किया Android (~8.4 MB)',
      screensTitle: 'ऐप स्क्रीन देखें',
      screensSub: 'इंटरैक्टिव प्रीव्यू',
      privacyTitle: 'गोपनीयता नीति',
      privacySub: 'लोकल SQLite व वैकल्पिक सिंक',
      guideTitle: 'इंटरैक्टिव गाइड',
      guideSub: '4-चरणीय टूर',
      issueTitle: 'इश्यू रिपोर्ट',
      issueSub: 'GitHub फीडबैक',
    },
  },
  mr: {
    nav: {
      brand: 'CycleSync',
      brandSub: 'Android अ‍ॅप',
      screens: 'अ‍ॅप स्क्रीन्स',
      features: 'वैशिष्ट्ये',
      calculator: 'कॅल्क्युलेटर',
      privacy: 'गोपनीयता',
      download: 'APK डाउनलोड',
      devLog: 'डेव्ह लॉग',
      faq: 'प्रश्न',
      guideBtn: 'गाईड',
      downloadCta: 'APK v1.0 घ्या',
      themeLabel: 'थीम',
      languageLabel: 'भाषा',
    },
    hero: {
      releasePill: 'v1.0.0 ऑफिशियल रिलीझ • Material 3 Expressive',
      pillCloud: 'पर्यायी क्लाऊड सिंक',
      pillAlarms: 'रीबूट-प्रूफ अलार्म',
      pillAndroid: 'Android 14 सज्ज',
      pillAdFree: '१००% जाहिरात मुक्त',
      pillPrivate: 'लोकल-फर्स्ट SQLite',
      policyChip: 'प्रायव्हसी धोरण',
      titleLine1: 'तुमच्या सायकलवर नियंत्रण',
      titleHighlight: 'संपूर्ण गोपनीयतेसह.',
      subtitle:
        'मासिक पाळी ट्रॅक करा, ३६०° सायकल रिंग पहा, PCOD धोक्याची तपासणी करा, हार्मोन व वेदनाशामक सल्ला मिळवा आणि डॉक्टरांसाठी PDF रिपोर्ट तयार करा — सुंदर Material 3 Android अ‍ॅपमध्ये.',
      primaryCta: 'Android APK डाउनलोड करा (8.4 MB)',
      secondaryCta: 'अ‍ॅप स्क्रीन्स पहा',
      githubCta: 'GitHub',
      offlineBadge: '१००% ऑफलाइन चालते',
      offlineTooltipTitle: 'इंटरनेटची गरज नाही',
      offlineTooltipBody:
        'CycleSync तुमचा सर्व डेटा फोनच्या लोकल SQLite/Room डेटाबेसमध्ये सुरक्षित ठेवते. गुगल क्लाऊड सिंक पूर्णपणे ऐच्छिक आहे.',
      subline: 'Android 7.0 – 14 (API 34) • हलके ~8.4 MB • साइन केलेला APK • मोफत व ओपन-सोर्स',
      trustCloud: 'पर्यायी Firebase सिंक',
      trustAlarms: '५ स्मार्ट अंगभूत अलार्म',
      trustNoAccount: 'अकाउंट आवश्यक नाही',
    },
    screensSection: {
      badge: 'इंटरॲक्टिव्ह Android अ‍ॅप प्रीव्ह्यू',
      title: 'स्वच्छ डिझाइन आणि सहज अनुभव',
      subtitle: 'APK डाउनलोड करण्यापूर्वी CycleSync Android अ‍ॅपच्या अस्सल Material 3 Expressive स्क्रीन्स येथे तपासून पहा.',
      tabs: {
        home: {
          label: '३६०° सायकल रिंग',
          tagline: 'इंटरॲक्टिव्ह रिंग, हार्मोन वेव्ह आणि दैनिक पाणी नोंद',
          badge: 'होम डॅशबोर्ड',
          highlights: [
            '४ टप्प्यांसह इंटरॲक्टिव्ह ३६०° सायकल रिंग',
            'इस्ट्रोजेन, प्रोजेस्टेरॉन व LH वेव्ह चार्ट',
            'अंदाज अचूकता बॅज आणि हायड्रेशन स्टेपर',
          ],
        },
        calendar: {
          label: 'कॅलेंडर व डे शीट',
          tagline: 'कोणत्याही तारखेवर टॅप करताच उघडणारा बॉटम शीट',
          badge: 'स्मार्ट कॅलेंडर',
          highlights: [
            'नोंदवलेली पाळी, अंदाज, फर्टाईल व ओव्ह्युलेशन चिन्हे',
            'तारखेवर टॅप करून गर्भधारणा शक्यता व टप्पा पहा',
            'त्वरित फ्लो, नोंदी व १२+ लक्षणे बदला',
          ],
        },
        pcod: {
          label: 'PCOD तपासणी',
          tagline: 'अ‍ॅनिमेटेड रिस्क गेज (०–१२) सह वैद्यकीय प्रश्नावली',
          badge: 'आरोग्य चाचणी',
          highlights: [
            'हार्मोनल व चयापचय लक्षणांवर आधारित तपासणी',
            'कमी, मध्यम किंवा जास्त धोक्याचा त्वरित निकाल',
            'आहार व तज्ञ सल्ल्यासाठी स्पष्ट मार्गदर्शन',
          ],
        },
        wellness: {
          label: 'आरोग्य व श्वसन व्यायाम',
          tagline: 'आहार, योगासने आणि ४-४-६ वेदनाशामक श्वसन टाइमर',
          badge: 'वेलनेस हब',
          highlights: [
            'योगासने, हर्बल चहा व PCOS पाककृती संग्रह',
            '४-४-६ मार्गदर्शित श्वसन व्यायाम टाइमर',
            'मासिक चक्राच्या ४ही टप्प्यांसाठी आहार सल्ला',
          ],
        },
        sync: {
          label: 'क्लाऊड, अलार्म व लॉक',
          tagline: 'पर्यायी क्लाऊड बॅकअप, रीबूट-प्रूफ अलार्म व फिंगरप्रिंट लॉक',
          badge: 'सुरक्षा व नियंत्रण',
          highlights: [
            'नवीन फोन घेतल्यास १-टॅप गुगल क्लाऊड रीस्टोअर',
            'फोन रीस्टार्ट झाल्यावरही सुरू राहणारे स्मार्ट अलार्म',
            '४-अंकी PIN आणि फिंगरप्रिंट लॉक सुरक्षा',
          ],
        },
      },
      ctaText: 'CycleSync Android v1.0 मध्ये ही सर्व वैशिष्ट्ये मिळवा →',
    },
    whatsNew: {
      badge: 'रिलीझ v1.0.0 मधील नवे बदल',
      title: 'आधुनिक Android साठी बनवलेले',
      subtitle: 'लोकल-फर्स्ट गोपनीयतेसह पर्यायी गुगल क्लाऊड बॅकअप, टिकणारे अलार्म आणि डॉक्टरांसाठी PDF रिपोर्ट.',
      bannerBadge: 'प्रोडक्शन रिलीझ v1.0.0 उपलब्ध',
      bannerTitle: 'संपूर्ण सायकल आरोग्यासाठी परिपूर्ण सोबती',
      bannerBody:
        'CycleSync जलद ऑफलाइन Room/SQLite स्टोरेजला पर्यायी क्लाऊड सिंक, रीबूट-प्रूफ अलर्ट्स आणि डॉक्टरांसाठी PDF रिपोर्टसह एकत्र आणते — पूर्णपणे मोफत.',
      bannerCta: 'साइन केलेला APK डाउनलोड करा (~8.4 MB)',
      bannerFaqCta: 'क्लाऊड व अलार्म प्रश्न',
    },
    features: {
      badge: 'मुख्य Android क्षमता',
      title: 'प्रत्येक टप्प्यासाठी विश्वासू साथ',
      subtitle: 'CycleSync APK मधील प्रत्येक सुविधा आरोग्य स्पष्टता आणि तुमच्या डेटाच्या सुरक्षिततेसाठी तयार केली आहे.',
      items: [
        {
          id: 'cloud-sync',
          icon: 'cloud_sync',
          badge: 'क्लाऊड व लोकल',
          tone: 'tertiary',
          title: 'गुगल क्लाऊड सिंक आणि २-वे बॅकअप',
          description: 'सेटिंग्जमध्ये ऐच्छिक गुगल साइन-इन करून तुमचा इतिहास Firestore वर सुरक्षित ठेवा आणि नवीन फोनवर त्वरित मिळवा.',
          highlights: ['ऐच्छिक गुगल साइन-इन', 'रिअल-टाइम २-वे सिंक', '१-टॅप रीस्टोअर'],
        },
        {
          id: 'smart-reminders',
          icon: 'notifications_active',
          badge: 'रीबूट-प्रूफ',
          tone: 'amber',
          title: 'स्मार्ट रिमाइंडर्स व कस्टम अलर्ट',
          description: '५ अंगभूत अलर्ट्स आणि अमर्याद कस्टम रिमाइंडर्स जे फोन रीस्टार्ट झाल्यावरही आपोआप पुन्हा सेट होतात.',
          highlights: ['पाळी, ओव्ह्युलेशन व फर्टाईल अलर्ट', 'पाणी व लक्षणे आठवण', 'रीबूटनंतर ऑटो-रीशेड्यूल'],
        },
        {
          id: 'day-details',
          icon: 'calendar_month',
          badge: 'बॉटम शीट UI',
          tone: 'primary',
          title: 'इंटरॲक्टिव्ह डे डिटेल्स पॉप-अप',
          description: 'कॅलेंडरच्या कोणत्याही तारखेवर टॅप करून सायकलचा टप्पा, गर्भधारणा शक्यता आणि त्वरित एडिट बटणे पहा.',
          highlights: ['रिअल-टाइम सायकल टप्पा', 'गर्भधारणा शक्यता निर्देशक', 'त्वरित फ्लो व लक्षणे नोंद'],
        },
        {
          id: 'local-privacy',
          icon: 'verified_user',
          badge: 'जाहिरात मुक्त',
          tone: 'tertiary',
          title: '१००% लोकल-फर्स्ट गोपनीयता',
          description: 'तुमचा सर्व आरोग्य डेटा तुमच्या फोनमधील Room/SQLite मध्येच राहतो. कोणतीही जाहिरात किंवा डेटा विक्री नाही.',
          highlights: ['Room / SQLite लोकल DB', 'शून्य जाहिराती व ट्रॅकिंग', 'अकाउंटची सक्ती नाही'],
        },
        {
          id: 'pcod-screener',
          icon: 'clinical_notes',
          badge: 'स्वयं-तपासणी',
          tone: 'violet',
          title: 'PCOD / PCOS जोखीम चाचणी',
          description: 'पाळीची अनियमितता, पिंपल्स व इतर लक्षणांवरून कमी, मध्यम किंवा जास्त धोक्याचे मूल्यांकन व मार्गदर्शन.',
          highlights: ['अ‍ॅनिमेटेड रिस्क गेज', 'त्वरित धोका पातळी', 'आहार व जीवनशैली सल्ला'],
        },
        {
          id: 'symptom-logger',
          icon: 'favorite',
          badge: '१२+ लक्षणे',
          tone: 'primary',
          title: 'लक्षणे, मूड व पाणी नोंदणी',
          description: 'पोटदुखी, डोकेदुखी, पिंपल्स, थकवा, मूड बदलणे आणि पाणी पिण्याचे प्रमाण १–५ तीव्रतेसह नोंदवा.',
          highlights: ['१२+ दैनिक लक्षणे', '१–५ तीव्रता स्लायडर', 'सायकल पॅटर्न विश्लेषण'],
        },
        {
          id: 'pdf-export',
          icon: 'picture_as_pdf',
          badge: 'डॉक्टर रिपोर्ट',
          tone: 'violet',
          title: 'क्लिनिकल PDF आरोग्य अहवाल',
          description: 'स्त्रीरोग तज्ञांना दाखवण्यासाठी पाळीचा इतिहास व लक्षणांची सुटसुटीत प्रिंटेबल PDF तयार करा.',
          highlights: ['ऑफलाइन PDF एक्सपोर्ट', 'सायकल व फ्लो तक्ता', 'प्रिंट किंवा शेअर करा'],
        },
        {
          id: 'biometric-lock',
          icon: 'fingerprint',
          badge: 'अ‍ॅप लॉक',
          tone: 'amber',
          title: 'PIN आणि फिंगरप्रिंट सुरक्षा',
          description: '४-अंकी एन्क्रिप्टेड PIN व Android फिंगरप्रिंट लॉकमुळे तुमची खाजगी माहिती नेहमी सुरक्षित राहते.',
          highlights: ['४-अंकी PIN लॉक', 'फिंगरप्रिंट अनलॉक', 'EN / हिन्दी / मराठी भाषा'],
        },
      ],
    },
    calculator: {
      badge: 'लाईव्ह अ‍ॅप डेमो',
      title: 'झटपट सायकल प्रेडिक्टर',
      subtitle: 'येथे सायकलचा अंदाज तपासून पहा आणि पूर्ण ऑफलाइन ट्रॅकिंगसाठी Android APK डाउनलोड करा.',
      lastPeriodLabel: '१. मागील पाळी सुरू झाल्याची तारीख',
      cycleLengthLabel: '२. सरासरी सायकल कालावधी',
      daysUnit: 'दिवस',
      shortLabel: '२१ दिवस (कमी)',
      avgLabel: '२८ दिवस (सरासरी)',
      longLabel: '३५ दिवस (जास्त)',
      calcButton: 'पुढील तारीख मोजा',
      resultHeader: 'अंदाजित सायकल कालावधी',
      daysAwaySuffix: 'दिवस बाकी',
      nextPeriodLabel: 'पुढील पाळीची तारीख',
      ovulationLabel: 'मुख्य ओव्ह्युलेशन',
      fertileLabel: 'फर्टाईल विंडो कालावधी',
      phaseLabel: 'आजचा अंदाजित टप्पा',
      teaserPrompt: 'दैनिक लक्षणे नोंदणी आणि स्मार्ट अलार्मसाठी Android अ‍ॅप इन्स्टॉल करा.',
      teaserCta: 'संपूर्ण Android अ‍ॅप डाउनलोड करा',
    },
    pdfPreview: {
      badge: 'क्लिनिकल रिपोर्ट प्रीव्ह्यू',
      title: 'डॉक्टरांसाठी रेडीमेड PDF अहवाल',
      subtitle: 'CycleSync Android अ‍ॅपमध्ये तयार होणाऱ्या वैद्यकीय सारांश PDF चा नमुना पहा.',
      docBadge: 'अधिकृत क्लिनिकल एक्सपोर्ट',
      docTitle: 'CYCLESYNC — आरोग्य सारांश',
      formatPill: 'PDF फॉरमॅट',
      patientId: 'रुग्ण ID',
      avgCycle: 'सरासरी सायकल',
      exportDate: 'तारीख',
      pcodScore: 'PCOD तपासणी',
      lowRiskVal: 'कमी जोखीम',
      remarksTitle: 'डॉक्टरांसाठी क्लिनिकल टीप',
      remarksBody: 'सायकल नियमित २८ दिवसांची आहे. सर्व आरोग्य डेटा फोनवर पूर्णपणे सुरक्षित आहे.',
      engineNote: 'CycleSync Android APK मध्ये अंगभूत ऑफलाइन PDF जनरेटर आहे',
      downloadBtn: 'नमुना PDF डाउनलोड करा',
    },
    privacy: {
      eyebrow: 'अढळ सुरक्षा',
      titleStart: 'गोपनीयतेसाठी',
      titleHighlight: 'घडवलेले.',
      subtitle:
        'तुमचा आरोग्य डेटा फक्त तुमचाच आहे. CycleSync डिफॉल्टपणे सर्व माहिती तुमच्या फोनवरच ठेवते — शून्य जाहिराती, शून्य ट्रॅकिंग.',
      pillars: [
        { icon: 'database', title: 'लोकल Room / SQLite DB', desc: 'सर्व तारखा, लक्षणे व नोंदी फक्त तुमच्या Android फोनमध्ये सुरक्षित राहतात.' },
        { icon: 'cloud_off', title: 'ऑफलाइन-फर्स्ट रचना', desc: 'लॉगिनशिवाय संपूर्ण अ‍ॅप वापरता येते. क्लाऊड सिंक फक्त तुमच्या इच्छेने सुरू होते.' },
        { icon: 'lock', title: 'PIN व बायोमेट्रिक लॉक', desc: 'फिंगरप्रिंट व ४-अंकी PIN लॉकमुळे इतरांना तुमचा डेटा दिसत नाही.' },
      ],
      compBadge: 'इतर अ‍ॅप्स विरुद्ध CycleSync',
      compTitle: 'CycleSync वेगळे का आहे',
      compSubtitle: 'जाहिरात-आधारित अ‍ॅप्सच्या तुलनेत CycleSync तुमची गोपनीयता कशी जपते ते पहा.',
      swipeHint: 'तक्ता आडवा स्क्रोल करा',
      colFeature: 'सुरक्षा निकष',
      colCommercial: 'इतर व्यावसायिक अ‍ॅप्स',
      colCycleSync: 'CycleSync Android',
      rows: [
        { feature: 'डेटा साठवणूक', commercial: 'क्लाऊड सर्व्हर सक्तीचे', cyclesync: '१००% लोकल SQLite (ऐच्छिक सिंक)' },
        { feature: 'जाहिराती व डेटा विक्री', commercial: 'जाहिराती व डेटा ट्रॅकिंग', cyclesync: 'शून्य जाहिराती व सुरक्षित डेटा' },
        { feature: 'अकाउंट आवश्यकता', commercial: 'साइन-अप बंधनकारक', cyclesync: 'अकाउंटशिवाय त्वरित वापर' },
        { feature: 'किंमत व सबस्क्रिप्शन', commercial: 'मासिक शुल्क', cyclesync: '१००% मोफत व ओपन-सोर्स' },
        { feature: 'अ‍ॅप लॉक सुरक्षा', commercial: 'सशुल्क किंवा अनुपलब्ध', cyclesync: 'मोफत PIN व फिंगरप्रिंट लॉक' },
      ],
    },
    download: {
      badge: 'अधिकृत Android APK डाउनलोड करा',
      title: 'CycleSync डाउनलोड व इन्स्टॉल करा',
      subtitle: 'GitHub Releases वरून साइन केलेला v1.0.0 APK थेट डाउनलोड करा किंवा QR कोड स्कॅन करा.',
      officialTag: 'अधिकृत साइन केलेला APK',
      versionTag: 'v1.0.0 प्रोडक्शन',
      releaseTitle: 'CycleSync Android APK (युनिव्हर्सल रिलीझ)',
      releaseSummary: 'Android 14 (API 34) साठी ऑप्टिमाइज्ड आणि Android 7.0+ (API 24) वर सुसंगत. हलके ~8.4 MB बिल्ड.',
      specsTitle: 'रिलीझ पॅकेज तपशील',
      downloadBtn: 'साइन केलेला APK डाउनलोड करा (~8.4 MB)',
      supportPrompt: 'अ‍ॅप आवडले? GitHub वर स्टार देऊन पाठिंबा द्या!',
      starGithub: 'GitHub वर स्टार द्या',
      qrTitle: 'फोनवरून स्कॅन करून डाउनलोड करा',
      qrSubtitle: 'थेट app-release.apk डाउनलोड करण्यासाठी मोबाइल कॅमेऱ्याने हा QR कोड स्कॅन करा.',
      androidSupport: 'Android 7.0+ सपोर्ट (Android 14 साठी खास अनुकूल)',
      installTitle: '३ सोप्या टप्प्यांत APK इन्स्टॉल करा',
      installSteps: [
        { step: '01', title: 'APK डाउनलोड करा', desc: 'डाउनलोड बटणावर टॅप करा किंवा फोनने QR कोड स्कॅन करा.' },
        { step: '02', title: 'परवानगी द्या', desc: 'Android विचारेल तेव्हा "Allow from this source" सुरू करा.' },
        { step: '03', title: 'इन्स्टॉल व वापर', desc: 'Install दाबा आणि कोणत्याही लॉगिनशिवाय ऑफलाइन वापर सुरू करा.' },
      ],
      specCards: [
        { label: 'अ‍ॅप आवृत्ती', value: 'v1.0.0 स्टेबल' },
        { label: 'APK आकार', value: '~8.4 MB', accent: 'emerald' },
        { label: 'Android आवृत्ती', value: 'Android 14 (API 34)', accent: 'emerald' },
        { label: 'स्टोरेज व सिंक', value: 'SQLite + ऐच्छिक क्लाऊड', accent: 'sky' },
      ],
    },
    devLog: {
      pill: 'DEV LOG',
      craftedBy: 'तन्वी यादव यांनी घडवलेले',
      title: 'निर्मिती प्रवास (Dev Log)',
      subtitle: 'CycleSync Android च्या प्रत्येक टप्प्याचा आणि तांत्रिक प्रगतीचा आढावा.',
      creatorName: 'तन्वी यादव',
      creatorRole: 'फुल-स्टॅक डेव्हलपर व एकमेव निर्माती',
      creatorQuote: '"महिलांचे आरोग्य आणि गोपनीयतेच्या सर्वोच्च रक्षणासाठी घडवलेले — लोकल-फर्स्ट डेटा, शून्य जाहिराती आणि पारदर्शक सुरक्षा."',
      viewRepo: 'GitHub वर Android कोड पहा',
      readMore: 'तांत्रिक माहिती',
      readLess: 'कमी पहा',
      downloadApkLink: 'APK डाउनलोड करा (~8.4 MB)',
      roadmapBadge: 'पुढील नियोजन',
      roadmapTitle: 'आगामी वैशिष्ट्ये (Roadmap)',
      roadmapSubtitle: 'पुढील Android अपडेट्समध्ये येणाऱ्या नवीन सुविधा.',
      suggestTitle: 'Android अ‍ॅपसाठी काही कल्पना सुचवायची आहे का?',
      suggestSubtitle: 'थेट GitHub वर तन्वी यादव यांना नवीन सूचना पाठवा.',
      suggestCta: 'वैशिष्ट्य सुचवा',
    },
    creatorNote: {
      badge: 'निर्मातीचा संदेश',
      heading: 'तन्वी यादव कडून खास संदेश',
      greeting: 'प्रिय CycleSync परिवार,',
      paragraphs: [
        'मी — तन्वी यादव (Full-Stack Developer & Creator) — महिलांचे आरोग्य, प्रतिष्ठा आणि १००% गोपनीयतेच्या रक्षणासाठी CycleSync तयार केले आहे. मासिक पाळी व PCOD चा डेटा अत्यंत खाजगी असतो आणि तो जाहिरात कंपन्यांना दिला जाऊ नये.',
        'म्हणूनच CycleSync डिफॉल्टपणे तुमच्या Android फोनवरील Room/SQLite मध्ये पूर्णपणे ऑफलाइन चालते — कोणतीही जाहिरात नाही, अकाउंटची सक्ती नाही, आणि तुमच्या इच्छेनुसार ऐच्छिक क्लाऊड बॅकअप उपलब्ध आहे.',
        'पुढील पाळीचा अंदाज असो, PCOD तपासणी असो किंवा डॉक्टरांसाठी PDF अहवाल असो — तुमच्या आरोग्याचा ताबा नेहमी तुमच्याच हातात राहतो.',
      ],
      pillars: [
        { icon: 'verified_user', title: 'लोकल-फर्स्ट', sub: 'Room SQLite स्टोरेज' },
        { icon: 'block', title: 'शून्य जाहिराती', sub: 'डेटा विक्री नाही' },
        { icon: 'clinical_notes', title: 'वैद्यकीय अहवाल', sub: 'डॉक्टर PDF एक्सपोर्ट' },
        { icon: 'fingerprint', title: 'बायोमेट्रिक लॉक', sub: 'PIN व फिंगरप्रिंट' },
      ],
      roleLine: 'फुल-स्टॅक डेव्हलपर व प्रोजेक्ट निर्माती',
      skillsLine: 'Android आर्किटेक्चर • Room SQLite • Material 3 • सुरक्षा',
      repoBtn: 'GitHub रिपॉझिटरी',
    },
    faq: {
      eyebrow: 'नेहमीचे प्रश्न',
      title: 'वारंवार विचारले जाणारे प्रश्न',
      items: [
        {
          q: 'माझा पाळी व लक्षणांचा डेटा सुरक्षित आणि खाजगी राहतो का?',
          a: 'होय, १००%! तुमच्या सर्व नोंदी फोनमधील Room/SQLite डेटाबेसमध्येच साठवल्या जातात. गुगल क्लाऊड सिंक पूर्णपणे ऐच्छिक आहे.',
        },
        {
          q: 'हे अ‍ॅप वापरण्यासाठी इंटरनेट किंवा लॉगिन आवश्यक आहे का?',
          a: 'नाही. CycleSync पूर्णपणे ऑफलाइन काम करते. फक्त तुम्हाला स्वतः क्लाऊड बॅकअप हवा असेल तरच गुगल साइन-इन लागते.',
        },
        {
          q: 'ऐच्छिक गुगल क्लाऊड सिंक कसे काम करते?',
          a: 'अ‍ॅपच्या सेटिंग्जमधून गुगल साइन-इन केल्यास तुमचा डेटा Firebase Firestore वर सुरक्षित राहतो आणि नवीन फोनमध्ये त्वरित रीस्टोअर करता येतो.',
        },
        {
          q: 'फोन बंद करून सुरू केल्यास अलार्म चालू राहतात का?',
          a: 'होय! CycleSync मधील BOOT_COMPLETED रिसीव्हर फोन सुरू होताच सर्व स्मार्ट आणि कस्टम अलार्म पुन्हा सेट करतो.',
        },
        {
          q: 'GitHub Releases मधून थेट APK इन्स्टॉल करणे सुरक्षित आहे का?',
          a: 'होय. हा APK अधिकृत ओपन-सोर्स कोडवरून R8/ProGuard आणि क्रिप्टोग्राफिक सिग्नेचरसह तयार केलेला आहे.',
        },
        {
          q: 'स्त्रीरोग तज्ञांना दाखवण्यासाठी PDF अहवाल काढता येतो का?',
          a: 'होय, CycleSync अ‍ॅप फोनवरच ऑफलाइन PDF मेडिकल रिपोर्ट तयार करून देते.',
        },
      ],
    },
    issues: {
      badge: 'GitHub इश्यू व अभिप्राय केंद्र',
      title: 'समस्या नोंदवा किंवा नवीन कल्पना सुचवा',
      subtitle: 'Android APK मध्ये काही अडचण आल्यास किंवा नवीन सुविधा सुचवायची असल्यास ITSTANVI28/PeriodTracker वर पाठवा.',
      categoryLabel: 'प्रकार निवडा:',
      titleLabel: 'शीर्षक',
      titlePlaceholder: 'उदा., अलार्म वेळेची सेटिंग किंवा डार्क थीम सुधारणा',
      descLabel: 'तपशील',
      descPlaceholder: 'तुमच्या Android फोनवर आलेली समस्या किंवा सूचना सविस्तर लिहा...',
      stepsLabel: 'डिव्हाइस / टप्पे (ऐच्छिक)',
      stepsPlaceholder: 'उदा., Android 14 • १. कॅलेंडर उघडा...',
      contactLabel: 'तुमचे नाव किंवा ईमेल (ऐच्छिक)',
      contactPlaceholder: 'उदा., प्रिया शर्मा',
      submitBtn: 'GitHub वर इश्यू तयार करा',
      successTitle: 'GitHub इश्यू मसुदा तयार आहे!',
      successBody: 'तुमचा अहवाल ITSTANVI28/PeriodTracker साठी तयार झाला आहे.',
      openGithubBtn: 'GitHub वर फॉर्म उघडा',
      viewIssuesBtn: 'सर्व इश्यू पहा',
      anotherBtn: 'आणखी एक पाठवा',
    },
    footer: {
      credit: 'तन्वी यादव (फुल-स्टॅक डेव्हलपर) यांनी डिझाइन व विकसित केलेले',
      sourceCode: 'सोर्स कोड',
      directApk: 'APK डाउनलोड',
      privacy: 'गोपनीयता',
      copyright: 'CycleSync Android अ‍ॅप — तन्वी यादव निर्मित. लोकल-फर्स्ट सुरक्षा व जाहिरात मुक्त.',
    },
    quickMenu: {
      buttonLabel: 'क्विक मेनू',
      headerTitle: 'झटपट पर्याय',
      downloadTitle: 'APK v1.0 डाउनलोड',
      downloadSub: 'साइन केलेला Android (~8.4 MB)',
      screensTitle: 'अ‍ॅप स्क्रीन्स पहा',
      screensSub: 'इंटरॲक्टिव्ह प्रीव्ह्यू',
      privacyTitle: 'गोपनीयता हमी',
      privacySub: 'लोकल SQLite व ऐच्छिक सिंक',
      guideTitle: 'अ‍ॅप मार्गदर्शक गाईड',
      guideSub: '४-टप्प्यांचा टूर',
      issueTitle: 'समस्या नोंदवा',
      issueSub: 'GitHub फीडबैक',
    },
  },
};

export const DEVLOG_RELEASES: DevLogItem[] = [
  {
    id: 'v1.0.0-sync',
    version: 'v1.0.0',
    date: '1 Sep 2026',
    badge: 'LATEST RELEASE',
    tone: 'emerald' as const,
    title: 'Google Cloud Sync, Smart Reminders & Signed Production APK',
    summary:
      'Added optional Firebase Firestore 2-way backup & restore, reboot-proof smart reminders via AlarmManager + BootReceiver, interactive Calendar Day Details Bottom Sheet, and signed Android 14 APK.',
    highlights: [
      'Optional Google One-Tap Sign-In & Firestore 2-way synchronization with offline Room fallback',
      'Persistent AlarmManager reminders with BOOT_COMPLETED BroadcastReceiver resilience',
      'Interactive Day Details BottomSheet showing real-time cycle phase & pregnancy chance',
      'Official R8/ProGuard signed release APK targeting Android 14 (API 34, ~8.4 MB)',
    ],
    showApkLink: true,
  },
  {
    id: 'v0.9.5-room',
    version: 'v0.9.5',
    date: '27 Jul 2026',
    badge: 'ARCHITECTURE',
    tone: 'sky' as const,
    title: 'Room Database, PDF Export & Biometric Lock Overhaul',
    summary:
      'Migrated storage to Jetpack Room ORM (PeriodDao & SymptomDao), added native Android Canvas PDF export, BiometricPrompt fingerprint lock, and EN/HI/MR strings.',
    highlights: [
      'Jetpack Room ORM entities for periods, symptoms, and screening history',
      'Native BiometricPrompt API fingerprint/face authentication + 4-digit PIN lock',
      'Offline Android Canvas PDF medical summary generator',
      'Localized UI resources in English, हिन्दी, and मराठी',
    ],
    showApkLink: false,
  },
  {
    id: 'v0.9.0-pcod',
    version: 'v0.9.0',
    date: '15 Jul 2026',
    badge: 'BETA',
    tone: 'amber' as const,
    title: 'PCOD / PCOS Clinical Self-Assessment Module',
    summary:
      'Integrated weighted clinical questionnaire evaluating cycle regularity, acne, hirsutism, and metabolic indicators with Low, Moderate, and High risk guidance.',
    highlights: [
      'Weighted clinical scoring model categorizing Low, Moderate, and High hormonal risk',
      'Personalized nutrition, exercise, and gynecologist consultation recommendations',
    ],
    showApkLink: false,
  },
  {
    id: 'v0.1.0-init',
    version: 'v0.1.0',
    date: '01 Jul 2026',
    badge: 'INITIAL',
    tone: 'purple' as const,
    title: 'Initial Android Repository Launch',
    summary:
      'Base Android SDK architecture with Material 3 expressive components, custom cycle calendar grid, and local SQLite persistence.',
    highlights: [
      'Configured Android Gradle project with Java 17 and Material 3 design system',
      'Built custom menstrual calendar grid and offline-first database foundation',
    ],
    showApkLink: false,
  },
];

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    title: 'Partner Sync via Offline QR',
    category: 'Privacy & Sharing',
    description: 'Share encrypted cycle summaries or fertile window highlights with a partner using offline QR scan or encrypted export.',
    status: 'In Progress' as const,
    target: 'Target: v1.1 Update',
    icon: 'qr_code_2',
  },
  {
    title: 'On-Device Cycle Pattern Insights',
    category: 'Smart Analytics',
    description: 'Local on-device anomaly detection for irregular cycle lengths, luteal phase variations, and recurring symptom triggers.',
    status: 'In Progress' as const,
    target: 'Target: v1.1 Update',
    icon: 'insights',
  },
  {
    title: 'Medication & Supplement Alarms',
    category: 'Daily Health',
    description: 'Customizable discreet reminders for iron supplements, prescribed medication, and hydration intervals.',
    status: 'Coming Soon' as const,
    target: 'Target: v1.2 Release',
    icon: 'medication',
  },
  {
    title: 'Custom Date-Range PDF Builder',
    category: 'Clinical Reports',
    description: 'Filter specific date ranges, flow intensity logs, and symptom charts tailored for gynecologist visits.',
    status: 'Coming Soon' as const,
    target: 'Target: v1.2 Release',
    icon: 'summarize',
  },
  {
    title: 'Home Screen Widgets & Wear OS',
    category: 'Quick Access',
    description: 'At-a-glance Android home screen countdown widget and Wear OS companion tile for instant phase viewing.',
    status: 'Planned' as const,
    target: 'Community Wishlist',
    icon: 'watch',
  },
  {
    title: 'Expanded Regional Languages',
    category: 'Accessibility',
    description: 'Add Tamil, Telugu, Gujarati, and Bengali alongside English, Hindi, and Marathi.',
    status: 'Planned' as const,
    target: 'Community Wishlist',
    icon: 'translate',
  },
];
