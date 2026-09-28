'use client';
import { useEffect, useState } from 'react';

const sections = [
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Toolkit', 'toolkit'],
  ['Case studies', 'case-studies'],
  ['n8n', 'n8n-automation'],
  ['Work', 'selected-work'],
  ['Pages', 'pages'],
  ['Lab', 'founders-lab'],
  ['Contact', 'contact'],
] as const;

export default function PortfolioHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 8); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);

  const linkClass = (id: string) => `inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold transition-colors ${active === id ? 'bg-ink text-paper' : 'hover:text-rust'}`;

  return <header data-scrolled={scrolled || open} className="sticky top-0 z-40 border-b border-transparent bg-paper/90 px-4 py-3 backdrop-blur-md transition-shadow data-[scrolled=true]:border-stone/60 data-[scrolled=true]:shadow-[0_8px_30px_rgba(27,38,50,.06)] sm:px-5">
    <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3" aria-label="Main navigation">
      <a href="/#hero" onClick={() => setOpen(false)} className="flex min-h-11 shrink-0 items-center font-display text-lg font-extrabold tracking-tight sm:text-xl">Steven <span className="ml-1 text-rust">Tawfik</span></a>
      <div className="hidden items-center gap-0.5 xl:flex">
        {sections.map(([label, id]) => <a key={id} href={`/#${id}`} aria-current={active === id ? 'true' : undefined} className={linkClass(id)}>{label}</a>)}
      </div>
      <div className="flex items-center gap-2">
        <a href="/#contact" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center rounded-full bg-rust px-4 text-sm font-bold text-paper transition-transform hover:-translate-y-0.5">Book a call</a>
        <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="grid h-11 w-11 place-items-center rounded-full border border-stone xl:hidden">
          <span className="relative block h-3.5 w-5"><i className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform ${open ? 'top-1.5 rotate-45' : 'top-0'}`} /><i className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} /><i className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} /></span>
        </button>
      </div>
    </nav>
    {open && <div id="mobile-menu" className="mx-auto mt-3 max-w-6xl border-t border-stone pb-2 pt-3 xl:hidden">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">{sections.map(([label, id]) => <li key={id}><a href={`/#${id}`} onClick={() => setOpen(false)} className={`flex min-h-11 items-center rounded-xl border px-4 text-sm font-bold ${active === id ? 'border-ink bg-ink text-paper' : 'border-stone hover:border-ink'}`}>{label}</a></li>)}</ul>
    </div>}
  </header>;
}
