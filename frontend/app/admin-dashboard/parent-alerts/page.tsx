"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle, BellRing, CalendarDays, Check, CheckCircle2, ChevronDown, Clock,
  Copy, Loader2, MessageCircle, PhoneOff, Search, Send, UserX, Users, Wallet,
} from "lucide-react";
import { apiFetch, getStoredUser } from "@/lib/api";
import { CountryPack, formatMoney, useMarket, useSchoolCurrency, whatsappLink } from "@/lib/market";
import {
  MESSAGE_LANGUAGES, MessageLanguage, absenceMessage, feeReminderMessage, isMessageLanguage,
} from "@/lib/parent-messages";

interface Contact {
  name: string | null;
  phone: string | null;
  relation: string | null;
}

interface StudentRow {
  student_id: number;
  name: string;
  first_name: string | null;
  roll_number: string | null;
  admission_number: string | null;
  class: string | null;
  parent: Contact;
}

interface DefaulterRow extends StudentRow {
  outstanding: number;
  invoices: number;
  months: string[];
  oldest_due_date: string | null;
  days_overdue: number;
  last_reminder_at: string | null;
  reminders_sent: number;
}

interface AbsentRow extends StudentRow {
  remarks: string | null;
  absences_this_month: number;
  notified_at: string | null;
}

interface DefaultersResponse {
  as_of: string;
  currency: string | null;
  summary: { students: number; outstanding: number; invoices: number; without_phone: number; reminded_today: number };
  data: DefaulterRow[];
}

interface AbsenteesResponse {
  date: string;
  summary: { absent: number; marked: number; classes_marked: number; classes_total: number; notified: number; without_phone: number };
  data: AbsentRow[];
}

type Tab = "fees" | "absent";

const LANG_KEY = "parent_msg_lang";

function localToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isSameLocalDay(iso: string | null): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}

function timeAgo(iso: string): string {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/** Languages this school can message parents in, from its country pack. */
function languagesFor(market: CountryPack | null): MessageLanguage[] {
  const fromPack =
    market?.message_languages ??
    (market?.languages?.includes("ur") ? ["en", "ur", "ur-Latn"] : market?.languages) ??
    ["en"];
  const list = fromPack.filter(isMessageLanguage);
  return list.length ? list : ["en"];
}

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "?";
}

