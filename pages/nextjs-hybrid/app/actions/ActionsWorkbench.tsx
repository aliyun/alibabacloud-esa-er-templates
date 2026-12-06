"use client";

import { useActionState } from "react";
import { useLocale } from "../i18n/LocaleProvider";
import type { MessageKey } from "../i18n/messages";
import {
  addNoteAction,
  type ActionState,
  type NoteEntry,
} from "./note-actions";

interface ActionsWorkbenchProps {
  initialNotes: NoteEntry[];
}

const TAG_KEYS: Record<string, MessageKey> = {
  general: "actions.tag.general",
  verify: "actions.tag.verify",
  issue: "actions.tag.issue",
  release: "actions.tag.release",
};

export function ActionsWorkbench({ initialNotes }: ActionsWorkbenchProps) {
  const { t } = useLocale();
  const initialState: ActionState = {
    notes: initialNotes,
    messageCode: null,
    updatedAt: null,
  };

  const [state, formAction, isPending] = useActionState(
    addNoteAction,
    initialState
  );

  const statusMessage =
    state.messageCode === "cleared"
      ? t("actions.msg.cleared")
      : state.messageCode === "empty"
        ? t("actions.msg.empty")
        : state.messageCode === "stored"
          ? t("actions.msg.stored", { id: state.messageParam ?? "" })
          : "";

  return (
    <div className="space-y-6">
      <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <form action={formAction} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block sm:col-span-1">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                {t("actions.form.category")}
              </span>
              <select
                name="tag"
                defaultValue="general"
                className="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              >
                <option value="general">{t("actions.tag.general")}</option>
                <option value="verify">{t("actions.tag.verify")}</option>
                <option value="issue">{t("actions.tag.issue")}</option>
                <option value="release">{t("actions.tag.release")}</option>
              </select>
            </label>

            <label className="block sm:col-span-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                {t("actions.form.note")}
              </span>
              <input
                type="text"
                name="note"
                maxLength={140}
                placeholder={t("actions.form.placeholder")}
                className="mt-1.5 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              name="intent"
              value="add"
              disabled={isPending}
              className="inline-flex cursor-pointer items-center rounded-sm bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {isPending
                ? t("actions.form.submit.pending")
                : t("actions.form.submit.idle")}
            </button>

            <button
              type="submit"
              name="intent"
              value="clear"
              disabled={isPending || state.notes.length === 0}
              className="inline-flex cursor-pointer items-center rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] disabled:opacity-50"
            >
              {t("actions.form.clear")}
            </button>

            {statusMessage && (
              <span className="font-mono text-xs text-[var(--ink-secondary)]">
                {statusMessage}
              </span>
            )}
          </div>
        </form>
      </div>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t("actions.state.heading", { count: state.notes.length })}
          </h2>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            httpOnly cookie · esa_next_notes
          </span>
        </div>

        {state.notes.length === 0 ? (
          <div className="px-5 py-8 text-center font-mono text-xs text-[var(--ink-muted)]">
            {t("actions.state.empty")}
          </div>
        ) : (
          <ul className="m-0 list-none divide-y divide-[var(--border)] p-0">
            {state.notes.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xs border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                    {TAG_KEYS[entry.tag] ? t(TAG_KEYS[entry.tag]) : entry.tag}
                  </span>
                  <span className="text-xs text-[var(--ink)]">{entry.text}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  <span>#{entry.id}</span>
                  <span>{entry.createdAt}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
