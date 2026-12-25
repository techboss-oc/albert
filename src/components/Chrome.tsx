import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data/content'
import { scrollToId, gsap, prefersReduced } from '../lib/smooth'

export function Preloader({ onDone }: { onDone: () => void }) {
  const wrap = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const o = { v: 0 }
    const reduced = prefersReduced()
    const tl = gsap.timeline({ onComplete: onDone })
    tl.to(o, { v: 100, duration: reduced ? 0.2 : 2, ease: 'power2.inOut', onUpdate: () => {
      if (num.current) num.current.textContent = String(Math.round(o.v)).padStart(3, '0')
      if (bar.current) bar.current.style.transform = `scaleX(${o.v / 100})`
    } })
    if (!reduced) {
      tl.to('.pl-mono', { yPercent: -110, duration: 0.6, ease: 'power3.in' }, '+=0.1')
        .to('.pl-panel', { yPercent: -100, duration: 1, ease: 'power4.inOut', stagger: 0.08 }, '<0.1')
    } else tl.set(wrap.current, { display: 'none' })
    return () => { tl.kill() }
  }, [onDone])

  return (
    <div ref={wrap} className="fixed inset-0 z-[100]" role="status" aria-label="Loading">
      {[0, 1, 2].map((i) => (
        <div key={i} className="pl-panel absolute inset-y-0 bg-midnight" style={{ left: `${i * 33.34}%`, width: '33.4%', background: ['#10162F', '#171e3d', '#10162F'][i] }} />
      ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
        <div className="overflow-hidden"><div className="pl-mono display text-[clamp(3rem,12vw,8rem)] bg-gradient-to-r from-ember via-violet to-emerald bg-clip-text text-transparent">A·C·O</div></div>
        <div className="pl-mono h-px w-48 overflow-hidden bg-ivory/15"><div ref={bar} className="h-full origin-left bg-ember" style={{ transform: 'scaleX(0)' }} /></div>
        <span className="pl-mono eyebrow font-mono text-ivory/60"><span ref={num}>000</span> / 100</span>
      </div>
    </div>
  )
}

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`
    }
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return <div className="fixed left-0 right-0 top-0 z-[70] h-[3px] bg-transparent"><div ref={ref} className="h-full origin-left bg-gradient-to-r from-ember via-violet to-emerald" style={{ transform: 'scaleX(0)' }} /></div>
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (prefersReduced() || !matchMedia('(pointer: fine)').matches) return
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.1 }), yd = gsap.quickTo(dot.current, 'y', { duration: 0.1 })
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' }), yr = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e: PointerEvent) => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY) }
    const over = (e: Event) => {
      const t = (e.target as HTMLElement).closest('a,button,[data-hover]')
      gsap.to(ring.current, { scale: t ? 1.9 : 1, duration: 0.3 })
    }
    addEventListener('pointermove', move); addEventListener('pointerover', over)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerover', over) }
  }, [])
  return (
    <div className="cursor-fx pointer-events-none fixed left-0 top-0 z-[90] hidden md:block" aria-hidden>
      <div ref={ring} className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-ember/70 mix-blend-difference" />
      <div ref={dot} className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-ember" />
    </div>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    const on = () => setScrolled(scrollY > 40)
    on(); addEventListener('scroll', on, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', on) }
  }, [])

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), open ? 350 : 0) }

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${scrolled ? 'bg-midnight/70 py-3 backdrop-blur-xl' : 'py-6'}`}>
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10" aria-label="Primary">
          <button onClick={() => scrollToId('top')} className="display text-lg tracking-tight" aria-label="Albert Chiemele Olugu — back to top">
            A<span className="text-ember">.</span>C<span className="text-violet">.</span>O
          </button>
          <ul className="hidden items-center gap-7 xl:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <button onClick={() => go(n.id)} className={`eyebrow !text-[0.68rem] transition-colors hover:text-ember ${active === n.id ? 'text-ember' : 'text-ivory/70'}`} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
          <button className="xl:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="fixed inset-0 z-[55] flex flex-col justify-center bg-midnight px-8 xl:hidden"
            initial={{ clipPath: 'circle(0% at 95% 4%)' }} animate={{ clipPath: 'circle(150% at 95% 4%)' }} exit={{ clipPath: 'circle(0% at 95% 4%)' }} transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}>
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.05 }}>
                  <button onClick={() => go(n.id)} className="display text-[clamp(2rem,9vw,3.2rem)] text-ivory hover:text-ember">{n.label}</button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

