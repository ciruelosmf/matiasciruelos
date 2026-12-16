'use client';

import { useEffect, useState } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard access can be blocked; opening the mail client still gets the visitor there.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      {copied ? <FiCheck aria-hidden className="size-4" /> : <FiCopy aria-hidden className="size-4" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  );
}
