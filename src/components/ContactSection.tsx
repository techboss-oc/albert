import { useState } from 'react'
import { Send, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Linkedin, Facebook } from './Brand'
import { SectionTag, SplitHeading, Reveal, MagneticButton } from './ui'
import { LINKS } from '../data/content'

// Configure the backend: set VITE_CONTACT_ENDPOINT (e.g. a Formspree URL) or deploy /api/contact.php (included).
const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '/api/contact.php'
const TYPES = ['General enquiry', 'Business inquiry', 'Real estate / property', 'WorkBooth / workspace', 'Speaking / event', 'Partnership']

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [errMsg, setErrMsg] = useState('')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>
    const er: Errors = {}
    if (!d.name?.trim() || d.name.trim().length < 2) er.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email || '')) er.email = 'Please enter a valid email address.'
    if (!d.message?.trim() || d.message.trim().length < 10) er.message = 'Please write at least a short message (10+ characters).'
    setErrors(er)
    if (Object.keys(er).length) return
    if (d.website) return // honeypot
    setStatus('sending'); setErrMsg('')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setStatus('ok'); form.reset()
    } catch (err) {
      setStatus('error')
      setErrMsg('Your message could not be sent right now. The contact backend may not be configured yet — please reach out via LinkedIn in the meantime.')
      console.warn('[contact]', err)
    }
  }

  const field = 'w-full rounded-xl border border-ivory/20 bg-midnight/50 px-4 py-3.5 text-ivory placeholder:text-ivory/40 transition focus:border-ember focus:outline-none'

  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-[#1a1f4a] via-midnight to-midnight py-28 md:py-40">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-emerald/20 blur-[120px]" aria-hidden />
      <div className="relative mx-auto grid max-w-[1500px] gap-16 px-5 md:px-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionTag n="10" label="Contact & Collaboration" />
          <SplitHeading text="HAVE AN IDEA? LET'S BUILD SOMETHING MEANINGFUL." className="text-[clamp(2.4rem,5.6vw,5.2rem)]" />
          <Reveal className="mt-8 max-w-lg text-lg text-ivory/75">Whether it's a business inquiry, a property conversation, a partnership or a speaking invitation — send a note. Every idea deserves a proper conversation.</Reveal>
          <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <MagneticButton href={LINKS.linkedin}><Linkedin className="h-4 w-4" /> LinkedIn</MagneticButton>
            <MagneticButton href={LINKS.billionshomz} variant="ghost"><Facebook className="h-4 w-4" /> BillionsHomz on Facebook</MagneticButton>
          </Reveal>
          <p className="mt-6 text-xs text-ivory/50">Based in Port Harcourt, Rivers State, Nigeria.</p>
        </div>

        <Reveal>
          <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl border border-ivory/15 bg-ivory/[0.04] p-6 backdrop-blur md:p-10" aria-describedby="form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="eyebrow mb-2 block !text-[0.65rem] text-ivory/70">Name *</label>
                <input id="name" name="name" autoComplete="name" className={field} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                {errors.name && <p id="e-name" className="mt-1 text-xs text-ember">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="eyebrow mb-2 block !text-[0.65rem] text-ivory/70">Email *</label>
                <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
                {errors.email && <p id="e-email" className="mt-1 text-xs text-ember">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="type" className="eyebrow mb-2 block !text-[0.65rem] text-ivory/70">Inquiry type</label>
              <select id="type" name="type" className={field} defaultValue={TYPES[1]}>{TYPES.map((t) => <option key={t} className="bg-midnight">{t}</option>)}</select>
            </div>
            <div>
              <label htmlFor="message" className="eyebrow mb-2 block !text-[0.65rem] text-ivory/70">Message *</label>
              <textarea id="message" name="message" rows={5} className={field} placeholder="Tell me about your idea…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} />
              {errors.message && <p id="e-message" className="mt-1 text-xs text-ember">{errors.message}</p>}
            </div>
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <MagneticButton type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>Send message <Send className="h-4 w-4" /></>}
            </MagneticButton>
            <div id="form-status" role="status" aria-live="polite">
              {status === 'ok' && <p className="flex items-center gap-2 text-sm text-emerald"><CheckCircle2 className="h-4 w-4" /> Thank you — your message has been sent.</p>}
              {status === 'error' && <p className="flex items-start gap-2 text-sm text-ember"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {errMsg}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
