import { useEffect, useRef } from 'react'
import Photo from './Photo'
import { SectionTag, SplitHeading } from './ui'
import { gsap, prefersReduced } from '../lib/smooth'

const STEPS = [
  { year: '2013', title: 'Airtel Nigeria Certificate', desc: 'Telecom Retail and Issues Management, issued May 2013.', c: '#FF7138' },
  { year: '2013–2016', title: 'University of Port Harcourt', desc: 'Corporate Communication and Public Relations.', c: '#8057E8' },
]

export default function JourneyTimeline() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.j-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: '.j-wrap', start: 'top 70%', end: 'bottom 70%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.j-year').forEach((el) =>
        gsap.fromTo(el, { xPercent: -15, opacity: 0.1 }, { xPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 45%', scrub: true } }))
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="journey" ref={root} className="relative overflow-hidden bg-midnight py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionTag n="08" label="The Journey" color="#13A879" />
        <SplitHeading text="EVERY BUILDER HAS A STORY." className="max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)]" />

        <div className="j-wrap relative mt-20 grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative pl-8 md:pl-14">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-ivory/10" aria-hidden />
            <div className="j-line absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-ember via-violet to-emerald" aria-hidden />
            {[...STEPS].map((s) => (
              <div key={s.title} className="relative pb-20">
                <span className="absolute -left-[2.45rem] top-5 h-3 w-3 rounded-full md:-left-[4.1rem]" style={{ background: s.c, boxShadow: `0 0 20px ${s.c}` }} aria-hidden />
                <p className="j-year display text-[clamp(3rem,10vw,8rem)]" style={{ color: s.c }}>{s.year}</p>
                <h3 className="mt-2 text-2xl font-semibold md:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-md text-ivory/70">{s.desc}</p>
              </div>
            ))}
            <div className="relative rounded-3xl border border-dashed border-emerald/60 bg-emerald/5 p-8 md:p-10">
              <span className="absolute -left-[2.45rem] top-10 h-3 w-3 animate-pulse rounded-full bg-emerald md:-left-[4.1rem]" aria-hidden />
              <p className="eyebrow text-emerald">Today and onward</p>
              <h3 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">CONTINUOUS GROWTH</h3>
              <p className="editorial mt-4 max-w-lg text-xl text-ivory/85">From business development and real estate to workspaces, agriculture and media — a career defined by learning, building and widening the circle of opportunity.</p>
              <p className="mt-4 text-xs text-ivory/50">Employment dates and positions are shown only once they are verified.</p>
            </div>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Photo k="graduation" tone="#13A879" className="aspect-[3/4] rounded-[2rem]" position="center 30%" />
            <p className="eyebrow mt-4 text-ivory/50">Academic milestone</p>
          </div>
        </div>
      </div>
    </section>
  )
}

