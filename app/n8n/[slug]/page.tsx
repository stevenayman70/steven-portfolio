import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import PortfolioHeader from '@/components/PortfolioHeader';
import WorkflowViewer from '@/components/WorkflowViewer';
import { n8nWorkflows } from '@/lib/n8n-workflows';
import { contact } from '@/lib/portfolio-content';

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return n8nWorkflows.map(w => ({ slug: w.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const wf = n8nWorkflows.find(w => w.slug === slug);
  if (!wf) return { title: 'Not Found' };
  return { title: `${wf.title} — n8n workflow by Steven Tawfik`, description: wf.summary };
}

export default async function WorkflowPage(props: Props) {
  const { slug } = await props.params;
  const index = n8nWorkflows.findIndex(w => w.slug === slug);
  if (index < 0) notFound();
  const wf = n8nWorkflows[index];
  const next = n8nWorkflows[(index + 1) % n8nWorkflows.length];

  return <>
    <PortfolioHeader />
    <main>
      <section className="px-4 pb-10 pt-10 sm:px-5 sm:pt-14"><div className="mx-auto max-w-6xl">
        <Link href="/#n8n-automation" className="inline-flex min-h-11 items-center text-sm font-bold text-slate hover:text-signal">← All n8n workflows</Link>
        <p className="eyebrow mt-6 text-signal">n8n workflow · {wf.client}</p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-.045em] sm:text-6xl">{wf.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate">{wf.summary}</p>
        <dl className="mt-8 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-stone bg-stone">
          {[['Nodes', String(wf.nodes)], ['Triggers', String(wf.triggers)], ['Channels', String(wf.channels.length)]].map(([k, v]) => <div key={k} className="bg-paper p-4"><dt className="eyebrow">{k}</dt><dd className="mt-1 font-display text-2xl font-extrabold">{v}</dd></div>)}
        </dl>
        <div className="mt-5 flex flex-wrap gap-2">{wf.channels.map(c => <span key={c} className="rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper">{c}</span>)}</div>
      </div></section>

      <section className="px-4 sm:px-5" aria-label="Workflow canvas"><div className="mx-auto max-w-6xl">
        <WorkflowViewer src={wf.image} alt={`n8n canvas of the ${wf.title} workflow`} title={wf.title} />
        <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate"><span>Rendered from the workflow’s real nodes and connections. Solid lines are the data flow; dashed purple lines connect the AI agent to its model, memory and tools.</span><a href={wf.image} target="_blank" rel="noreferrer" className="font-bold text-signal hover:underline">Open image in a new tab ↗</a></p>
      </div></section>

      <section className="px-4 py-16 sm:px-5 sm:py-20"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow text-signal">The problem</p>
          <p className="mt-4 font-display text-2xl font-bold leading-snug">{wf.problem}</p>
          <p className="eyebrow mt-10 text-signal">Highlights</p>
          <ul className="mt-4 space-y-2">{wf.highlights.map(h => <li key={h} className="flex items-start gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-signal" /><span className="font-semibold">{h}</span></li>)}</ul>
          <p className="eyebrow mt-10 text-signal">Built with</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">{wf.tools.map(t => <li key={t} className="rounded-full border border-stone px-2.5 py-1 text-xs font-semibold text-ink/80">{t}</li>)}</ul>
        </div>
        <div>
          <p className="eyebrow text-signal">How it works</p>
          <ol className="mt-4 space-y-4">{wf.steps.map((s, i) => <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-4 rounded-xl border border-stone bg-paper p-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-mono text-xs text-signal-light">{String(i + 1).padStart(2, '0')}</span>
            <div><h2 className="font-display text-lg font-bold">{s.title}</h2><p className="mt-1.5 text-sm leading-7 text-slate">{s.body}</p></div>
          </li>)}</ol>
        </div>
      </div></section>

      <section className="bg-ink px-4 py-14 text-paper sm:px-5"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <div><p className="eyebrow text-signal-light">Next workflow</p><Link href={`/n8n/${next.slug}`} className="mt-3 block font-display text-3xl font-extrabold tracking-tight hover:text-signal-light">{next.title} →</Link></div>
        <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 w-fit items-center rounded-full bg-signal-light px-6 py-3 font-bold text-ink transition-transform hover:-translate-y-0.5">Build one for my business</a>
      </div></section>
    </main>
  </>;
}
