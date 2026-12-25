import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Photo from './Photo'
import { SplitHeading, SectionTag, Reveal } from './ui'
import { VENTURES, type Venture } from '../data/content'
import { PHOTOS } from '../data/photos'

export function BusinessCard({ v }: { v: Venture }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1000px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return (
    <motion.article key={v.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      className="relative grid overflow-hidden rounded-3xl md:grid-cols-[1.1fr_1fr]" style={{ background: `linear-gradient(135deg, ${v.color}22, #10162F 70%)`, border: `1px solid ${v.color}55` }}>
      {/* colour wipe connecting ventures */}
      <motion.div className="pointer-events-none absolute inset-0 z-20" style={{ background: v.color }} initial={{ x: '0%' }} animate={{ x: '101%' }} transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }} aria-hidden />
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="relative min-h-[18rem] transition-transform duration-200 md:min-h-[30rem]" data-hover>
        <Photo k={v.photo} tone={v.color} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent" />
        {v.pending && <span className="absolute left-4 top-4 rounded-full bg-midnight/80 px-3 py-1 text-[0.6rem] uppercase tracking-widest text-ivory/80">Temporary placeholder visual</span>}
        {v.phrase && <p className="editorial absolute bottom-6 left-6 right-6 text-2xl text-ivory md:text-3xl">{v.phrase}</p>}
      </div>
      <div className="relative flex flex-col justify-center gap-5 p-7 md:p-12">
        <span className="eyebrow" style={{ color: v.color }}>{v.kind}</span>
        <h3 className="display text-[clamp(2rem,4.2vw,3.6rem)]">{v.name}</h3>
        <p className="leading-relaxed text-ivory/80">{v.blurb}</p>
        <ul className="flex flex-wrap gap-2">
          {v.tags.map((t) => <li key={t} className="rounded-full border px-3 py-1.5 text-[0.7rem] uppercase tracking-wider" style={{ borderColor: v.color + '88' }}>{t}</li>)}
        </ul>
        <p className="text-xs text-ivory/50">Publicly associated with Albert Chiemele Olugu. Ownership structure not stated.</p>
      </div>
    </motion.article>
  )
}

export default function BusinessEcosystem() {
  const [active, setActive] = useState(VENTURES[0].id)
  const v = VENTURES.find((x) => x.id === active)!
  const center = { x: 50, y: 48 }
  const nodes = VENTURES.filter((n) => n.id !== 'business-lens')
  const lens = VENTURES.find((n) => n.id === 'business-lens')!
  const all = [...nodes, lens]

  useEffect(() => { /* preload the next photos lightly */ all.forEach((n) => { const i = new Image(); i.src = PHOTOS[n.photo].src }) }, [])

  const pos = (n: Venture) => n.id === 'business-lens' ? { x: 50, y: 50 } : { x: n.x, y: n.y > 50 ? n.y - 6 : n.y + 4 }

  return (
    <section id="ecosystem" className="relative overflow-hidden bg-midnight py-28 md:py-40">
      <div className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(50% 40% at 50% 30%, ${v.color}55, transparent)`, transition: 'background 1s' }} aria-hidden />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionTag n="03" label="The Entrepreneurial Ecosystem" color="#8057E8" />
        <SplitHeading text="NOT JUST ONE BUSINESS. A WORLD OF POSSIBILITIES." className="max-w-5xl text-[clamp(2.4rem,6vw,5.6rem)]" />
        <Reveal className="mt-6 max-w-2xl text-ivory/70">Six ventures and platforms publicly associated with Albert. Select a node to explore how each connects to the whole.</Reveal>

        {/* Ecosystem graph */}
        <div className="relative mx-auto my-14 aspect-square w-full max-w-[44rem] md:aspect-[16/10] md:max-w-5xl" role="tablist" aria-label="Business ventures">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {nodes.map((n, i) => {
              const p = pos(n)
              return (
                <g key={n.id}>
                  <line x1={center.x + 2} y1={center.y} x2={p.x} y2={p.y} stroke={n.color} strokeOpacity={active === n.id ? 0.95 : 0.3} strokeWidth="0.35" strokeDasharray="2 2" className="link-flow" vectorEffect="non-scaling-stroke" style={{ strokeWidth: active === n.id ? 2 : 1 }} />
                  {nodes[i + 1] && (() => { const q = pos(nodes[i + 1]); return <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#F8F7F3" strokeOpacity="0.1" vectorEffect="non-scaling-stroke" /> })()}
                </g>
              )
            })}
          </svg>
          {all.map((n) => {
            const p = pos(n); const on = active === n.id
            return (
              <motion.button key={n.id} role="tab" aria-selected={on} aria-controls="venture-panel" onClick={() => setActive(n.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full text-center" style={{ left: `${p.x}%`, top: `${p.y}%` }}
                animate={{ y: [0, -8, 0] }} transition={{ duration: 4 + (n.x % 3), repeat: Infinity, ease: 'easeInOut' }} whileHover={{ scale: 1.08 }}>
                {on && <span className="pulse-ring absolute inset-0 rounded-full" style={{ background: n.color }} aria-hidden />}
                <span className="relative flex items-center justify-center rounded-full px-3 py-3 text-[0.62rem] font-bold uppercase leading-tight tracking-wide transition-all sm:px-5 sm:py-5 sm:text-xs md:text-sm"
                  style={{ background: on ? n.color : '#10162F', color: on ? '#10162F' : '#F8F7F3', border: `2px solid ${n.color}`, minWidth: n.id === 'business-lens' ? '7.5rem' : '5.5rem', boxShadow: on ? `0 0 50px ${n.color}88` : 'none' }}>
                  {n.short}
                </span>
              </motion.button>
            )
          })}
          <div className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 text-center" aria-hidden>
            <div className="display text-3xl text-ivory/10 sm:text-5xl md:text-7xl">ACO</div>
          </div>
        </div>

        <div id="venture-panel" role="tabpanel" className="relative">
          <AnimatePresence mode="wait"><BusinessCard v={v} key={v.id} /></AnimatePresence>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-ivory/50">These ventures are publicly associated with Albert in a GOTNI leadership introduction. This site does not state ownership percentages or describe any of them as wholly owned subsidiaries.</p>
      </div>
    </section>
  )
}

