import type { Metadata } from "next";
import { cookies } from "next/headers";
import { T } from "../i18n/LocaleProvider";
import { ActionsWorkbench } from "./ActionsWorkbench";
import type { NoteEntry } from "./note-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Server Actions · Cookie Persistence",
};

function parseInitialNotes(raw: string | undefined): NoteEntry[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
}

export default async function ActionsPage() {
  const cookieStore = await cookies();
  const initialNotes = parseInitialNotes(
    cookieStore.get("esa_next_notes")?.value
  );

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-800">
            <T k="actions.badge" />
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            &quot;use server&quot; · React 19 useActionState · await cookies()
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          <T k="actions.title" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          <T k="actions.descPrefix" />
          <code className="font-mono text-xs">HttpOnly</code>
          <T k="actions.descMid" />
          <code className="font-mono text-xs">cookies()</code>
          <T k="actions.descSuffix" />
        </p>
      </header>

      <ActionsWorkbench initialNotes={initialNotes} />
    </div>
  );
}
