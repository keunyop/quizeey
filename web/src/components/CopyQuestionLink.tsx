'use client';

import { useState } from 'react';

export function CopyQuestionLink({ path }: { path: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  async function copy() {
    // Use only the selected public question, never a visitor's URL or answers.
    try {
      await navigator.clipboard.writeText(new URL(path, window.location.origin).href);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }
  return <div>
    <button type="button" className="text-button" onClick={copy}>Copy question link</button>
    <span role="status">{status === 'copied' && 'Link copied without your answer.'}
      {status === 'manual' && <>Copy this link manually <a href={path}>{new URL(path, window.location.origin).href}</a></>}
    </span>
  </div>;
}
