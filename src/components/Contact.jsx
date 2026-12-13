import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Mail, MapPin, Github, Linkedin, Clock, CheckCircle2, Send, Loader2 } from 'lucide-react'
import { personalInfo, socials } from '../data/portfolioData'
import SectionHeading from './UI/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion'

const contactCards = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: socials.email },
  { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
  { icon: Linkedin, label: 'LinkedIn', value: personalInfo.name, href: socials.linkedin },
  { icon: Github, label: 'GitHub', value: '@Dawar30', href: socials.github },
]

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()
  const [sent, setSent] = useState(false)

  const onSubmit = async (data) => {
    /**
     * EmailJS integration point.
     * 1. npm i @emailjs/browser
     * 2. import emailjs from '@emailjs/browser'
     * 3. await emailjs.send(SERVICE_ID, TEMPLATE_ID, data, PUBLIC_KEY)
     * For now we simulate a successful send.
     */
    await new Promise((r) => setTimeout(r, 900))
    console.log('Contact form submission:', data)
    setSent(true)
    reset()
    setTimeout(() => setSent(false), 5000)
  }

  const inputBase =
    'w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-accent focus:bg-white/[0.07] outline-none'

  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <SectionHeading
          eyebrow="Get in touch"
          title="Interested in working together?"
          subtitle="Have a project, role, or idea in mind? My inbox is always open."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact info */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-4"
          >
            <motion.div variants={fadeUp} className="rounded-2xl glass p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                </span>
                <div>
                  <p className="font-semibold text-white">{personalInfo.availability}</p>
                  <p className="text-xs text-slate-400">{personalInfo.responseTime}</p>
                </div>
              </div>
            </motion.div>

            {contactCards.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-light">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="truncate font-medium text-white">{value}</p>
                  </div>
                </div>
              )
              return (
                <motion.div key={label} variants={fadeUp}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-2xl glass p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="rounded-2xl glass p-5">{inner}</div>
                  )}
                </motion.div>
              )
            })}
          </motion.div>

          {/* Form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl glass p-6 sm:p-8"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm text-slate-300">
                  Name
                </label>
                <input
                  id="name"
                  className={`${inputBase} ${errors.name ? 'border-red-500/60' : 'border-white/10'}`}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className={`${inputBase} ${errors.email ? 'border-red-500/60' : 'border-white/10'}`}
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                  })}
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-1.5 block text-sm text-slate-300">
                Subject
              </label>
              <input
                id="subject"
                className={`${inputBase} ${errors.subject ? 'border-red-500/60' : 'border-white/10'}`}
                placeholder="What's this about?"
                aria-invalid={!!errors.subject}
                {...register('subject', { required: 'Subject is required' })}
              />
              {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>}
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-sm text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className={`${inputBase} resize-none ${errors.message ? 'border-red-500/60' : 'border-white/10'}`}
                placeholder="Tell me a little about your project or opportunity..."
                aria-invalid={!!errors.message}
                {...register('message', {
                  required: 'Message is required',
                  minLength: { value: 10, message: 'A little more detail, please' },
                })}
              />
              {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || sent}
              className="btn-primary mt-6 w-full disabled:opacity-70"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={18} /> Message sent!
                </>
              ) : isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </button>

            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex items-center justify-center gap-2 text-sm text-emerald-400"
              >
                <CheckCircle2 size={15} /> Thanks! I&apos;ll get back to you shortly.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
