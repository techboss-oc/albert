import { useEffect, useRef, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Photo from './Photo'
import { SectionTag, SplitHeading } from './ui'
import { GALLERY } from '../data/content'
import { PHOTOS } from '../data/photos'
import { gsap } from '../lib/smooth'

const CATS = ['All', 'Portraits', 'Business', 'Events', 'Property', 'WorkBooth']

function Lightbox({ items, index, setIndex, onClose }: { items: typeof GALLERY; index: number; setIndex: (n: number) => void; onClose: () => void }) {
  const it = items[index]
  const next = useCallback((d: number) => setIndex((index + d + items.length) % items.length), [index, items.length, setIndex])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') next(1); if (e.key === 'ArrowLeft') next(-1) }
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [next, onClose])
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={it.cap} className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight/95 p-4 backdrop-blur-lg"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button onClick={onClose} className="absolute right-5 top-5 rounded-full border border-ivory/30 p-3 hover:bg-ivory/10" aria-label="Close"><X /></button>
      <button onClick={(e) => { e.stopPropagation(); next(-1) }} className="absolute left-3 top-1/2 rounded-full border border-ivory/30 p-3 hover:bg-ivory/10 md:left-8" aria-label="Previous photo"><ChevronLeft /></button>
      <button onClick={(e) => { e.stopPropagation(); next(1) }} className="absolute right-3 top-1/2 rounded-full border border-ivory/30 p-3 hover:bg-ivory/10 md:right-8" aria-label="Next photo"><ChevronRight /></button>
      <AnimatePresence mode="wait">
        <motion.figure key={index} className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.94, filter: 'blur(12px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }} transition={{ duration: 0.4 }}>
          <Photo k={it.p} eager className="aspect-[4/3] max-h-[78vh] w-full rounded-2xl" imgClassName="!object-contain" />
          <figcaption className="mt-4 flex items-center justify-between text-sm"><span className="editorial text-lg">{it.cap}</span><span className="eyebrow text-ember">{index + 1} / {items.length}</span></figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>
  )
}

export default function VisualArchive() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState<number | null>(null)
  const items = GALLERY.filter((g) => cat === 'All' || g.cat === cat)
  const strip = useRef<HTMLDivElement>(null)
  const dragging = useRef({ on: false, x: 0, s: 0 })

  const distort = (el: SVGFEDisplacementMapElement | null, to: number) => el && gsap.to(el, { attr: { scale: to }, duration: 0.6, ease: 'power2.out' })
  const filt = useRef<SVGFEDisplacementMapElement>(null)
  const [hov, setHov] = useState<number | null>(null)

  return (
    <section id="archive" className="relative overflow-hidden bg-charcoal py-28 md:py-40">
      <svg width="0" height="0" aria-hidden className="absolute">
        <filter id="liquid"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" result="n" /><feDisplacementMap ref={filt} in="SourceGraphic" in2="n" scale="0" /></filter>
      </svg>
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionTag n="09" label="Visual Archive" color="#FF7138" />
        <SplitHeading text="MOMENTS. MOVEMENT. MILESTONES." className="max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)]" />
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter photographs">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-widest transition ${cat === c ? 'border-ember bg-ember text-midnight' : 'border-ivory/30 hover:border-ivory'}`}>{c}</button>
          ))}
        </div>

        <motion.div layout className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button layout key={g.p} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.6, delay: (i % 6) * 0.05 }}
                onClick={() => setOpen(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setHov(i); distort(filt.current, 40) } }} onPointerLeave={() => { distort(filt.current, 0); setHov(null) }}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl text-left" aria-label={`Open photo: ${g.cap}`} data-hover>
                <Photo k={g.p} tone={['#FF7138', '#8057E8', '#13A879'][i % 3]} className={`${g.h} w-full ${hov === i ? '[filter:url(#liquid)]' : ''}`} imgClassName="transition-transform duration-[1200ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute bottom-4 left-4 right-4 translate-y-4 text-sm opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"><span className="eyebrow block !text-[0.6rem] text-ember">{g.cat}</span>{g.cap}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="mt-20">
        <p className="eyebrow mb-5 px-5 text-ivory/60 md:px-10">Drag or swipe →</p>
        <div ref={strip} className="no-scrollbar flex cursor-grab gap-4 overflow-x-auto px-5 active:cursor-grabbing md:px-10" tabIndex={0} role="region" aria-label="Horizontal photo strip"
          onPointerDown={(e) => { dragging.current = { on: true, x: e.clientX, s: strip.current!.scrollLeft } }}
          onPointerMove={(e) => { if (dragging.current.on && e.pointerType === 'mouse') strip.current!.scrollLeft = dragging.current.s - (e.clientX - dragging.current.x) }}
          onPointerUp={() => (dragging.current.on = false)} onPointerLeave={() => (dragging.current.on = false)}>
          {GALLERY.map((g, i) => (
            <button key={g.p} onClick={() => { setCat('All'); setOpen(GALLERY.indexOf(g)) }} className="group relative h-72 w-56 shrink-0 overflow-hidden rounded-2xl md:h-96 md:w-72" aria-label={`Open photo: ${g.cap}`}>
              <Photo k={g.p} tone={['#8057E8', '#13A879', '#FF7138'][i % 3]} className="h-full w-full" imgClassName="transition-transform duration-1000 group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight p-4 text-left text-xs">{g.cap}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox items={cat === 'All' ? GALLERY : items} index={Math.min(open, (cat === 'All' ? GALLERY : items).length - 1)} setIndex={setOpen} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}
