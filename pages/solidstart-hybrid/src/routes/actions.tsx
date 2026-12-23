import { createAsync, query, revalidate } from '@solidjs/router';
import { getRequestEvent } from 'solid-js/web';
import { createSignal, For, Show } from 'solid-js';
import { useLocale } from '../locale';

interface NoteItem {
  id: string;
  text: string;
  at: string;
}

const COOKIE_NAME = 'esa_solid_notes';

function parseNotes(cookieHeader: string | null | undefined): NoteItem[] {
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

const listNotes = query(async () => {
  'use server';
  const event = getRequestEvent();
  return parseNotes(event?.request.headers.get('cookie'));
}, 'solid-notes');

async function appendNoteServer(text: string) {
  'use server';
  const event = getRequestEvent();
  const clean = String(text || '').trim();
  const current = parseNotes(event?.request.headers.get('cookie'));
  if (!clean) return current;
  const next: NoteItem[] = [
    { id: crypto.randomUUID().slice(0, 6), text: clean, at: new Date().toISOString() },
    ...current,
  ].slice(0, 8);
  event?.response.headers.append(
    'Set-Cookie',
    `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(next))}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`
  );
  return next;
}

async function clearNotesServer() {
  'use server';
  const event = getRequestEvent();
  event?.response.headers.append(
    'Set-Cookie',
    `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
  return [] as NoteItem[];
}

export default function ActionsPage() {
  const { t } = useLocale();
  const notes = createAsync(() => listNotes());
  const [text, setText] = createSignal('');
  const [saving, setSaving] = createSignal(false);

  async function onSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!text().trim()) return;
    setSaving(true);
    try {
      await appendNoteServer(text());
      setText('');
      await revalidate(listNotes.key);
    } finally {
      setSaving(false);
    }
  }

  async function onClear() {
    setSaving(true);
    try {
      await clearNotesServer();
      await revalidate(listNotes.key);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div class="space-y-8">
      <header class="border-t-2 border-[var(--ink)] pt-5">
        <span class="rounded-xs border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-800">
          {t('Server Functions · HttpOnly Cookie', '服务端函数 · HttpOnly Cookie')}
        </span>
        <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('SolidStart Server Functions & Cookies', 'SolidStart 服务端函数与 Cookie 持久化')}
        </h1>
      </header>

      <form onSubmit={onSubmit} class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <input
          type="text"
          value={text()}
          onInput={(e) => setText(e.currentTarget.value)}
          placeholder={t('Write a note to store in HttpOnly cookie...', '输入一条笔记并写入 HttpOnly Cookie...')}
          class="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
        />
        <div class="flex items-center gap-2">
          <button
            type="submit"
            disabled={saving()}
            class="cursor-pointer rounded-sm bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-50"
          >
            {saving() ? t('Saving...', '保存中...') : t('Save via "use server"', '通过 "use server" 保存')}
          </button>
          <button
            type="button"
            disabled={saving()}
            onClick={() => void onClear()}
            class="cursor-pointer rounded-sm border border-[var(--border)] px-3 py-2 font-mono text-xs text-[var(--ink-muted)] hover:border-[var(--ink)]"
          >
            {t('Clear All', '全部清空')}
          </button>
        </div>
      </form>

      <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t(`Persisted Notes (${notes()?.length ?? 0}/8)`, `已持久化笔记（${notes()?.length ?? 0}/8）`)}
        </h2>
        <Show
          when={(notes()?.length ?? 0) > 0}
          fallback={<p class="mt-3 mb-0 text-xs text-[var(--ink-muted)]">{t('No notes stored yet.', '暂无已保存的笔记。')}</p>}
        >
          <ul class="mt-3 mb-0 divide-y divide-[var(--border)] p-0 list-none">
            <For each={notes()}>
              {(n) => (
                <li class="flex items-center justify-between py-2 text-xs">
                  <span class="text-[var(--ink)]">{n.text}</span>
                  <span class="font-mono text-[11px] text-[var(--ink-muted)]">#{n.id} · {n.at.slice(11, 19)}</span>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </section>
    </div>
  );
}