export default function ParentAlertsPage() {
  const currency = useSchoolCurrency();
  const market = useMarket();
  const languages = useMemo(() => languagesFor(market), [market]);
  const schoolName = useMemo(() => getStoredUser()?.school?.name || "our school", []);

  const [tab, setTab] = useState<Tab>("fees");
  const [lang, setLang] = useState<MessageLanguage>("en");
  const [date, setDate] = useState(localToday);
  const [classId, setClassId] = useState("");
  const [search, setSearch] = useState("");
  const [classes, setClasses] = useState<{ id: number; name: string; section?: string }[]>([]);

  const [defaulters, setDefaulters] = useState<DefaultersResponse | null>(null);
  const [absentees, setAbsentees] = useState<AbsenteesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [openPreview, setOpenPreview] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Restore the tab/date from the URL (links from Attendance) and the last language used.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "absent") setTab("absent");
    const d = params.get("date");
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) setDate(d);

    let saved: string | null = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch { /* storage unavailable */ }
    if (isMessageLanguage(saved) && languages.includes(saved)) setLang(saved);
    else if (languages.includes("ur")) setLang("ur");
  }, [languages]);

  useEffect(() => {
    apiFetch<any>("/admin/classes")
      .then((res) => setClasses(Array.isArray(res) ? res : res?.data || []))
      .catch(() => setClasses([]));
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (classId) params.set("class_id", classId);
    try {
      if (tab === "fees") {
        if (search.trim()) params.set("search", search.trim());
        setDefaulters(await apiFetch<DefaultersResponse>(`/admin/parent-alerts/defaulters?${params}`));
      } else {
        params.set("date", date);
        setAbsentees(await apiFetch<AbsenteesResponse>(`/admin/parent-alerts/absentees?${params}`));
      }
    } catch (err: any) {
      setError(err?.message || "Could not load parent alerts.");
    } finally {
      setLoading(false);
    }
  }, [tab, classId, search, date]);

  useEffect(() => {
    const t = setTimeout(load, search ? 300 : 0);
    return () => clearTimeout(t);
  }, [load, search]);

  const chooseLang = (l: MessageLanguage) => {
    setLang(l);
    try { localStorage.setItem(LANG_KEY, l); } catch { /* storage unavailable */ }
  };

  const feeMessage = (r: DefaulterRow) =>
    feeReminderMessage(lang, {
      school: schoolName,
      student: r.name,
      className: r.class,
      parent: r.parent.name,
      amount: formatMoney(r.outstanding, defaulters?.currency || currency),
      months: r.months,
    });

  const absentMessage = (r: AbsentRow) =>
    absenceMessage(lang, {
      school: schoolName,
      student: r.name,
      className: r.class,
      parent: r.parent.name,
      date: absentees?.date || date,
      isToday: (absentees?.date || date) === localToday(),
      absencesThisMonth: r.absences_this_month,
    });

  /** Save that staff opened/copied this message, and show it straight away. */
  const record = (row: StudentRow, channel: "whatsapp" | "copy") => {
    const now = new Date().toISOString();
    if (tab === "fees") {
      const r = row as DefaulterRow;
      setDefaulters((prev) => prev && {
        ...prev,
        summary: { ...prev.summary, reminded_today: prev.summary.reminded_today + (isSameLocalDay(r.last_reminder_at) ? 0 : 1) },
        data: prev.data.map((d) => d.student_id === r.student_id
          ? { ...d, last_reminder_at: now, reminders_sent: d.reminders_sent + 1 } : d),
      });
    } else {
      const r = row as AbsentRow;
      setAbsentees((prev) => prev && {
        ...prev,
        summary: { ...prev.summary, notified: prev.summary.notified + (r.notified_at ? 0 : 1) },
        data: prev.data.map((d) => d.student_id === r.student_id ? { ...d, notified_at: now } : d),
      });
    }

    apiFetch("/admin/parent-alerts/log", {
      method: "POST",
      body: JSON.stringify({
        type: tab === "fees" ? "fee_reminder" : "absence",
        student_id: row.student_id,
        channel,
        language: lang,
        phone: row.parent.phone,
        ...(tab === "fees" ? { amount: (row as DefaulterRow).outstanding } : { about_date: absentees?.date || date }),
      }),
    }).catch(() => { /* the message itself still went out; the log is best-effort */ });
  };

  const messageFor = (row: StudentRow) =>
    tab === "fees" ? feeMessage(row as DefaulterRow) : absentMessage(row as AbsentRow);

  const linkFor = (row: StudentRow) => whatsappLink(row.parent.phone, messageFor(row), market?.phone?.code);

  const sendWhatsApp = (row: StudentRow) => {
    const link = linkFor(row);
    if (!link) return;
    window.open(link, "_blank", "noopener,noreferrer");
    record(row, "whatsapp");
  };

  const copy = async (row: StudentRow) => {
    try {
      await navigator.clipboard.writeText(messageFor(row));
      setCopiedId(row.student_id);
      setTimeout(() => setCopiedId(null), 1800);
      record(row, "copy");
    } catch {
      setError("Copy failed. Open the preview and copy the text by hand.");
    }
  };

  const rows: StudentRow[] = tab === "fees" ? defaulters?.data ?? [] : absentees?.data ?? [];
  const isDone = (r: StudentRow) =>
    tab === "fees" ? isSameLocalDay((r as DefaulterRow).last_reminder_at) : !!(r as AbsentRow).notified_at;
  const pending = rows.filter((r) => !isDone(r) && linkFor(r));
  const langDir = MESSAGE_LANGUAGES[lang].dir;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-sora text-slate-900 mb-1 flex items-center gap-2">
            <BellRing className="text-emerald-600" size={24} /> Parent Alerts
          </h1>
          <p className="text-slate-500 text-sm max-w-2xl">
            Remind parents about fees and tell them when their child is absent, on WhatsApp, in the language they read.
            Parents don&apos;t need an app or a password.
          </p>
        </div>

        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Message language</div>
          <div className="inline-flex flex-wrap bg-slate-100 p-1 rounded-xl gap-1" role="radiogroup" aria-label="Message language">
            {languages.map((l) => (
              <button
                key={l}
                role="radio"
                aria-checked={lang === l}
                onClick={() => chooseLang(l)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  lang === l ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {MESSAGE_LANGUAGES[l].native}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* How it works: written for staff who are new to software */}
      <ol className="grid sm:grid-cols-3 gap-3 text-sm">
        {[
          [`Choose the language`, `${languages.map((l) => MESSAGE_LANGUAGES[l].label).join(", ")}: whatever the parent reads.`],
          ["Press the green WhatsApp button", "The message opens ready, with the parent's number filled in."],
          ["Press send", "We note who was reminded, so nobody gets asked twice."],
        ].map(([title, text], i) => (
          <li key={title} className="flex gap-3 bg-white border border-slate-100 rounded-xl p-3.5 shadow-sm">
            <span className="w-7 h-7 shrink-0 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
            <span><span className="font-semibold text-slate-800 block">{title}</span><span className="text-slate-500 text-xs">{text}</span></span>
          </li>
        ))}
      </ol>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex bg-slate-100 p-1 rounded-xl">
          {([
            ["fees", "Fee reminders", Wallet],
            ["absent", "Absent students", UserX],
          ] as const).map(([key, label, Icon]) => (
            <button
              key={key}
              onClick={() => { setTab(key); setOpenPreview(null); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
                tab === key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          {tab === "fees" ? (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student or roll no."
                className="pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-sm w-full sm:w-56 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>
          ) : (
            <div className="relative">
              <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
              <input
                type="date"
                value={date}
                max={localToday()}
                onChange={(e) => e.target.value && setDate(e.target.value)}
                className="pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>
          )}
          <select
            value={classId}
            onChange={(e) => setClassId(e.target.value)}
            aria-label="Class"
            className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          >
            <option value="">All classes</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.name}{c.section ? ` (${c.section})` : ""}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-3 text-sm">
          <AlertTriangle size={18} /> <span>{error}</span>
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {tab === "fees" ? (
          <>
            <Stat icon={<Users size={20} />} tone="blue" label="Students with overdue fees" value={defaulters?.summary.students ?? "–"} />
            <Stat icon={<Wallet size={20} />} tone="red" label="Total overdue" value={defaulters ? formatMoney(defaulters.summary.outstanding, defaulters.currency || currency) : "–"} />
            <Stat icon={<CheckCircle2 size={20} />} tone="emerald" label="Reminded today" value={defaulters ? `${defaulters.summary.reminded_today} / ${defaulters.summary.students}` : "–"} />
            <Stat icon={<PhoneOff size={20} />} tone="amber" label="No phone number" value={defaulters?.summary.without_phone ?? "–"} />
          </>
        ) : (
          <>
            <Stat icon={<UserX size={20} />} tone="red" label="Absent" value={absentees?.summary.absent ?? "–"} />
            <Stat icon={<CheckCircle2 size={20} />} tone="emerald" label="Parents told" value={absentees ? `${absentees.summary.notified} / ${absentees.summary.absent}` : "–"} />
            <Stat icon={<Clock size={20} />} tone="blue" label="Classes marked" value={absentees ? `${absentees.summary.classes_marked} / ${absentees.summary.classes_total}` : "–"} />
            <Stat icon={<PhoneOff size={20} />} tone="amber" label="No phone number" value={absentees?.summary.without_phone ?? "–"} />
          </>
        )}
      </div>

      {tab === "absent" && absentees && absentees.summary.classes_marked < absentees.summary.classes_total && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center gap-2.5">
          <AlertTriangle size={16} className="shrink-0" />
          <span>
            {absentees.summary.classes_total - absentees.summary.classes_marked} class(es) haven&apos;t marked attendance for this day yet.{" "}
            <Link href="/admin-dashboard/attendance" className="font-semibold underline">Mark attendance</Link>
          </span>
        </div>
      )}

      {/* Message the next parent: the fastest way through a long list */}
      {!loading && pending.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <div className="text-sm text-emerald-900">
            <span className="font-bold">{pending.length}</span> parent{pending.length === 1 ? "" : "s"} still to message
            {tab === "fees" ? " today" : ""}. Send one after another without searching the list.
          </div>
          <button
            onClick={() => sendWhatsApp(pending[0])}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
          >
            <Send size={15} /> Message next parent: {pending[0].parent.name || pending[0].name}
          </button>
        </div>
      )}

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600 mb-2" />
            <span className="text-sm">Loading…</span>
          </div>
        ) : rows.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <CheckCircle2 className="mx-auto text-emerald-500 mb-3" size={36} />
            {tab === "fees" ? (
              <p className="text-slate-600 font-medium">No overdue fees. Every family is up to date.</p>
            ) : absentees && absentees.summary.marked === 0 ? (
              <p className="text-slate-600 font-medium">
                Attendance hasn&apos;t been marked for this day yet.{" "}
                <Link href="/admin-dashboard/attendance" className="text-emerald-700 underline">Mark attendance</Link>
              </p>
            ) : (
              <p className="text-slate-600 font-medium">Nobody is absent. Full attendance!</p>
            )}
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {rows.map((row) => {
              const link = linkFor(row);
              const done = isDone(row);
              const previewOpen = openPreview === row.student_id;
              const fee = tab === "fees" ? (row as DefaulterRow) : null;
              const absent = tab === "absent" ? (row as AbsentRow) : null;
              const lastAt = fee?.last_reminder_at ?? absent?.notified_at ?? null;

              return (
                <li key={row.student_id} className={done ? "bg-emerald-50/40" : ""}>
                  <div className="p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-5">
                    <div className="flex items-center gap-3 min-w-0 lg:w-[28%]">
                      <div className="w-10 h-10 shrink-0 rounded-full bg-slate-100 text-slate-600 font-bold text-sm flex items-center justify-center">
                        {initials(row.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate">{row.name}</div>
                        <div className="text-xs text-slate-500 truncate">
                          {row.class || "No class"}{row.roll_number ? ` · Roll ${row.roll_number}` : ""}
                        </div>
                      </div>
                    </div>

                    <div className="text-sm lg:w-[24%] min-w-0">
                      <div className="text-slate-700 font-medium truncate">
                        {row.parent.name || "Parent"}{" "}
                        {row.parent.relation && <span className="text-slate-400 font-normal">({row.parent.relation})</span>}
                      </div>
                      {row.parent.phone ? (
                        <div className="text-xs font-mono text-slate-500">{row.parent.phone}</div>
                      ) : (
                        <Link href={`/admin-dashboard/students/view/?id=${row.student_id}`} className="text-xs text-amber-700 font-semibold underline">
                          No phone number: add one
                        </Link>
                      )}
                    </div>

                    <div className="lg:flex-1 min-w-0">
                      {fee && (
                        <>
                          <div className="font-bold text-red-600">{formatMoney(fee.outstanding, defaulters?.currency || currency)}</div>
                          <div className="text-xs text-slate-500 truncate" title={fee.months.join(", ")}>
                            {fee.months.length > 1
                              ? `${fee.months.length} months unpaid`
                              : fee.months[0] || `${fee.invoices} invoice${fee.invoices === 1 ? "" : "s"}`}
                            {" · "}{fee.days_overdue} days overdue
                          </div>
                        </>
                      )}
                      {absent && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700">Absent</span>
                          {absent.absences_this_month > 1 && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800">
                              {ordinal(absent.absences_this_month)} absence this month
                            </span>
                          )}
                          {absent.remarks && <span className="text-xs text-slate-500 truncate">{absent.remarks}</span>}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                      <span className={`text-xs mr-1 ${done ? "text-emerald-700 font-semibold" : "text-slate-400"}`}>
                        {lastAt ? (
                          <span className="inline-flex items-center gap-1"><Check size={13} /> {tab === "fees" ? "Reminded" : "Told"} {timeAgo(lastAt)}</span>
                        ) : tab === "fees" ? "Not reminded yet" : "Not told yet"}
                      </span>
                      <button
                        onClick={() => setOpenPreview(previewOpen ? null : row.student_id)}
                        aria-expanded={previewOpen}
                        className="px-2.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1"
                      >
                        Preview <ChevronDown size={13} className={`transition-transform ${previewOpen ? "rotate-180" : ""}`} />
                      </button>
                      <button
                        onClick={() => copy(row)}
                        title="Copy message"
                        aria-label={`Copy message for ${row.name}`}
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        {copiedId === row.student_id ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}
                      </button>
                      <button
                        onClick={() => sendWhatsApp(row)}
                        disabled={!link}
                        title={link ? "Opens WhatsApp with this message ready to send" : "Add a phone number first"}
                        className="px-3.5 py-2 rounded-lg text-xs font-bold bg-[#25D366] hover:bg-[#1EBE5A] text-white flex items-center gap-1.5 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <MessageCircle size={15} /> WhatsApp
                      </button>
                    </div>
                  </div>

                  {previewOpen && (
                    <div className="px-4 sm:px-5 pb-4">
                      <div className="max-w-xl ml-auto rounded-2xl rounded-tr-sm bg-[#DCF8C6] text-slate-800 p-4 shadow-sm">
                        <p
                          dir={langDir}
                          lang={lang}
                          className="whitespace-pre-wrap text-sm"
                          style={lang === "ur" ? { fontFamily: "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Urdu Typesetting', 'Segoe UI', serif", lineHeight: 2.1 } : undefined}
                        >
                          {messageFor(row)}
                        </p>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

const TONES = {
  blue: "bg-blue-50 text-blue-600",
  red: "bg-red-50 text-red-600",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
} as const;

function Stat({ icon, label, value, tone }: { icon: React.ReactNode; label: string; value: React.ReactNode; tone: keyof typeof TONES }) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${TONES[tone]}`}>{icon}</div>
      <div className="min-w-0">
        <div className="text-xs font-medium text-slate-500">{label}</div>
        <div className="text-lg sm:text-xl font-extrabold text-slate-900 truncate">{value}</div>
      </div>
    </div>
  );
}
