import { useEffect, useRef } from 'react'
import Photo from './Photo'
import { LINKS, NAV } from '../data/content'
import { gsap, prefersReduced, scrollToId } from '../lib/smooth'
import { ArrowUp } from 'lucide-react'
import { Linkedin, Facebook } from './Brand'

export function FinalSection() {
  const root = useRef<HTMLElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = cv.current!, ctx2 = c.getContext('2d'); if (!ctx2) return
    const reduced = prefersReduced()
    const cols = ['#FF7138', '#8057E8', '#13A879']
    let w = 0, h = 0, raf = 0, visible = true
    const mobile = matchMedia('(max-width:768px)').matches
    const pts = Array.from({ length: mobile ? 26 : 56 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.0004, vy: (Math.random() - 0.5) * 0.0004, c: cols[Math.floor(Math.random() * 3)] }))
    const resize = () => { w = c.width = c.clientWidth; h = c.height = c.clientHeight }
    const draw = () => {
      ctx2.clearRect(0, 0, w, h)
      pts.forEach((p, i) => {
        if (!reduced) { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1 }
        ctx2.fillStyle = p.c; ctx2.globalAlpha = 0.8; ctx2.beginPath(); ctx2.arc(p.x * w, p.y * h, 2, 0, 7); ctx2.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot((p.x - q.x) * w, (p.y - q.y) * h)
          if (d < 150) { ctx2.globalAlpha = (1 - d / 150) * 0.35; ctx2.strokeStyle = p.c; ctx2.beginPath(); ctx2.moveTo(p.x * w, p.y * h); ctx2.lineTo(q.x * w, q.y * h); ctx2.stroke() }
        }
      })
    }
    const loop = () => { raf = requestAnimationFrame(loop); if (visible && !document.hidden) draw() }
    resize(); addEventListener('resize', resize)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(c)
    if (reduced) draw(); else loop()
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize) }
  }, [])

  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.fin-portrait', { yPercent: 12, scale: 0.92 }, { yPercent: -4, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true } })
      gsap.from('.fin-line', { yPercent: 110, stagger: 0.15, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: '.fin-text', start: 'top 75%' } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="final" className="grain relative isolate flex min-h-[110svh] items-end overflow-hidden bg-gradient-to-b from-midnight via-[#1f1550] to-[#3b1f6e] gradient-drift">
      <canvas ref={cv} className="absolute inset-0 -z-10 h-full w-full" aria-hidden />
      <div className="fin-portrait absolute inset-x-0 bottom-0 top-[6%] mx-auto w-[min(130vw,1100px)] [mask-image:linear-gradient(to_top,transparent_0%,black_28%,black_85%,transparent)]">
        <Photo k="closingPortrait" tone="#FF7138" className="h-full w-full bg-transparent" position="center top" imgClassName="!object-contain !object-bottom" />
      </div>
      <div className="fin-text relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-20 pt-[60svh] md:px-10">
        <h2 className="display text-[clamp(2.2rem,7.5vw,7.5rem)] leading-[0.9]">
          <span className="block overflow-hidden"><span className="fin-line block">THE VISION IS BIGGER</span></span>
          <span className="block overflow-hidden"><span className="fin-line block text-ember">THAN ONE BUSINESS.</span></span>
        </h2>
        <p className="editorial mt-6 text-[clamp(1.4rem,3vw,2.6rem)]">The mindset is built for more.</p>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="display text-xl md:text-3xl">Albert Chiemele Olugu.</p>
            <p className="eyebrow mt-2 text-emerald">Entrepreneur. Strategist. Builder.</p>
          </div>
          <button onClick={() => scrollToId('contact')} className="rounded-full bg-ember px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-midnight transition hover:bg-ivory">Start a conversation</button>
        </div>
      </div>
    </section>
  )
}

export function FooterSection() {
  return (
    <footer className="relative bg-midnight px-5 pb-10 pt-16 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="display text-[clamp(2rem,5vw,4rem)] bg-gradient-to-r from-ember via-violet to-emerald bg-clip-text text-transparent">Albert Chiemele Olugu</p>
            <p className="editorial mt-3 text-xl text-ivory/70">Building businesses. Creating opportunities. Shaping ideas into enterprises.</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4 text-ivory/50">Explore</p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {NAV.map((n) => <li key={n.id}><button onClick={() => scrollToId(n.id)} className="hover:text-ember">{n.label}</button></li>)}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4 text-ivory/50">Connect</p>
            <div className="flex gap-3">
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Albert on LinkedIn" className="rounded-full border border-ivory/30 p-3 hover:border-ember hover:text-ember"><Linkedin className="h-5 w-5" /></a>
              <a href={LINKS.billionshomz} target="_blank" rel="noopener noreferrer" aria-label="BillionsHomz Properties on Facebook" className="rounded-full border border-ivory/30 p-3 hover:border-ember hover:text-ember"><Facebook className="h-5 w-5" /></a>
              <button onClick={() => scrollToId('top')} aria-label="Back to top" className="rounded-full border border-ivory/30 p-3 hover:border-ember hover:text-ember"><ArrowUp className="h-5 w-5" /></button>
            </div>
            <p className="mt-4 text-sm text-ivory/60">Port Harcourt, Rivers State, Nigeria</p>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:flex-row">
          <p>© {new Date().getFullYear()} Albert Chiemele Olugu. All rights reserved.</p>
          <p>Business associations are publicly reported and do not state ownership. Photographs remain the property of their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
