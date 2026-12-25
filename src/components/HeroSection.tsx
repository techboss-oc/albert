import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import GradientField from './GradientField'
import Photo from './Photo'
import { MagneticButton } from './ui'
import { gsap, prefersReduced } from '../lib/smooth'

export default function HeroSection({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 18 }), sy = useSpring(my, { stiffness: 80, damping: 18 })
  const rotY = useTransform(sx, [-1, 1], [-9, 9]), rotX = useTransform(sy, [-1, 1], [7, -7])
  const fx = useTransform(sx, [-1, 1], [-26, 26]), fy = useTransform(sy, [-1, 1], [-18, 18])
  const bx = useTransform(sx, [-1, 1], [22, -22]), by = useTransform(sy, [-1, 1], [14, -14])

  useEffect(() => {
    if (!ready || !root.current) return
    const ctx = gsap.context(() => {
      if (prefersReduced()) { gsap.set('.h-line,.h-fade,.h-portrait,.h-float', { clearProps: 'all' }); return }
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo('.h-portrait', { clipPath: 'inset(100% 0 0 0)', scale: 1.15 }, { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.6 })
        .fromTo('.h-line', { yPercent: 115, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.14 }, '-=1.1')
        .fromTo('.h-float', { opacity: 0, scale: 0.6, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 1.1, stagger: 0.15 }, '-=0.9')
        .fromTo('.h-fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, '-=0.8')
      gsap.to('.h-float', { y: '+=14', duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.5, from: 'random' }, delay: 2.5 })
    }, root)
    return () => ctx.revert()
  }, [ready])

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  const Line = ({ t, cls = '' }: { t: string; cls?: string }) => (
    <span className="block overflow-hidden pb-[0.06em]"><span className={`h-line block ${cls}`}>{t}</span></span>
  )

  return (
    <section id="top" ref={root} onPointerMove={onMove} className="grain relative isolate min-h-[100svh] overflow-hidden bg-gradient-to-br from-midnight via-[#1a1f4a] to-[#2a1b55] gradient-drift">
      <GradientField className="-z-10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_70%_50%,#FF713826,transparent)]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-between px-5 pb-10 pt-24 md:px-10 md:pb-12 md:pt-28">
        {/* Top meta bar */}
        <div className="h-fade flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow text-ivory/75">Port Harcourt · Nigeria</p>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald/40 bg-emerald/15 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-emerald backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden />
            Built to build
          </span>
        </div>

        {/* Main 2-column hero composition (zero overlap) */}
        <div className="my-auto grid items-center gap-12 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-16">
          {/* Left: Typography, role, tagline & actions */}
          <div className="relative z-20 order-2 flex flex-col items-start lg:order-1">
            <h1
              className="display text-[clamp(3.3rem,10.5vw,7.4rem)] leading-[0.88] tracking-[-0.04em] lg:text-[clamp(4.4rem,6.8vw,7.8rem)]"
              aria-label="Albert Chiemele Olugu"
            >
              <span aria-hidden>
                <Line t="ALBERT" cls="text-ivory" />
                <Line t="CHIEMELE" cls="text-ember" />
                <Line t="OLUGU." cls="bg-gradient-to-r from-ivory via-emerald to-violet bg-clip-text text-transparent" />
              </span>
            </h1>

            <div className="h-fade mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-ember" aria-hidden />
              <p className="eyebrow text-ember">Entrepreneur. Strategist. Business Builder.</p>
            </div>

            <p className="h-fade editorial mt-4 max-w-xl text-xl leading-snug text-ivory/90 md:text-2xl">
              Building businesses, exploring opportunities and creating value across industries.
            </p>

            <div className="h-fade mt-8 flex flex-wrap gap-3">
              <MagneticButton to="about">Explore my journey <ArrowDownRight className="h-4 w-4" /></MagneticButton>
              <MagneticButton to="contact" variant="ghost">Let's connect</MagneticButton>
            </div>
          </div>

          {/* Right: 3D portrait stack with edge-tucked floating accents */}
          <div className="relative z-10 order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative w-[min(80vw,390px)] md:w-[min(46vw,430px)] lg:w-[min(36vw,460px)]" style={{ perspective: 1200 }}>
              <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="relative">
                <motion.div style={{ x: bx, y: by, translateZ: -55 }} className="absolute -inset-3 rounded-[2rem] border border-ember/50 md:-inset-4" aria-hidden />
                <motion.div style={{ x: fx, y: fy, translateZ: -25 }} className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-gradient-to-br from-violet to-ember opacity-70 blur-[2px]" aria-hidden />
                <div className="h-portrait relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50">
                  <Photo k="heroPortrait" eager tone="#FF7138" className="h-full w-full" position="center top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/65 via-transparent to-violet/10" />
                </div>
              </motion.div>

              {/* Floating photographic accents anchored cleanly outside the face & text */}
              <motion.div style={{ x: fx, y: fy }} className="h-float absolute -left-8 top-6 z-20 hidden h-28 w-24 overflow-hidden rounded-2xl border border-ivory/25 shadow-xl sm:block lg:-left-14 lg:h-32 lg:w-28">
                <Photo k="floatA" tone="#8057E8" className="h-full w-full" />
              </motion.div>
              <motion.div style={{ x: bx, y: by }} className="h-float absolute -bottom-5 -right-4 z-20 hidden h-24 w-36 overflow-hidden rounded-2xl border border-ivory/25 shadow-xl sm:block lg:-right-6 lg:h-28 lg:w-40">
                <Photo k="wbCowork" tone="#8057E8" className="h-full w-full" />
              </motion.div>
              <motion.div style={{ x: bx, y: by }} className="h-float absolute -right-4 top-10 z-20 h-20 w-16 overflow-hidden rounded-xl border border-ivory/25 shadow-xl sm:hidden">
                <Photo k="floatB" tone="#13A879" className="h-full w-full" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Subtle bottom spacer bar for balance */}
        <div className="h-fade hidden items-center justify-between border-t border-ivory/10 pt-5 text-[0.68rem] uppercase tracking-[0.22em] text-ivory/50 md:flex">
          <span>One vision. Multiple industries.</span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  )
}
