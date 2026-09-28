'use client';
import { useState } from 'react';
import { selectedWork, type WorkCategory } from '@/lib/portfolio-content';

const filters: ('All' | WorkCategory)[] = ['All','Build & enablement','Ops & fulfilment','Customer-facing agents','Insight & analysis','Growth & marketing'];

export default function SelectedWork() {
  const [active,setActive] = useState<(typeof filters)[number]>('All');
  const cards = active === 'All' ? selectedWork : selectedWork.filter(card => card.categories.includes(active));
  return <section id="selected-work" className="scroll-mt-20 px-4 py-16 sm:px-5 sm:py-24"><div className="mx-auto max-w-6xl">
    <p className="eyebrow">Portfolio</p><h2 className="section-title mt-3">Selected work</h2>
    <div className="-mx-4 mt-8 overflow-x-auto px-4 pb-3"><div className="flex w-max gap-2" role="group" aria-label="Filter projects by category">{filters.map(filter => <button key={filter} onClick={() => setActive(filter)} aria-pressed={active===filter} className={`min-h-11 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors ${active===filter?'border-ink bg-ink text-paper':'border-stone hover:border-ink'}`}>{filter}</button>)}</div></div>
    <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{cards.map(card => <article key={card.title} className="min-w-0"><a href={card.href} className="reveal-card group flex h-full min-w-0 flex-col rounded-xl border border-stone/80 bg-paper shadow-[0_8px_30px_rgba(27,38,50,.05)] transition duration-300 hover:border-rust/50 hover:shadow-[0_18px_45px_rgba(27,38,50,.14)]">
      <div className="relative flex aspect-[8/5] items-end overflow-hidden rounded-t-xl border-b border-stone/60 bg-stone/20 p-5"><div className="absolute inset-5 overflow-hidden rounded-xl border border-stone bg-paper shadow-lg"><div className="flex h-7 items-center gap-1.5 border-b border-stone px-3"><i className="h-2 w-2 rounded-full bg-stone"/><i className="h-2 w-2 rounded-full bg-stone"/><i className="h-2 w-2 rounded-full bg-stone"/></div><img src={card.image} alt={card.imageAlt} loading="lazy" className="h-[calc(100%-1.75rem)] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" /></div>{card.projectCount && <span className="absolute right-3 top-3 rounded-full bg-white/80 px-3 py-2 text-xs font-bold shadow">{card.projectCount} projects inside</span>}</div>
      <div className="p-5"><h3 className="font-display text-xl font-bold leading-tight group-hover:underline">{card.title}</h3></div>
      <div className="reveal-panel rounded-b-xl border border-t-0 border-rust/50 bg-paper px-5 pb-5 shadow-[0_28px_50px_rgba(27,38,50,.18)]"><p className="eyebrow leading-relaxed">{card.sector}</p><div className="mt-4 flex items-baseline gap-3 border-t border-stone pt-4"><strong className="font-display text-2xl font-extrabold">{card.metric}</strong><span className="eyebrow min-w-0 leading-relaxed">{card.metricLabel}</span></div><div className="flex flex-wrap gap-1.5 pt-4">{(card.inside ?? card.categories).map(tag => <span key={tag} className="rounded-full border border-stone px-2.5 py-1 text-[11px] text-slate">{tag}</span>)}</div></div>
    </a></article>)}</div>
  </div></section>;
}
