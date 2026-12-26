import React, { useMemo, useState } from 'react';
import { Download, ExternalLink, Search, Trash2 } from 'lucide-react';
import { APP_URLS } from '../../data/landingContent';
import { deleteFeedbackTicket, updateFeedbackTicket } from '../../services/adminService';
import { FeedbackTicket, TicketStatus } from '../../types';

interface FeedbackInboxTabProps {
  tickets: FeedbackTicket[];
  actorEmail: string;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

const STATUS_BADGE: Record<TicketStatus, string> = {
  new: 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300',
  in_review: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  planned: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300',
  resolved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
  archived: 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
};

export const FeedbackInboxTab: React.FC<FeedbackInboxTabProps> = ({
  tickets,
  actorEmail,
  onRefresh,
  onNotify,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TicketStatus>('all');
  const [selectedId, setSelectedId] = useState<string>(tickets[0]?.id || '');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.contact || '').toLowerCase().includes(q)
      );
    });
  }, [tickets, search, statusFilter]);

  const activeTicket = filtered.find((t) => t.id === selectedId) || filtered[0] || null;

  const handleStatusChange = async (ticket: FeedbackTicket, status: TicketStatus) => {
    try {
      await updateFeedbackTicket(
        ticket.id,
        {
          status,
          adminNotes: notesDraft[ticket.id] ?? ticket.adminNotes ?? '',
        },
        actorEmail
      );
      await onRefresh();
      onNotify(`Ticket marked as ${status.replace('_', ' ')}`);
    } catch (err: any) {
      onNotify(`Update failed: ${err?.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this ticket permanently?')) return;
    try {
      await deleteFeedbackTicket(id, actorEmail);
      await onRefresh();
      onNotify('Ticket deleted.');
    } catch (err: any) {
      onNotify(`Delete failed: ${err?.message}`);
    }
  };

  const exportCsv = () => {
    const header = ['ID', 'Category', 'Status', 'Lang', 'Title', 'Description', 'Contact', 'CreatedAt'];
    const esc = (v: string) => `"${String(v || '').replace(/"/g, '""')}"`;
    const rows = filtered.map((t) =>
      [t.id, t.category, t.status, t.lang, t.title, t.description, t.contact || '', t.createdAt]
        .map(esc)
        .join(',')
    );
    const blob = new Blob([[header.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cyclesync_tickets_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <div className="liquid-glass-card rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--m3-on-surface-muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tickets by title, details, or reporter..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-semibold outline-none focus:border-[var(--m3-primary)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
          {(['all', 'new', 'in_review', 'planned', 'resolved'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full capitalize transition-all ${
                statusFilter === st
                  ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                  : 'bg-[var(--m3-surface-container)] text-[var(--m3-on-surface-muted)]'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>

        <button
          onClick={exportCsv}
          className="px-4 py-2 rounded-xl bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)] text-xs font-extrabold flex items-center gap-1.5 m3-pressable"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Inbox Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 liquid-glass-card rounded-3xl p-4 space-y-2.5 max-h-[540px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-[var(--m3-on-surface-muted)]">
              No feedback tickets match the current filter.
            </div>
          ) : (
            filtered.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedId(t.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all space-y-1.5 ${
                  activeTicket?.id === t.id
                    ? 'bg-[var(--m3-primary-container)]/45 border-[var(--m3-primary)]'
                    : 'bg-[var(--m3-surface-low)] border-[var(--m3-outline)] hover:border-[var(--m3-primary)]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-[var(--m3-primary)]">
                    {t.category} • {t.lang.toUpperCase()}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${STATUS_BADGE[t.status]}`}>
                    {t.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="font-bold text-sm line-clamp-1">{t.title}</div>
                <div className="text-[11px] text-[var(--m3-on-surface-muted)] line-clamp-1">
                  {t.createdAt.slice(0, 10)} • {t.contact || 'Anonymous'}
                </div>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-7 liquid-glass-card rounded-3xl p-6">
          {activeTicket ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--m3-outline)]">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-[var(--m3-on-surface-muted)]">
                    Ticket #{activeTicket.id} • {new Date(activeTicket.createdAt).toLocaleString()}
                  </span>
                  <h3 className="text-xl font-extrabold font-display">{activeTicket.title}</h3>
                  <div className="text-xs font-semibold text-[var(--m3-primary)]">
                    Reporter: {activeTicket.contact || 'Anonymous Community User'}
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(activeTicket.id)}
                  className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10"
                  title="Delete ticket"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] whitespace-pre-wrap leading-relaxed">
                  {activeTicket.description}
                </div>

                {activeTicket.steps && (
                  <div className="p-3.5 rounded-2xl bg-[var(--m3-surface-container)] text-xs">
                    <span className="font-bold uppercase text-[10px] block opacity-70 mb-1">
                      Device / Steps
                    </span>
                    <span>{activeTicket.steps}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold block">Internal Admin Notes</label>
                <textarea
                  rows={2}
                  value={notesDraft[activeTicket.id] ?? activeTicket.adminNotes ?? ''}
                  onChange={(e) =>
                    setNotesDraft((prev) => ({ ...prev, [activeTicket.id]: e.target.value }))
                  }
                  placeholder="Add triage notes or planned release tag..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {(['new', 'in_review', 'planned', 'resolved', 'archived'] as TicketStatus[]).map(
                    (st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusChange(activeTicket, st)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border m3-pressable ${
                          activeTicket.status === st
                            ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)] border-transparent'
                            : 'bg-[var(--m3-surface-low)] border-[var(--m3-outline)]'
                        }`}
                      >
                        {st.replace('_', ' ')}
                      </button>
                    )
                  )}
                </div>

                <a
                  href={`${APP_URLS.githubNewIssue}?title=${encodeURIComponent(
                    `[${activeTicket.category.toUpperCase()}] ${activeTicket.title}`
                  )}&body=${encodeURIComponent(activeTicket.description)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#181214] text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Forward to GitHub</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center text-xs text-[var(--m3-on-surface-muted)]">
              Select a ticket to view details and manage status.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
