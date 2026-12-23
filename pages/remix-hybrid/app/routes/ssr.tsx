import { randomUUID } from 'node:crypto';
import type { LoaderFunctionArgs, MetaFunction } from '@remix-run/node';
import { Form, useLoaderData } from '@remix-run/react';
import { useLocale } from '../i18n/LocaleProvider';

const INTERESTING_HEADERS = [
  'host',
  'user-agent',
  'accept',
  'accept-language',
  'x-forwarded-proto',
  'x-forwarded-host',
  'x-real-ip',
];

export const meta: MetaFunction = () => [
  { title: 'SSR · ESA Remix Vite Hybrid Rendering Template' },
];

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const name = url.searchParams.get('name')?.trim() || '';

  const headers = INTERESTING_HEADERS.map((key) => ({
    name: key,
    value: request.headers.get(key) ?? '(not present)',
  }));

  return {
    renderedAt: new Date().toISOString(),
    requestId: randomUUID().slice(0, 12),
    name,
    url: url.href,
    nodeVersion: process.version,
    host: url.host,
    protocol: url.protocol,
    clientAddress: request.headers.get('x-real-ip') ?? '(not present)',
    headers,
  };
}

export default function SsrPage() {
  const loaderData = useLoaderData<typeof loader>();
  const { t } = useLocale();

  return (
    <div className="space-y-8">
      <header className="border-t-2 border-[var(--ink)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-800">
            {t('ssr.badge')}
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            export async function loader() · dynamic
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {t('ssr.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {t('ssr.description')}
        </p>
      </header>

      <section
        className="grid gap-4 sm:grid-cols-3"
        data-ssr-request-id={loaderData.requestId}
      >
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssr.renderedAt')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {loaderData.renderedAt}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssr.requestId')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {loaderData.requestId}
          </div>
        </div>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssr.clientIp')}
          </div>
          <div className="mt-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            {loaderData.clientAddress}
          </div>
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {t('ssr.queryHeading')}
        </h2>
        <Form method="get" action="/ssr" className="mt-3 flex flex-wrap items-end gap-3">
          <div className="min-w-56 flex-1">
            <label htmlFor="ssr-name" className="block text-xs font-medium text-[var(--ink-secondary)]">
              {t('ssr.queryLabel')}
            </label>
            <input
              id="ssr-name"
              name="name"
              type="text"
              defaultValue={loaderData.name}
              placeholder={t('ssr.queryPlaceholder')}
              className="mt-1.5 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-[var(--accent)] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            {t('ssr.queryApply')}
          </button>
        </Form>
        {loaderData.name && (
          <p className="mt-3 mb-0 rounded-xs border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 font-mono text-xs text-[var(--accent)]">
            {t('ssr.queryGreeting', { name: loaderData.name })}
          </p>
        )}
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-5 py-3">
          <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssr.platformHeading')}
          </h2>
        </div>
        <div className="divide-y divide-[var(--border)] font-mono text-xs">
          <div className="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
            <div className="text-[var(--ink-muted)] sm:col-span-3">runtime</div>
            <div className="text-[var(--ink)] sm:col-span-9">Node {loaderData.nodeVersion}</div>
          </div>
          <div className="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
            <div className="text-[var(--ink-muted)] sm:col-span-3">request.url</div>
            <div className="break-all text-[var(--ink)] sm:col-span-9">{loaderData.url}</div>
          </div>
          <div className="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
            <div className="text-[var(--ink-muted)] sm:col-span-3">url.host</div>
            <div className="text-[var(--ink)] sm:col-span-9">{loaderData.host}</div>
          </div>
          <div className="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
            <div className="text-[var(--ink-muted)] sm:col-span-3">url.protocol</div>
            <div className="text-[var(--ink)] sm:col-span-9">{loaderData.protocol}</div>
          </div>
        </div>
      </section>

      <section className="rounded-sm border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-5 py-3">
          <h2 className="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {t('ssr.headersHeading')}
          </h2>
        </div>
        <div className="divide-y divide-[var(--border)] font-mono text-xs">
          {loaderData.headers.map((h) => (
            <div key={h.name} className="grid gap-1 px-5 py-2.5 sm:grid-cols-12 sm:gap-4">
              <div className="text-[var(--ink-muted)] sm:col-span-3">{h.name}</div>
              <div className="break-all text-[var(--ink)] sm:col-span-9">{h.value}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
