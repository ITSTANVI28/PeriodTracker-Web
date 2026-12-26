import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Download,
  Sparkles,
  CheckCircle2,
  Heart,
  ArrowRight,
} from 'lucide-react';
import { Lang } from '../types';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedLang: Lang;
  onLanguageChange: (lang: Lang) => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({
  isOpen,
  onClose,
  selectedLang,
  onLanguageChange,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    const savedPref = localStorage.getItem('cyclesync_guide_dont_show');
    if (savedPref === 'true') {
      setDontShowAgain(true);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight' && currentStep < 3) setCurrentStep((prev) => prev + 1);
      if (e.key === 'ArrowLeft' && currentStep > 0) setCurrentStep((prev) => prev - 1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentStep]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (dontShowAgain) {
      localStorage.setItem('cyclesync_guide_dont_show', 'true');
    } else {
      localStorage.removeItem('cyclesync_guide_dont_show');
    }
    onClose();
  };

  const handleNavigateToSection = (sectionId: string) => {
    handleClose();
    setTimeout(() => {
      const elem = document.getElementById(sectionId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const content = {
    en: {
      modalBadge: 'Welcome to CycleSync Android',
      stepIndicator: `Step ${currentStep + 1} of 4`,
      dontShowText: "Don't show automatically on page load",
      nextBtn: 'Next Step',
      prevBtn: 'Previous',
      finishBtn: 'Explore CycleSync',
      steps: [
        {
          badge: 'Local-First Privacy',
          title: 'Private by Architecture',
          subtitle: 'Your reproductive health data stays on your Android device.',
          description:
            'CycleSync stores period history, symptoms, and notes inside your phone’s local Room/SQLite database. Optional Google Cloud backup activates only if you sign in.',
          highlights: [
            'Local Room / SQLite database on Android',
            'Zero advertisements & zero tracking SDKs',
            '4-digit PIN & Fingerprint Biometric lock',
          ],
          actionText: 'Compare Privacy Standards',
          targetSection: 'privacy',
          icon: ShieldCheck,
          accentColor: 'from-[#2D6A68] to-teal-700',
        },
        {
          badge: 'Material 3 Android Screens',
          title: 'Preview the Mobile App',
          subtitle: 'Inspect 5 interactive Android app screens right here.',
          description:
            'Explore the 360° Cycle Ring, Hormone Wave chart, interactive Calendar Bottom Sheet, Wellness Photo guide, and 4-4-6 cramp-relief breathing orb.',
          highlights: [
            'Interactive 5-screen Android preview bezel',
            'Live Cycle Predictor & Sample PDF teaser',
            'Full EN / हिन्दी / मराठी UI support',
          ],
          actionText: 'Open App Screens Preview',
          targetSection: 'screens',
          icon: Smartphone,
          accentColor: 'from-[#B83B68] to-[#D8608B]',
        },
        {
          badge: 'Clinical Clarity & Smart Alerts',
          title: 'PCOD Screener & Alarms',
          subtitle: 'Evidence-backed screening + reboot-proof cycle reminders.',
          description:
            'Evaluate PCOD risk indicators, log 12+ daily symptoms, export doctor-ready PDF health reports, and rely on persistent reminders that survive phone reboots.',
          highlights: [
            'PCOD / PCOS clinical risk assessment',
            '5 built-in smart alarms + custom alerts',
            'Doctor-ready printable PDF summary',
          ],
          actionText: 'Explore All Features',
          targetSection: 'features',
          icon: Stethoscope,
          accentColor: 'from-purple-600 to-indigo-600',
        },
        {
          badge: 'Signed Release v1.0.0',
          title: 'Download Android APK',
          subtitle: 'Install CycleSync directly on Android 7.0 – 14 (~8.4 MB).',
          description:
            'Download the signed app-release.apk directly or scan the QR code with your phone camera, then follow the 3-step install guide.',
          highlights: [
            'Lightweight ~8.4 MB signed production APK',
            'QR code scan for instant phone download',
            'Created by Tanvi Yadav (Full-Stack Developer)',
          ],
          actionText: 'Go to Download Hub',
          targetSection: 'download',
          icon: Download,
          accentColor: 'from-[#B83B68] to-[#8F1F4C]',
        },
      ],
    },
    hi: {
      modalBadge: 'CycleSync Android में स्वागत है',
      stepIndicator: `चरण ${currentStep + 1} / 4`,
      dontShowText: 'पेज लोड होने पर दोबारा न दिखाएं',
      nextBtn: 'अगला चरण',
      prevBtn: 'पिछला',
      finishBtn: 'CycleSync देखें',
      steps: [
        {
          badge: 'लोकल-फर्स्ट गोपनीयता',
          title: 'गोपनीयता-प्रथम डिज़ाइन',
          subtitle: 'आपका स्वास्थ्य डेटा आपके Android फोन पर सुरक्षित रहता है।',
          description:
            'CycleSync आपकी सभी जानकारियां फोन के लोकल Room/SQLite डेटाबेस में रखता है। गूगल क्लाउड बैकअप केवल आपकी अनुमति से चलता है।',
          highlights: [
            'Android पर लोकल Room / SQLite स्टोरेज',
            'शून्य विज्ञापन व कोई डेटा ट्रैकिंग नहीं',
            '4-अंकीय PIN व फिंगरप्रिंट लॉक',
          ],
          actionText: 'प्रायवेसी तुलना देखें',
          targetSection: 'privacy',
          icon: ShieldCheck,
          accentColor: 'from-[#2D6A68] to-teal-700',
        },
        {
          badge: 'Material 3 Android स्क्रीन्स',
          title: 'मोबाइल ऐप प्रीव्यू देखें',
          subtitle: 'इंस्टॉल करने से पहले 5 इंटरैक्टिव Android स्क्रीन्स देखें।',
          description:
            '360° साइकिल रिंग, हार्मोन वेव चार्ट, कैलेंडर बॉटम शीट, वेलनेस गाइड और 4-4-6 श्वास व्यायाम प्रीव्यू करें।',
          highlights: [
            '5 इंटरैक्टिव Android स्क्रीन प्रीव्यू',
            'लाइव साइकिल प्रेडिक्टर व सैंपल PDF',
            'EN / हिन्दी / मराठी सपोर्ट',
          ],
          actionText: 'ऐप स्क्रीन प्रीव्यू देखें',
          targetSection: 'screens',
          icon: Smartphone,
          accentColor: 'from-[#B83B68] to-[#D8608B]',
        },
        {
          badge: 'क्लिनिकल जांच व स्मार्ट अलार्म',
          title: 'PCOD जांच व रिमाइंडर',
          subtitle: 'PCOD जोखिम मूल्यांकन और रीबूट-प्रूफ साइकिल अलार्म।',
          description:
            'PCOD जोखिम जांचें, 12+ दैनिक लक्षण दर्ज करें, डॉक्टर-रेडी PDF रिपोर्ट निकालें और फोन रीस्टार्ट के बाद भी चलने वाले अलार्म पाएं।',
          highlights: [
            'PCOD / PCOS क्लिनिकल जोखिम जांच',
            '5 स्मार्ट अलार्म व कस्टम रिमाइंडर्स',
            'डॉक्टर के लिए प्रिंटेबल PDF रिपोर्ट',
          ],
          actionText: 'सभी विशेषताएं देखें',
          targetSection: 'features',
          icon: Stethoscope,
          accentColor: 'from-purple-600 to-indigo-600',
        },
        {
          badge: 'साइन किया रिलीज़ v1.0.0',
          title: 'Android APK डाउनलोड करें',
          subtitle: 'Android 7.0 – 14 के लिए हल्का ~8.4 MB APK इंस्टॉल करें।',
          description:
            'सीधे app-release.apk डाउनलोड करें या अपने मोबाइल कैमरे से QR कोड स्कैन करके 3 आसान चरणों में इंस्टॉल करें।',
          highlights: [
            'हल्का ~8.4 MB साइन किया APK',
            'त्वरित मोबाइल डाउनलोड हेतु QR कोड',
            'निर्माता: तन्वी यादव (फुल-स्टैक डेवलपर)',
          ],
          actionText: 'डाउनलोड सेक्शन पर जाएं',
          targetSection: 'download',
          icon: Download,
          accentColor: 'from-[#B83B68] to-[#8F1F4C]',
        },
      ],
    },
    mr: {
      modalBadge: 'CycleSync Android मध्ये स्वागत आहे',
      stepIndicator: `टप्पा ${currentStep + 1} / ४`,
      dontShowText: 'पेज रीफ्रेश झाल्यावर पुन्हा दाखवू नका',
      nextBtn: 'पुढील टप्पा',
      prevBtn: 'मागील',
      finishBtn: 'CycleSync पहा',
      steps: [
        {
          badge: 'लोकल-फर्स्ट गोपनीयता',
          title: 'गोपनीयतेसाठी बनवलेले अ‍ॅप',
          subtitle: 'तुमचा आरोग्य डेटा फक्त तुमच्या Android फोनमध्ये सुरक्षित राहतो.',
          description:
            'CycleSync सर्व नोंदी फोनमधील लोकल Room/SQLite डेटाबेसमध्ये ठेवते. गुगल क्लाऊड बॅकअप केवळ तुम्ही साइन-इन केल्यास वापरला जातो.',
          highlights: [
            'Android वर लोकल Room / SQLite स्टोरेज',
            'शून्य जाहिराती आणि कोणतेही ट्रॅकिंग नाही',
            '४-अंकी PIN आणि फिंगरप्रिंट लॉक',
          ],
          actionText: 'प्रायव्हसी तुलना पहा',
          targetSection: 'privacy',
          icon: ShieldCheck,
          accentColor: 'from-[#2D6A68] to-teal-700',
        },
        {
          badge: 'Material 3 Android स्क्रीन्स',
          title: 'मोबाइल अ‍ॅप प्रीव्ह्यू पहा',
          subtitle: 'इन्स्टॉल करण्यापूर्वी ५ इंटरॲक्टिव्ह अ‍ॅप स्क्रीन्स येथे पहा.',
          description:
            '३६०° सायकल रिंग, हार्मोन वेव्ह चार्ट, कॅलेंडर बॉटम शीट, वेलनेस मार्गदर्शक आणि ४-४-६ श्वसन व्यायाम प्रीव्ह्यू तपासा.',
          highlights: [
            '५ इंटरॲक्टिव्ह Android स्क्रीन प्रीव्ह्यू',
            'लाईव्ह सायकल प्रेडिक्टर व नमुना PDF',
            'EN / हिन्दी / मराठी भाषा सहाय्य',
          ],
          actionText: 'अ‍ॅप स्क्रीन्स पहा',
          targetSection: 'screens',
          icon: Smartphone,
          accentColor: 'from-[#B83B68] to-[#D8608B]',
        },
        {
          badge: 'वैद्यकीय तपासणी व अलार्म',
          title: 'PCOD तपासणी व रिमाइंडर्स',
          subtitle: 'PCOD जोखीम चाचणी आणि रीबूट-प्रूफ स्मार्ट अलार्म.',
          description:
            'PCOD धोका तपासा, १२+ लक्षणे नोंदवा, डॉक्टरांसाठी PDF अहवाल तयार करा आणि फोन रीस्टार्ट झाल्यावरही सुरू राहणारे अलार्म मिळवा.',
          highlights: [
            'PCOD / PCOS जोखीम मूल्यांकन',
            '५ अंगभूत स्मार्ट अलार्म व कस्टम अलर्ट्स',
            'डॉक्टरांसाठी प्रिंटेबल PDF अहवाल',
          ],
          actionText: 'सर्व वैशिष्ट्ये पहा',
          targetSection: 'features',
          icon: Stethoscope,
          accentColor: 'from-purple-600 to-indigo-600',
        },
        {
          badge: 'साइन केलेला रिलीझ v1.0.0',
          title: 'Android APK डाउनलोड करा',
          subtitle: 'Android 7.0 – 14 साठी हलका ~8.4 MB APK इन्स्टॉल करा.',
          description:
            'थेट app-release.apk डाउनलोड करा किंवा मोबाइल कॅमेऱ्याने QR कोड स्कॅन करून ३ सोप्या टप्प्यांत इन्स्टॉल करा.',
          highlights: [
            'हलका ~8.4 MB साइन केलेला APK',
            'झटपट फोन डाउनलोडसाठी QR कोड',
            'निर्माती: तन्वी यादव (फुल-स्टॅक डेव्हलपर)',
          ],
          actionText: 'डाउनलोड विभागावर जा',
          targetSection: 'download',
          icon: Download,
          accentColor: 'from-[#B83B68] to-[#8F1F4C]',
        },
      ],
    },
  }[selectedLang];

  const activeStepData = content.steps[currentStep];
  const StepIcon = activeStepData.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[var(--m3-surface-low)] text-[var(--m3-on-surface)] rounded-3xl shadow-2xl border border-[var(--m3-outline)] overflow-hidden flex flex-col max-h-[92vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
      >
        <div className="h-1.5 w-full bg-[var(--m3-surface-container)]">
          <div
            className="h-full bg-gradient-to-r from-[#B83B68] to-[#2D6A68] transition-all duration-300"
            style={{ width: `${((currentStep + 1) / 4) * 100}%` }}
          />
        </div>

        <div className="px-5 sm:px-8 pt-5 pb-3 flex items-center justify-between border-b border-[var(--m3-outline)]">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{content.modalBadge}</span>
            </span>

            <div className="hidden sm:flex items-center gap-1 bg-[var(--m3-surface-container)] p-1 rounded-full text-xs font-bold">
              {([
                { id: 'mr', label: 'मराठी' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'en', label: 'EN' },
              ] as const).map((item) => (
                <button
                  key={item.id}
                  onClick={() => onLanguageChange(item.id)}
                  className={`px-2.5 py-0.5 rounded-full transition-colors ${
                    selectedLang === item.id
                      ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                      : 'text-[var(--m3-on-surface-muted)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-xl text-[var(--m3-on-surface-muted)] hover:bg-[var(--m3-surface-container)]"
            aria-label="Close Guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 sm:px-8 py-6 overflow-y-auto space-y-5">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-[var(--m3-surface-container)] text-xs font-extrabold uppercase tracking-wider">
              {content.stepIndicator}
            </span>
            <span className="text-xs font-bold text-[var(--m3-primary)]">{activeStepData.badge}</span>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] space-y-4">
            <div className="flex items-start gap-4">
              <div
                className={`p-3.5 rounded-2xl bg-gradient-to-br ${activeStepData.accentColor} text-white shadow-md shrink-0`}
              >
                <StepIcon className="w-7 h-7" />
              </div>
              <div>
                <h3 id="guide-title" className="text-xl sm:text-2xl font-extrabold font-display">
                  {activeStepData.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[var(--m3-primary)] mt-0.5">
                  {activeStepData.subtitle}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[var(--m3-on-surface-muted)] leading-relaxed">
              {activeStepData.description}
            </p>

            <div className="pt-3 border-t border-[var(--m3-outline)] space-y-2">
              {activeStepData.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[var(--m3-primary)] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-1">
              <button
                onClick={() => handleNavigateToSection(activeStepData.targetSection)}
                className="text-xs font-bold text-[var(--m3-primary)] hover:underline flex items-center gap-1"
              >
                <span>{activeStepData.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            {[0, 1, 2, 3].map((idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStep(idx)}
                aria-label={`Go to step ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentStep === idx
                    ? 'w-8 bg-[var(--m3-primary)]'
                    : 'w-2.5 bg-[var(--m3-surface-container)]'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="px-5 sm:px-8 py-4 bg-[var(--m3-surface-container)] border-t border-[var(--m3-outline)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-xs text-[var(--m3-on-surface-muted)] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="w-4 h-4 accent-[#B83B68] rounded"
            />
            <span>{content.dontShowText}</span>
          </label>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep((prev) => prev - 1)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] flex items-center gap-1 m3-pressable"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{content.prevBtn}</span>
              </button>
            )}

            {currentStep < 3 ? (
              <button
                onClick={() => setCurrentStep((prev) => prev + 1)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[var(--m3-primary)] text-[var(--m3-on-primary)] flex items-center gap-1 m3-pressable"
              >
                <span>{content.nextBtn}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleClose}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[var(--m3-primary)] text-[var(--m3-on-primary)] flex items-center gap-1.5 m3-pressable"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{content.finishBtn}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
