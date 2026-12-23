import { useState } from 'react';
import { createFileRoute, useRouter } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { getRequestHeader, setResponseHeader } from '@tanstack/react-start/server';
import { useLocale } from '../locale';

interface NoteItem {
  id: string;
  text: string;
  at: string;
}

const COOKIE_NAME = 'esa_ts_notes';

function parseNotes(cookieHeader: string | undefined): NoteItem[] {
  if (!cookieHeader) return [];
  const match = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (!match) return [];
  try {
    const parsed = JSON.parse(decodeURIComponent(match.slice(COOKIE_NAME.length + 1)));
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
}

const listNotes = createServerFn({ method: 'GET' }).handler(async () => {
  return parseNotes(getRequestHeader('cookie'));
});

const addNote = createServerFn({ method: 'POST' })
  .validator((input: { text: string }) => ({ text: String(input?.text || '').trim() }))
  .handler(async ({ data }) => {
    const current = parseNotes(getRequestHeader('cookie'));
    if (!data.text) return current;
    const next: NoteItem[] = [
      { id: crypto.randomUUID().slice(0, 6), text: data.text, at: new Date().toISOString() },
      ...current,
    ].slice(0, 8);
    setResponseHeader(
      'Set-Cookie',
      `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(next))}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`
    );
    return next;
  });

const clearNotes = createServerFn({ method: 'POST' }).handler(async () => {
  setResponseHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
  return [] as NoteItem[];
});

export const Route = createFileRoute('/actions')({
  loader: () => listNotes(),
  component: ActionsPage,
});

function ActionsPage() {
  const { t } = useLocale();
  const notes = Route.useLoaderData();
  const router = useRouter();
  const [text, setText] = useState('');
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSaving(true);
    try {
      await addNote({ data: { text } });
      setText('');
      await router.invalidate();
    } finally {
      setSaving(false);
    }
  }

  async function onClear() {
    setSaving(true);
    try {
      await clearNotes();
      await router.invalidate();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <span className="rounded-xs border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-800">
          {t("Server Functions · HttpOnly Cookie", "服务端函数 · HttpOnly Cookie")}
        </span>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t("TanStack Start Server Functions & Cookies", "TanStack Start 服务端函数与 Cookie")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t("Executes type-safe RPC mutations via ", "通过 ")}<code className="font-mono text-xs">createServerFn</code>{' '}
          {t("and persists entries into an HttpOnly cookie.", "执行类型安全的 RPC 写操作，并将记录存入 HttpOnly Cookie。")}
        </p>
      </header>

      <form onSubmit={onSubmit} className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('Write a note to persist in HttpOnly cookie...', '写一条笔记，保存到 HttpOnly Cookie…')}
          className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
        />
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-sm bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-50"
          >
            {saving ? t('Saving...', '正在保存…') : t('Save via createServerFn', '通过 createServerFn 保存')}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void onClear()}
            className="cursor-pointer rounded-sm border border-[var(--border)] px-3 py-2 font-mono text-xs text-[var(--ink-muted)] hover:border-[var(--ink)]"
          >
            {t("Clear All", "清空全部")}
          </button>
        </div>
      </form>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t(`Persisted Notes (${notes.length}/8)`, `已保存的笔记（${notes.length}/8）`)}
        </h2>
        {notes.length === 0 ? (
          <p className="mt-3 mb-0 text-xs text-[var(--ink-muted)]">{t("No notes stored yet.", "暂无笔记。")}</p>
        ) : (
          <ul className="mt-3 mb-0 divide-y divide-[var(--border)] p-0 list-none">
            {notes.map((n) => (
              <li key={n.id} className="flex items-center justify-between py-2 text-xs">
                <span className="text-[var(--ink)]">{n.text}</span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">#{n.id} · {n.at.slice(11, 19)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
