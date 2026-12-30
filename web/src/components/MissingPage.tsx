"use client";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/contracts";
import { Icon } from "./Icon";

export function MissingPage({ locale, exams }: { locale: Locale; exams?: { path: string; name: string }[] }) {
  const en = locale === "en";
  const path = usePathname();
  const exam = exams?.find(item => item.path === path);
  return <main className="container">
    <section className="empty-state" aria-labelledby="missing-heading">
      <p>404</p>
      <h1 id="missing-heading">{en ? "Page not found" : "페이지를 찾을 수 없습니다"}</h1>
      {exam ? <>
        <p>이 링크의 문제를 찾을 수 없습니다.<br />현재 제공하는 문제로 연습해 보세요.</p>
        <p><a className="button-link primary" href={exam.path}>{exam.name} 연습하기<Icon name="arrow" /></a></p>
      </> : <p>{en ? "Search the exam list to continue studying." : "시험 목록에서 찾으시는 시험을 검색해 보세요."}</p>}
      <a className={exam ? "button-link" : "button-link primary"} href={en ? "/en" : "/"}>{en ? "Browse exams" : "시험 목록으로"}<Icon name="arrow" /></a>
    </section>
  </main>;
}
