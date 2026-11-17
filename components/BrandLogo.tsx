// Two-tone loop mark + "steven tawfik" wordmark. Loop colours come from CSS vars (see .brand-mark in globals.css).
export function LoopMark({ dark = false, className = 'h-[1em]' }: { dark?: boolean; className?: string }) {
  return <span className={`brand-mark ${dark ? 'brand-mark-dark' : ''} inline-block ${className}`} aria-hidden="true"><svg viewBox="0 0 120 60"><path d="M60 30 C51 19 41 9 30 9 C17 9 7 18 7 30 C7 42 17 51 30 51 C41 51 51 41 60 30" stroke="var(--loop-a)" /><path d="M60 30 C69 19 79 9 90 9 C103 9 113 18 113 30 C113 42 103 51 90 51 C79 51 69 41 60 30" stroke="var(--loop-b)" /></svg></span>;
}

export default function BrandLogo({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  return <span className={`inline-flex items-center gap-[.5em] whitespace-nowrap font-display font-semibold lowercase tracking-[-.02em] ${className}`}><LoopMark dark={dark} className="h-[1.05em]" />steven tawfik</span>;
}
