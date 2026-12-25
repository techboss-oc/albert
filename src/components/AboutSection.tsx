import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Photo from './Photo'
import { Reveal, SplitHeading, MaskReveal, SectionTag } from './ui'
import { GraduationCap, Award } from 'lucide-react'

const INTERESTS = ['Real estate development', 'Business development', 'Financial analysis', 'Strategic management', 'Entrepreneurship', 'Leadership', 'Business growth']

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const ty = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-ivory py-28 text-midnight md:py-40">
      <div className="absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-violet/15 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-[1500px] gap-14 px-5 md:px-10 lg:grid-cols-[5fr_6fr] lg:gap-24">
        <div className="relative">
          <MaskReveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-3xl">
              <motion.div style={{ y, scale: 1.15 }} className="absolute inset-0">
                <Photo k="aboutPortrait" tone="#8057E8" className="h-full w-full" position="center top" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/50 to-transparent" />
            </div>
          </MaskReveal>
          <motion.div style={{ y: ty }} className="absolute -bottom-8 -right-2 hidden w-44 overflow-hidden rounded-2xl border-4 border-ivory shadow-2xl md:block lg:-right-12">
            <Photo k="casualPortrait" tone="#FF7138" className="aspect-[3/4] w-full" position="center top" />
          </motion.div>
          <div className="absolute -left-3 top-10 rotate-[-90deg] origin-left eyebrow text-midnight/50 hidden md:block">Port Harcourt · Rivers State</div>
        </div>

        <div className="flex flex-col justify-center">
          <SectionTag n="02" label="About Albert" />
          <SplitHeading text="THE MIND BEHIND THE BUSINESSES." className="text-[clamp(2.6rem,6.2vw,6rem)]" />
          <Reveal delay={0.1} className="editorial mt-10 text-2xl leading-snug text-violet md:text-3xl">
            Some people chase one opportunity. Albert builds the structure that lets many of them stand.
          </Reveal>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/85 md:text-lg">
            <Reveal delay={0.15}><p>Albert Chiemele Olugu is a Nigerian entrepreneur and business executive based in Port Harcourt, Rivers State. He is most closely associated with real estate through <strong>BillionsHomz Properties</strong>, and his work spans business development and strategic management.</p></Reveal>
            <Reveal delay={0.2}><p>Publicly, his name is linked with a range of ventures — from coworking at WorkBooth to agricultural land at Billions Farm City and the Business Lens consulting and podcast platform. These associations were reported in a public GOTNI leadership introduction; each venture has its own ownership and structure.</p></Reveal>
            <Reveal delay={0.25}><p>What connects them is a way of thinking: opportunities are only as strong as the systems, people and long-term discipline behind them.</p></Reveal>
          </div>

          <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2" >
            {INTERESTS.map((t, i) => (
              <span key={t} className="rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider" style={{ borderColor: ['#FF7138', '#8057E8', '#13A879'][i % 3], color: '#10162F' }}>{t}</span>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-midnight p-6 text-ivory">
              <GraduationCap className="mb-3 text-ember" aria-hidden />
              <p className="eyebrow text-ivory/60">Education · 2013–2016</p>
              <p className="mt-2 text-lg font-semibold">University of Port Harcourt</p>
              <p className="text-sm text-ivory/70">Corporate Communication and Public Relations</p>
            </div>
            <div className="rounded-2xl bg-midnight p-6 text-ivory">
              <Award className="mb-3 text-emerald" aria-hidden />
              <p className="eyebrow text-ivory/60">Certificate · May 2013</p>
              <p className="mt-2 text-lg font-semibold">Airtel Nigeria</p>
              <p className="text-sm text-ivory/70">Telecom Retail and Issues Management</p>
            </div>
          </Reveal>
          <p className="mt-4 text-xs text-charcoal/60">Source: public LinkedIn profile.</p>
        </div>
      </div>
    </section>
  )
}

