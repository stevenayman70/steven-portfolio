import { aboutFacts, background, certificates, credentials, links, roles, toolkit } from '@/lib/portfolio-content';

export default function AboutSection() {
  return <>
    <section id="about" className="scroll-mt-20 border-t border-stone px-4 py-16 sm:px-5 sm:py-24"><div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
      <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-2xl border border-stone bg-stone/30 shadow-[0_24px_60px_rgba(14,15,26,.14)]"><img src="/me.jpeg" alt="Steven Ayman Tawfik" className="aspect-[4/5] w-full object-cover object-[center_24%]" /></div>
        <div className="absolute -bottom-5 left-5 right-5 rounded-xl bg-ink p-4 text-paper shadow-xl"><p className="eyebrow text-signal-light">AI Automation Engineer &amp; AI Systems Builder</p><p className="mt-1.5 font-display text-lg font-bold">Steven Ayman Tawfik</p></div>
      </div>
      <div className="pt-6 lg:pt-0">
        <p className="eyebrow text-signal">About me</p>
        <h2 className="section-title mt-3">I design the invisible layer that makes a business feel <span className="text-signal">effortless.</span></h2>
        <div className="mt-8 grid gap-6 border-t border-stone pt-7 text-slate md:grid-cols-2">
          <p className="leading-7">I&apos;m Steven Ayman Tawfik, an AI automation engineer and AI systems builder, founder of <strong className="text-ink">Vida AI</strong> and <strong className="text-ink">Serenoil</strong>. I build AI agents, RAG and workflow automation that run real businesses, and I teach professionals across the GCC and Egypt to use AI at work.</p>
          <p className="leading-7">My work spans agentic workflows, internal tools, customer operations and AI-enabled web products — with observability and human approval built in.</p>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-stone bg-stone sm:grid-cols-3">{[...aboutFacts, ...credentials].map(([label, value]) => <div key={label} className="bg-paper p-4 last:odd:col-span-full"><dt className="eyebrow">{label}</dt><dd className="mt-1.5 text-sm font-bold text-ink">{value}</dd></div>)}</dl>
        <div className="mt-6"><p className="eyebrow">Anthropic certificates</p><ul className="mt-3 flex flex-wrap gap-2">{certificates.map(c => <li key={c.name}><a href={c.url} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center rounded-full border border-stone px-3 text-xs font-semibold text-ink/80 transition-colors hover:border-signal hover:text-signal">{c.name} ↗</a></li>)}</ul></div>
        <p className="mt-6 text-xs leading-6 text-slate">{background}</p>
      </div>
    </div></section>

    <section className="px-4 pb-16 sm:px-5 sm:pb-24"><div className="mx-auto max-w-6xl"><p className="eyebrow text-signal">Founder of</p><div className="mt-5 grid overflow-hidden rounded-xl border border-stone sm:grid-cols-3">{[{n:'Steven Tawfik',d:'Personal brand — AI content, ads & AI video',h:links.instagram},{n:'Vida AI',d:'AI automation agency',h:links.vida},{n:'Serenoil',d:'Cold-pressed jojoba oil e-commerce brand, Egypt',h:links.serenoil}].map((v,i)=><a key={v.n} href={v.h} target="_blank" rel="noreferrer" className={`min-h-32 p-5 transition-colors hover:bg-white/40 ${i?'border-t border-stone sm:border-l sm:border-t-0':''}`}><h2 className="font-display text-2xl font-extrabold">{v.n}</h2><p className="mt-2 text-sm text-slate">{v.d}</p><span className="mt-4 inline-block text-sm font-bold text-signal">Visit ↗</span></a>)}</div></div></section>

    <section id="experience" className="scroll-mt-20 bg-ink px-4 py-16 text-paper sm:px-5 sm:py-24"><div className="mx-auto max-w-6xl">
      <p className="eyebrow text-signal-light">Career timeline</p>
      <h2 className="section-title mt-3 text-paper">Building AI systems across products, brands and content.</h2>
      <ol className="mt-10 grid gap-4 lg:grid-cols-2">{roles.map((role, i) => <li key={`${role.title}-${role.company}`} className={`rounded-2xl border p-6 transition hover:-translate-y-1 ${i === 0 ? 'border-signal-light bg-signal-light text-ink lg:col-span-2' : 'border-paper/15 bg-paper/[.04] hover:border-signal-light/50'}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><span className={`h-2 w-2 rounded-full ${role.current ? (i === 0 ? 'bg-ink' : 'bg-signal-light') : 'bg-paper/25'}`} /><span className={`font-mono text-[11px] uppercase tracking-[.14em] ${i === 0 ? 'text-ink/75' : 'text-paper/50'}`}>{role.period}</span></div>
        <span className={`mt-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-display text-sm font-extrabold tracking-tight shadow-sm ${i === 0 ? 'bg-ink text-signal-light' : 'bg-signal-light text-ink'}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3.5 w-3.5" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" /></svg>{role.company}</span>
        <h3 className="mt-3 font-display text-2xl font-bold">{role.title}</h3>
        <p className={`mt-1 text-xs ${i === 0 ? 'text-ink/75' : 'text-paper/50'}`}>{role.meta}</p>
        <p className={`mt-4 text-sm leading-7 ${i === 0 ? 'text-ink/75' : 'text-paper/65'}`}>{role.copy}</p>
      </li>)}</ol>
    </div></section>

    <section id="toolkit" className="scroll-mt-20 px-4 py-16 sm:px-5 sm:py-24"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.75fr_1.25fr]">
      <div className="lg:sticky lg:top-24 lg:self-start"><p className="eyebrow text-signal">The system stack</p><h2 className="section-title mt-3">Different tools. <span className="text-signal">One outcome.</span></h2><p className="mt-5 max-w-md text-slate">Technology is selected around the workflow, not the other way around. Each layer has one job and a clear interface.</p><p className="mt-6 font-mono text-[11px] uppercase tracking-[.14em] text-slate">{toolkit.reduce((n, [, items]) => n + items.length, 0)}+ tools across {toolkit.length} layers</p></div>
      <div className="grid items-start gap-3 sm:grid-cols-2">{toolkit.map(([title, items], i) => {
        const pill = `rounded-full border px-2.5 py-1 text-xs font-semibold ${i === 0 ? 'border-paper/20 text-paper/80' : 'border-stone text-ink/80'}`;
        const top = items.slice(0, 3), rest = items.slice(3);
        return <article key={title} tabIndex={0} aria-label={`${title}: ${items.join(', ')}`} className={`group relative cursor-default rounded-xl border p-4 outline-none transition duration-300 hover:z-10 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(14,15,26,.18)] focus:z-10 focus:scale-[1.03] focus:shadow-[0_20px_50px_rgba(14,15,26,.18)] ${i === 0 ? 'border-ink bg-ink text-paper' : 'border-stone bg-paper hover:border-signal/60'}`}>
          <div className="flex items-center justify-between gap-3"><h3 className="font-display text-base font-bold">{title}</h3><span className={`font-mono text-[10px] ${i === 0 ? 'text-signal-light' : 'text-signal'}`}>0{i + 1}</span></div>
          <ul className="mt-3 flex flex-wrap gap-1.5">{top.map(tool => <li key={tool} className={pill}>{tool}</li>)}{rest.length > 0 && <li className={`rounded-full px-2.5 py-1 text-xs font-bold transition-opacity group-hover:hidden group-focus:hidden ${i === 0 ? 'bg-signal-light text-ink' : 'bg-signal text-paper'}`}>+{rest.length} more</li>}</ul>
          {rest.length > 0 && <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-hover:grid-rows-[1fr] group-focus:grid-rows-[1fr]"><ul className="flex flex-wrap gap-1.5 overflow-hidden pt-0 opacity-0 transition-opacity duration-300 group-hover:pt-1.5 group-hover:opacity-100 group-focus:pt-1.5 group-focus:opacity-100">{rest.map(tool => <li key={tool} className={pill}>{tool}</li>)}</ul></div>}
        </article>;
      })}</div>
    </div></section>
  </>;
}
