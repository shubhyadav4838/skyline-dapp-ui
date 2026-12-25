import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyActionButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  onCopied?: (value: string) => void;
  className?: string;
  compact?: boolean;
}

export function CopyActionButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied!',
  onCopied,
  className = '',
  compact = false,
}: CopyActionButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for non-secure preview origins
    }
    setCopied(true);
    onCopied?.(value);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1500);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`${label}: ${value}`}
      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border font-mono-num text-[11px] font-semibold transition-all active:translate-y-[1px] ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2'
      } ${
        copied
          ? 'border-[#10B981]/55 bg-[#10B981]/16 text-[#34D399] shadow-[0_0_16px_-4px_rgba(16,185,129,0.45)]'
          : 'border-slate-700/80 bg-[#0A1529]/90 text-slate-200 hover:border-[#F5B942]/50 hover:text-white'
      } ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 text-[#F5B942]" />
      )}
      <span className="whitespace-nowrap">{copied ? copiedLabel : label}</span>
    </button>
  );
}
