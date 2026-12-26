import React, { useState } from 'react';
import {
  Bug,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileCode,
  Github,
  Loader2,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';
import { submitPublicFeedbackTicket } from '../../services/siteConfigService';
import { Lang, SiteOverrides, TicketCategory } from '../../types';

interface FaqAndSupportSectionProps {
  lang: Lang;
  showFaq?: boolean;
  showIssues?: boolean;
  overrides?: SiteOverrides;
}

export const FaqAndSupportSection: React.FC<FaqAndSupportSectionProps> = ({
  lang,
  showFaq = true,
  showIssues = true,
  overrides,
}) => {
  const faqCopy = LANDING_COPY[lang].faq;
  const issueCopy = LANDING_COPY[lang].issues;
  const faqItems = overrides?.faqs?.[lang]?.length ? overrides.faqs[lang]! : faqCopy.items;

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [issueType, setIssueType] = useState<TicketCategory>('bug');
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [issueSteps, setIssueSteps] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [issueError, setIssueError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [issueSubmitted, setIssueSubmitted] = useState(false);
  const [savedTicketId, setSavedTicketId] = useState<string | undefined>(undefined);
  const [savedToCloud, setSavedToCloud] = useState(false);
  const [lastSubmittedUrl, setLastSubmittedUrl] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleIssueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueTitle.trim()) {
      setIssueError('Please enter a brief issue or feature title.');
      return;
    }
    if (!issueDescription.trim()) {
      setIssueError('Please describe the issue or suggestion.');
      return;
    }
    setIssueError('');
    setSubmitting(true);

    const typeLabels: Record<string, string> = {
      bug: 'bug',
      feature: 'enhancement',
      health: 'health-tracker',
      ui: 'ui-ux',
      privacy: 'privacy',
    };
    const typePrefix: Record<string, string> = {
      bug: '[BUG]',
      feature: '[FEATURE]',
      health: '[HEALTH TRACKER]',
      ui: '[UI/UX]',
      privacy: '[PRIVACY/SECURITY]',
    };

    const fullTitle = `${typePrefix[issueType]} ${issueTitle.trim()}`;
    const body = `### Issue Summary
${issueDescription.trim()}

${issueSteps.trim() ? `### Device / Steps\n${issueSteps.trim()}\n` : ''}
### Environment
- **Application:** CycleSync Android App
- **Category:** ${issueType.toUpperCase()}
- **Reporter:** ${reporterContact.trim() || 'Community User'}
- **Submitted:** ${new Date().toISOString()}
`;

    const githubUrl = `${APP_URLS.githubNewIssue}?title=${encodeURIComponent(
      fullTitle
    )}&body=${encodeURIComponent(body)}&labels=${encodeURIComponent(typeLabels[issueType])}`;

    const res = await submitPublicFeedbackTicket({
      category: issueType,
      title: issueTitle,
      description: issueDescription,
      steps: issueSteps,
      contact: reporterContact,
      lang,
      githubIssueUrl: githubUrl,
    });

    setSavedToCloud(res.savedToCloud);
    setSavedTicketId(res.ticketId);
    setLastSubmittedUrl(githubUrl);
    setIssueSubmitted(true);
    setSubmitting(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 6000);
  };

  return (
    <>
      {showFaq && (
        <section id="faq" className="py-16 sm:py-24 bg-[var(--m3-surface-low)] border-t border-[var(--m3-outline)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--m3-primary)]">
                {faqCopy.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-[var(--m3-on-surface)]">
                {faqCopy.title}
              </h2>
            </div>

            <div className="space-y-3.5">
              {faqItems.map((item, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[var(--m3-outline)] bg-[var(--m3-surface)] overflow-hidden"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4"
                    >
                      <span className="font-bold text-sm sm:text-base text-[var(--m3-on-surface)]">{item.q}</span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                            : 'bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[var(--m3-outline)] text-xs sm:text-sm text-[var(--m3-on-surface-muted)] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {showIssues && (
        <section id="issues" className="py-16 sm:py-24 bg-[#181214] text-[#EDE0E2] border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8F1F4C]/50 text-[#FFB1C5] border border-[#FFB1C5]/30 text-xs font-extrabold uppercase tracking-widest">
                <Bug className="w-3.5 h-3.5" />
                {issueCopy.badge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">{issueCopy.title}</h2>
              <p className="text-xs sm:text-base text-white/75 max-w-2xl mx-auto">{issueCopy.subtitle}</p>
            </div>

            {issueSubmitted ? (
              <div className="rounded-3xl bg-[#251D20] border border-emerald-500/40 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-extrabold text-white font-display">
                  {savedToCloud ? 'Report Sent to CycleSync Admin Inbox!' : issueCopy.successTitle}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto">
                  {savedToCloud
                    ? `Saved cleanly under Ticket ID #${savedTicketId}. You can also forward a public issue to GitHub below.`
                    : issueCopy.successBody}
                </p>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left text-xs space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[#FFB1C5] font-bold">
                    <FileCode className="w-4 h-4" />
                    <span>[{issueType.toUpperCase()}] {issueTitle}</span>
                  </div>
                  <p className="text-white/80">{issueDescription}</p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href={lastSubmittedUrl || APP_URLS.githubIssues}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-[#B83B68] text-white text-xs font-bold flex items-center gap-2 m3-pressable"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{issueCopy.openGithubBtn}</span>
                  </a>
                  <a
                    href={APP_URLS.githubIssues}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-xl bg-white/10 text-white text-xs font-bold flex items-center gap-2 m3-pressable"
                  >
                    <Github className="w-4 h-4" />
                    <span>{issueCopy.viewIssuesBtn}</span>
                  </a>
                  <button
                    onClick={() => {
                      setIssueSubmitted(false);
                      setIssueTitle('');
                      setIssueDescription('');
                      setIssueSteps('');
                    }}
                    className="px-4 py-3 text-xs font-bold text-[#FFB1C5] hover:underline"
                  >
                    {issueCopy.anotherBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleIssueSubmit}
                className="rounded-3xl bg-[#251D20] border border-white/10 p-5 sm:p-8 space-y-5 shadow-2xl"
              >
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#FFB1C5] block mb-2">
                    {issueCopy.categoryLabel}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {[
                      { id: 'bug', label: '🐛 Bug' },
                      { id: 'feature', label: '💡 Feature' },
                      { id: 'health', label: '🩺 Health' },
                      { id: 'ui', label: '🎨 UI / UX' },
                      { id: 'privacy', label: '🔒 Privacy' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setIssueType(cat.id as TicketCategory)}
                        className={`p-3 rounded-2xl border text-xs font-bold transition-all m3-pressable ${
                          issueType === cat.id
                            ? 'bg-[#B83B68] border-[#FFB1C5]/50 text-white'
                            : 'bg-white/5 border-white/10 text-white/75 hover:bg-white/10'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#FFB1C5] block mb-1.5">
                    {issueCopy.titleLabel} *
                  </label>
                  <input
                    type="text"
                    value={issueTitle}
                    onChange={(e) => {
                      setIssueTitle(e.target.value);
                      if (issueError) setIssueError('');
                    }}
                    placeholder={issueCopy.titlePlaceholder}
                    className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/40 focus:border-[#FFB1C5] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#FFB1C5] block mb-1.5">
                    {issueCopy.descLabel} *
                  </label>
                  <textarea
                    rows={4}
                    value={issueDescription}
                    onChange={(e) => {
                      setIssueDescription(e.target.value);
                      if (issueError) setIssueError('');
                    }}
                    placeholder={issueCopy.descPlaceholder}
                    className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/40 focus:border-[#FFB1C5] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#FFB1C5] block mb-1.5">
                      {issueCopy.stepsLabel}
                    </label>
                    <input
                      type="text"
                      value={issueSteps}
                      onChange={(e) => setIssueSteps(e.target.value)}
                      placeholder={issueCopy.stepsPlaceholder}
                      className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/40 focus:border-[#FFB1C5] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#FFB1C5] block mb-1.5">
                      {issueCopy.contactLabel}
                    </label>
                    <input
                      type="text"
                      value={reporterContact}
                      onChange={(e) => setReporterContact(e.target.value)}
                      placeholder={issueCopy.contactPlaceholder}
                      className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/40 focus:border-[#FFB1C5] outline-none"
                    />
                  </div>
                </div>

                {issueError && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/40 text-xs text-red-200 flex items-center gap-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{issueError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-2xl bg-[#FFB1C5] text-[#65002E] font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg m3-pressable disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>{submitting ? 'Submitting...' : issueCopy.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl bg-[#251D20] text-white border border-[#FFB1C5]/40 p-4 shadow-2xl flex items-start gap-3 overflow-hidden">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="flex-1 text-xs">
            <div className="font-bold text-sm">{issueCopy.successTitle}</div>
            <p className="text-white/75 mt-0.5">
              {savedToCloud ? `Ticket #${savedTicketId} saved to Admin Inbox.` : issueCopy.successBody}
            </p>
          </div>
          <button onClick={() => setShowToast(false)} className="text-white/60 hover:text-white">
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
            <div className="h-full bg-[#FFB1C5] animate-progress-shrink" />
          </div>
        </div>
      )}
    </>
  );
};
