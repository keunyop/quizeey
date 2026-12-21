'use client';

import { useRef, type ReactNode } from 'react';

export function PrintWorksheet({ name, children }: { name: string; children: ReactNode }) {
  const sheet = useRef<HTMLDivElement>(null);
  function print() {
    const element = sheet.current;
    if (!element) return;
    element.setAttribute('data-printing', '');
    window.addEventListener('afterprint', () => element.removeAttribute('data-printing'), { once: true });
    window.print();
  }
  return <>
    <button type="button" onClick={print}>Print {name} sample</button>
    <div className="worksheet" ref={sheet}>{children}</div>
  </>;
}
