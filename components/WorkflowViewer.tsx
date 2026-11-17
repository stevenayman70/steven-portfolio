'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

const MIN = 0.1, MAX = 6;

// Pan / zoom / fullscreen viewer for an n8n canvas image.
export default function WorkflowViewer({ src, alt, title }: { src: string; alt: string; title: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [full, setFull] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; k: number } | null>(null);

  const fit = useCallback(() => {
    const s = stage.current, i = img.current;
    if (!s || !i || !i.naturalWidth) return;
    const k = Math.min(s.clientWidth / i.naturalWidth, s.clientHeight / i.naturalHeight) * 0.96;
    setView({ k, x: (s.clientWidth - i.naturalWidth * k) / 2, y: (s.clientHeight - i.naturalHeight * k) / 2 });
  }, []);

  // Zoom keeping the point (cx, cy) in stage coordinates fixed.
  const zoomAt = useCallback((factor: number, cx?: number, cy?: number) => {
    setView(v => {
      const s = stage.current;
      const px = cx ?? (s ? s.clientWidth / 2 : 0), py = cy ?? (s ? s.clientHeight / 2 : 0);
      const k = Math.min(MAX, Math.max(MIN, v.k * factor));
      return { k, x: px - ((px - v.x) * k) / v.k, y: py - ((py - v.y) * k) / v.k };
    });
  }, []);

  useEffect(() => { if (img.current?.complete) fit(); }, [fit]);

  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = s.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    };
    s.addEventListener('wheel', onWheel, { passive: false });
    return () => s.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  useEffect(() => {
    const onChange = () => { setFull(document.fullscreenElement === frame.current); setTimeout(fit, 60); };
    document.addEventListener('fullscreenchange', onChange);
    window.addEventListener('resize', fit);
    return () => { document.removeEventListener('fullscreenchange', onChange); window.removeEventListener('resize', fit); };
  }, [fit]);

  const onDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), k: view.k };
    }
  };
  const onMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = Array.from(pointers.current.values());
      const r = stage.current!.getBoundingClientRect();
      const target = pinch.current.k * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.current.dist);
      zoomAt(target / view.k, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
    } else if (pointers.current.size === 1) {
      setView(v => ({ ...v, x: v.x + e.clientX - prev.x, y: v.y + e.clientY - prev.y }));
    }
  };
  const onUp = (e: React.PointerEvent) => { pointers.current.delete(e.pointerId); if (pointers.current.size < 2) pinch.current = null; };

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else frame.current?.requestFullscreen?.().catch(() => setFull(f => !f));
  };

  const btn = 'grid h-9 min-w-9 place-items-center rounded-full border border-white/20 px-2.5 text-sm font-bold text-white/85 transition-colors hover:border-signal-light hover:text-signal-light';

  return <div ref={frame} className={`flex flex-col overflow-hidden bg-[#1c1d22] ${full ? 'fixed inset-0 z-[100]' : 'rounded-2xl border border-ink shadow-[0_24px_60px_rgba(14,15,26,.18)]'}`}>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
      <div className="flex min-w-0 items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff6d5a]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" /><span className="ml-3 truncate font-mono text-[11px] text-white/60">n8n · {title}</span></div>
      <div className="flex items-center gap-1.5" role="toolbar" aria-label="Canvas controls">
        <button type="button" className={btn} onClick={() => zoomAt(1 / 1.25)} aria-label="Zoom out">−</button>
        <span className="w-12 text-center font-mono text-[11px] text-white/70">{Math.round(view.k * 100)}%</span>
        <button type="button" className={btn} onClick={() => zoomAt(1.25)} aria-label="Zoom in">+</button>
        <button type="button" className={btn} onClick={fit} aria-label="Fit to screen">Fit</button>
        <button type="button" className={btn} onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'}>{full ? '✕' : '⛶'}</button>
      </div>
    </div>
    <div ref={stage} className={`relative cursor-grab touch-none select-none overflow-hidden active:cursor-grabbing ${full ? 'flex-1' : 'h-[70vh] min-h-[360px]'}`} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onDoubleClick={e => { const r = stage.current!.getBoundingClientRect(); zoomAt(1.6, e.clientX - r.left, e.clientY - r.top); }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} src={src} alt={alt} draggable={false} onLoad={fit} className="absolute left-0 top-0 max-w-none origin-top-left" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})` }} />
      <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 font-mono text-[10px] text-white/70">Drag to move · scroll or pinch to zoom · double-click to zoom in</p>
    </div>
  </div>;
}
