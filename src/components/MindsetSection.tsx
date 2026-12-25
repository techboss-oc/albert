import { useState } from 'react'
import { motion } from 'framer-motion'
import { Quote, ExternalLink } from 'lucide-react'
import { SectionTag, SplitHeading, Reveal } from './ui'
import { INSIGHTS, LINKS } from '../data/content'

export default function MindsetSection() {
  const [on, setOn] = useState(0)
  const colors = ['#FF7138', '#8057E8', '#13A879']
  return (
    <section id="mindset" className="relative overflow-hidden bg-gradient-to-br from-violet via-[#4b32a6] to-midnight py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionTag n="06" label="The Mindset" color="#F8F7F3" />
        <SplitHeading text="THE THINKING BEHIND THE BUILDING." className="max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)]" />

        <Reveal className="relative mt-16 max-w-4xl">
          <Quote className="absolute -left-2 -top-10 h-16 w-16 text-ember/60 md:-left-14" aria-hidden />
          <blockquote>
            <p className="editorial text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.15]">“Every founder has two choices: chase the spotlight or build the structure.”</p>
            <footer className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ivory/80">
              <span className="eyebrow">Albert Chiemele Olugu — LinkedIn post</span>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ember underline-offset-4 hover:underline">View profile <ExternalLink className="h-3.5 w-3.5" aria-hidden /></a>
            </footer>
          </blockquote>
        </Reveal>

        <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative hidden lg:block">
            <div className="sticky top-32 rounded-3xl border border-ivory/20 bg-midnight/40 p-10 backdrop-blur">
              <p className="eyebrow text-ivory/60">Theme {INSIGHTS[on].n}</p>
              <motion.h3 key={on} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="display mt-4 text-6xl" style={{ color: colors[on % 3] }}>{INSIGHTS[on].t}</motion.h3>
              <motion.p key={'p' + on} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="editorial mt-6 text-2xl text-ivory/90">{INSIGHTS[on].d}</motion.p>
              <p className="mt-8 text-xs text-ivory/50">Editorial reflections inspired by themes in Albert's public LinkedIn writing on structure, systems and sustainable growth. They are not direct quotations.</p>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {INSIGHTS.map((it, i) => (
              <li key={it.n}>
                <button onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-pressed={on === i}
                  className="group h-full w-full rounded-2xl border border-ivory/15 p-6 text-left transition hover:border-ember hover:bg-midnight/40 aria-pressed:border-ember aria-pressed:bg-midnight/40">
                  <span className="font-mono text-xs text-ivory/50">{it.n}</span>
                  <h3 className="display mt-2 text-2xl">{it.t}</h3>
                  <p className="mt-2 text-sm text-ivory/75 lg:hidden">{it.d}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-xs text-ivory/60 lg:hidden">Editorial reflections on themes in Albert's public writing — not direct quotations.</p>
      </div>
    </section>
  )
}

