"use client";

import { api } from "@/lib/api";
import { LAUNCH_SUMMARY_COPY, PROFILE_FOR_OPTIONS } from "@/lib/constants";
import {
  formatShortDate,
  launchIssueLabel,
  launchLookingForLabel,
  MANAGED_BY_LABELS,
} from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/components/auth-provider";
import { Notice, PageHeader, PageLoader } from "@/components/ui";

export function LaunchView() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const summary = useApi(isAdmin ? "launch-interest" : null, api.launchInterest);

  if (!isAdmin) {
    return <Notice tone="info">{LAUNCH_SUMMARY_COPY.forbidden}</Notice>;
  }
  if (summary.loading && !summary.data) return <PageLoader />;
  if (summary.error || !summary.data) {
    return <Notice tone="error">{summary.error ?? LAUNCH_SUMMARY_COPY.empty}</Notice>;
  }

  const data = summary.data;
  const rows = [
    ...PROFILE_FOR_OPTIONS.map((option) => ({
      value: option.value,
      label: option.label,
      count: data.profileFor[option.value],
    })),
    ...(data.profileFor.friend > 0
      ? [
          {
            value: "friend" as const,
            label: MANAGED_BY_LABELS.friend,
            count: data.profileFor.friend,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageHeader
        title={LAUNCH_SUMMARY_COPY.title}
        subtitle={LAUNCH_SUMMARY_COPY.subtitle}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
            {LAUNCH_SUMMARY_COPY.total}
          </p>
          <p className="mt-2 font-heading text-4xl font-bold text-primary">
            {data.total}
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
            {LAUNCH_SUMMARY_COPY.lookingFor}
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-foreground/80">{LAUNCH_SUMMARY_COPY.bride}</dt>
              <dd className="font-semibold text-foreground">{data.lookingFor.bride}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-foreground/80">{LAUNCH_SUMMARY_COPY.groom}</dt>
              <dd className="font-semibold text-foreground">{data.lookingFor.groom}</dd>
            </div>
          </dl>
        </article>
        <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
            {LAUNCH_SUMMARY_COPY.profileFor}
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            {rows.map((row) => (
              <div key={row.value} className="flex items-center justify-between">
                <dt className="text-foreground/80">{row.label}</dt>
                <dd className="font-semibold text-foreground">{row.count}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          {LAUNCH_SUMMARY_COPY.cities}
        </h2>
        {data.cities.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            {LAUNCH_SUMMARY_COPY.emptyCities}
          </p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.cities.map((item) => (
              <li
                key={item.city}
                className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm"
              >
                <span className="font-medium text-foreground">{item.city}</span>
                <span className="font-semibold text-primary">{item.count}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          {LAUNCH_SUMMARY_COPY.issues}
        </h2>
        {(data.issues ?? []).length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            {LAUNCH_SUMMARY_COPY.emptyIssues}
          </p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(data.issues ?? []).map((item) => (
              <li
                key={item.issue}
                className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm"
              >
                <span className="font-medium text-foreground">
                  {launchIssueLabel(item.issue)}
                </span>
                <span className="font-semibold text-primary">{item.count}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          {LAUNCH_SUMMARY_COPY.recent}
        </h2>
        {data.recent.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">{LAUNCH_SUMMARY_COPY.empty}</p>
        ) : (
          <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {data.recent.map((signup) => (
              <li
                key={signup.id}
                className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {[signup.mobile, signup.email].filter(Boolean).join(" · ")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {signup.city} · {MANAGED_BY_LABELS[signup.profileFor]} ·{" "}
                    {launchLookingForLabel(signup.lookingFor)}
                  </p>
                  {signup.message && (
                    <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                      “{signup.message}”
                    </p>
                  )}
                  {(signup.issues ?? []).length > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {(signup.issues ?? []).map(launchIssueLabel).join(" · ")}
                    </p>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {formatShortDate(signup.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
