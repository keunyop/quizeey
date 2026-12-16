import type { Locale } from "@/lib/contracts";
import { Icon } from "./Icon";

export function MissingPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return <main className="container">
    <section className="empty-state" aria-labelledby="missing-heading">
      <p>404</p>
      <h1 id="missing-heading">{en ? "Page not found" : "페이지를 찾을 수 없습니다"}</h1>
      <p>{en ? "Search the exam list to continue studying." : "시험 목록에서 찾으시는 시험을 검색해 보세요."}</p>
      <a className="button-link primary" href={en ? "/en" : "/"}>{en ? "Browse exams" : "시험 목록으로"}<Icon name="arrow" /></a>
    </section>
  </main>;
}
