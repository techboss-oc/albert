import { useEffect, useRef } from 'react'
import Photo from './Photo'
import { SplitHeading, SectionTag, Reveal, MaskReveal } from './ui'
import { REAL_ESTATE } from '../data/content'
import { gsap, prefersReduced } from '../lib/smooth'
import type { PhotoKey } from '../data/photos'
import { PHOTOS } from '../data/photos'

function TiltCard({ i, t, d, c, p }: { i: number; t: string; d: string; c: string; p: PhotoKey }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(10px)`
  }
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={() => { if (ref.current) ref.current.style.transform = '' }} data-hover
      className="group relative h-80 overflow-hidden rounded-3xl transition-transform duration-300 will-change-transform" style={{ boxShadow: `0 30px 60px -30px ${c}88` }}>
      <Photo k={p} tone={c} className="absolute inset-0 h-full w-full transition-transform duration-1000 group-hover:scale-110" />
      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, #10162Fee 10%, ${c}22 70%)` }} />
      <span className="absolute left-6 top-5 font-mono text-sm" style={{ color: c }}>0{i + 1}</span>
      <div className="absolute inset-x-0 bottom-0 p-6" style={{ transform: 'translateZ(30px)' }}>
        <h3 className="display text-2xl leading-none">{t}</h3>
        <p className="mt-2 max-h-0 overflow-hidden text-sm text-ivory/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:opacity-100">{d}</p>
      </div>
    </div>
  )
}

export default function RealEstateSection() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.to('.re-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('.re-hero-img', { clipPath: 'inset(12% 8% 12% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.re-hero', start: 'top 85%', end: 'center center', scrub: true } })
      gsap.fromTo('.re-word', { xPercent: 10 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="real-estate" ref={root} className="relative overflow-hidden bg-gradient-to-b from-[#0b1022] to-midnight py-28 md:py-40">
      {/* architectural skyline transition */}
      <svg className="absolute inset-x-0 top-0 h-16 w-full text-ivory md:h-24" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 0H1200V40H1120V70H1060V30H1000V60H940V10H880V50H800V20H740V70H660V35H600V65H520V15H460V55H380V25H300V70H220V40H160V60H80V30H0Z" />
      </svg>
      <div className="re-bg pointer-events-none absolute -right-40 top-1/3 h-[40rem] w-[40rem] rounded-full bg-ember/20 blur-[120px]" aria-hidden />
      <div className="re-word pointer-events-none absolute left-0 top-40 whitespace-nowrap display text-[22vw] text-ivory/[0.04]" aria-hidden>BILLIONSHOMZ PROPERTIES</div>

      <div className="relative mx-auto max-w-[1500px] px-5 pt-10 md:px-10">
        <SectionTag n="04" label="Real Estate & Property Development" />
        <SplitHeading text="BUILDING VALUE. CREATING OPPORTUNITIES." className="max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)]" />
        <Reveal className="mt-6 max-w-2xl text-ivory/75">BillionsHomz Properties is Albert's primary business association — a real estate business positioned around affordable luxury, property ownership and investment opportunities.</Reveal>

        <div className="re-hero relative mt-16 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="re-hero-img relative aspect-[16/10] overflow-hidden rounded-3xl">
            <Photo k="bhHero" eager tone="#FF7138" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-tr from-midnight/50 to-transparent" />
            <p className="editorial absolute bottom-6 left-6 right-6 text-2xl md:text-4xl">Land is where every legacy begins.</p>
          </div>
          <div className="grid gap-6">
            <MaskReveal from="left"><Photo k="atBillionsHomz" tone="#8057E8" className="aspect-[4/3] rounded-3xl md:h-full" position="center top" /></MaskReveal>
            <a href="#contact" className="flex items-center justify-between rounded-3xl bg-ember p-6 text-midnight transition hover:bg-ivory md:p-8">
              <span className="display text-2xl">Enquire about property</span><span aria-hidden className="text-3xl">↗</span>
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REAL_ESTATE.map((r, i) => <TiltCard key={r.t} i={i} t={r.t} d={r.d} c={r.c} p={r.p as PhotoKey} />)}
        </div>
        <p className="mt-8 text-xs text-ivory/50">Apart from the supplied flyers below, no project locations, sales figures or valuations are stated here. Imagery will be replaced with verified BillionsHomz photography as it is supplied.</p>

        <div className="mt-24">
          <p className="eyebrow text-ember">From BillionsHomz</p>
          <h3 className="display mt-3 text-[clamp(2rem,4.5vw,4rem)]">Featured offers</h3>
          <p className="mt-3 max-w-xl text-sm text-ivory/60">Promotional flyers supplied by BillionsHomz Properties. Prices, terms and availability shown are as printed on each flyer and may have changed — please confirm directly with BillionsHomz.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {(['bhFlyerA', 'bhFlyerB'] as PhotoKey[]).map((k) => (
              <MaskReveal key={k} from="left">
                <a href={PHOTOS[k].src} target="_blank" rel="noopener noreferrer" aria-label={`View full size: ${PHOTOS[k].label}`} data-hover
                  className="group block overflow-hidden rounded-3xl border border-ivory/15 bg-ivory/5 p-3 transition hover:border-ember">
                  <Photo k={k} tone="#FF7138" className="aspect-[4/5] w-full rounded-2xl bg-white/5" imgClassName="!object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
                </a>
              </MaskReveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <p className="eyebrow text-emerald">Billions Palm City</p>
          <h3 className="display mt-3 text-[clamp(2rem,4.5vw,4rem)]">Building value beyond the city.</h3>
          <p className="mt-3 max-w-xl text-sm text-ivory/60">Agricultural land and oil palm plantation development imagery supplied for Billions Palm City (also referenced publicly as Billions Farm City).</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(['fcAlbert', 'fcAerial', 'fcLand', 'fcHarvest'] as PhotoKey[]).map((k) => (
              <MaskReveal key={k} from="left">
                <a href={PHOTOS[k].src} target="_blank" rel="noopener noreferrer" aria-label={`View full size: ${PHOTOS[k].label}`} data-hover
                  className="group block overflow-hidden rounded-3xl border border-ivory/15 bg-ivory/5 p-2 transition hover:border-emerald">
                  <Photo k={k} tone="#13A879" className="aspect-square w-full rounded-2xl bg-white/5" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
                </a>
              </MaskReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

