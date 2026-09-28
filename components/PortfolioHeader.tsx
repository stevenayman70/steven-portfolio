'use client';
import { useEffect, useState } from 'react';

export default function PortfolioHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 8); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <header data-scrolled={scrolled} className="sticky top-0 z-40 border-b border-transparent bg-paper/90 px-4 py-3 backdrop-blur-md transition-shadow data-[scrolled=true]:border-stone/60 data-[scrolled=true]:shadow-[0_8px_30px_rgba(27,38,50,.06)] sm:px-5">
    <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3" aria-label="Main navigation">
      <a href="#hero" className="flex min-h-11 items-center font-display text-lg font-extrabold tracking-tight sm:text-xl">Steven <span className="ml-1 text-rust">Tawfik</span></a>
      <div className="flex items-center gap-2 sm:gap-5">
        {[['About','#about'],['Cases','#case-studies'],['n8n','#n8n-automation'],['Work','#selected-work'],['Pages','#pages']].map(([label,href]) => <a key={href} href={href} className="hidden min-h-11 items-center text-sm font-bold hover:text-rust md:inline-flex">{label}</a>)}
        <a href="#contact" className="inline-flex min-h-11 items-center rounded-full bg-rust px-4 text-sm font-bold text-paper transition-transform hover:-translate-y-0.5">Book a call</a>
      </div>
    </nav>
  </header>;
}
