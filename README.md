<div align="center">

# 🌸 CycleSync — Official Android App Website (`PeriodTracker-Web`)

**Official Branding, Interactive Screen Showcase & Signed APK Download Portal for the CycleSync Android App.**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.1.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Android APK](https://img.shields.io/badge/Android_APK-v1.0.0-B83B68?style=for-the-badge&logo=android&logoColor=white)](https://github.com/ITSTANVI28/PeriodTracker/releases/download/v1.0.0/app-release.apk)

</div>

---

## 📖 Overview

**PeriodTracker-Web** is the official product website for **CycleSync** (`ITSTANVI28/PeriodTracker`), an Android menstrual cycle, PCOD screening, and reproductive health companion built by **Tanvi Yadav**.

This web repository is focused on **mobile app branding, interactive feature previews, privacy transparency, and direct APK distribution** — featuring Material 3 Expressive + Liquid Glass styling in Light & Dark modes across **English (`EN`)**, **Hindi (`HI`)**, and **Marathi (`MR`)**.

---

## ✨ Website Highlights

- **Material 3 Expressive + Liquid Glass UI**: Light (`#FFF8F8` / `#B83B68`) and Dark (`#181214` / `#FFB1C5`) themes with frosted-glass cards and smooth Framer Motion transitions.
- **Interactive 5-Screen Android Showcase**: Preview the Android app's *360° Cycle Ring & Hormone Wave*, *Calendar & Day Details Bottom Sheet*, *PCOD Screener*, *Wellness & 4-4-6 Breathing Orb*, and *Cloud Sync / Smart Alarms / Biometric Lock*.
- **Direct APK Download & QR Hub**: Signed `v1.0.0` `app-release.apk` (~8.4 MB, Android 7.0 – 14 / API 34) with mobile QR scanner and 3-step Android sideload install guide.
- **Interactive App Teasers**: Live Cycle Predictor Calculator and downloadable Doctor-Ready Sample PDF preview (`jspdf`).
- **Full Multilingual Support**: Instant `EN / हिन्दी / मराठी` switching across every section and the interactive tour modal.
- **Dev Log, Roadmap & GitHub Feedback**: Transparent release history, upcoming Android roadmap, and Feedback Inbox + GitHub Issue submission.
- **Secure Admin Console (`#/admin`)**: Lazy-loaded Material 3 Admin Portal powered by Firebase Auth + Firestore Security Rules (`firestore.rules`) for managing APK releases, live EN/HI/MR website CMS, Android update manifest, download analytics, feedback triage, and audit logs.

---

## 📂 Project Structure

```plaintext
PeriodTracker-Web/
├── public/
│   ├── ic_launcher-playstore-removebg-preview.png
│   ├── manifest.json
│   └── sw.js
├── src/
│   ├── components/
│   │   ├── landing/
│   │   │   ├── Navbar.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AppScreensShowcase.tsx
│   │   │   ├── FeaturesAndWhatsNew.tsx
│   │   │   ├── TeaserDemosSection.tsx
│   │   │   ├── PrivacySection.tsx
│   │   │   ├── DownloadApkSection.tsx
│   │   │   ├── DevLogAndCreatorSection.tsx
│   │   │   ├── FaqAndSupportSection.tsx
│   │   │   └── Footer.tsx
│   │   └── GuideModal.tsx
│   ├── data/
│   │   └── landingContent.ts
│   ├── types.ts
│   ├── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
npm run lint      # TypeScript check
npm run build     # Production build
npm run preview   # Preview production bundle
```

---

## 👩‍💻 Creator

- 🌸 **Tanvi Yadav** — *Full-Stack Developer & Solo Creator* ([GitHub: ITSTANVI28/PeriodTracker](https://github.com/ITSTANVI28/PeriodTracker))
