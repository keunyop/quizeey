"use client";

import type { MouseEvent, ReactNode } from "react";
import type { HomeSurface } from "@/lib/integrations";
import { useAnalytics } from "./Monetization";

/** Record explicit exam navigation, without delaying the link's native behavior. */
export function ExamLink({ href, children, koreanHome }: {
  href: string; children: ReactNode;
  koreanHome?: { id: string; surface: HomeSurface };
}) {
  const analytics = useAnalytics();
  function record(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || (event.type === "auxclick" && event.button !== 1)) return;
    if (koreanHome) {
      analytics.track('home_exam_select', { locale: 'ko', test_id: koreanHome.id, home_surface: koreanHome.surface });
      // The study-guide link has never contributed to popularity.
      if (koreanHome.surface === 'guide') return;
    }
    void fetch("/api/exams/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: href.split(/[?#]/, 1)[0] }),
      keepalive: true,
      credentials: "same-origin",
    }).catch(() => { /* A recording failure must not interrupt practice. */ });
  }
  return <a href={href} data-google-vignette="false" onClick={record} onAuxClick={record}>{children}</a>;
}
