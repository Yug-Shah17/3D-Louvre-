'use client'

import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Minus, Plus } from 'lucide-react'
import Magnetic from '@/components/magnetic'
import { SplitReveal } from '@/components/split-reveal'

const TICKETS = [
  { id: 'regular', label: 'Regular', price: 5 },
  { id: 'exclusive', label: 'Exclusive', price: 8 },
  { id: 'vip', label: 'VIP', price: 12 },
] as const

type TicketType = (typeof TICKETS)[number]['id']
type FieldName = 'name' | 'email' | 'date' | 'visitors' | 'ticket'
type Errors = Partial<Record<FieldName, string>>

type FormValues = {
  name: string
  email: string
  date: string
  visitors: number
  ticket: TicketType | ''
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function VisitSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    date: '',
    visitors: 1,
    ticket: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [today, setToday] = useState('')
  const ids = useId()

  useEffect(() => {
    const d = new Date()
    const off = d.getTimezoneOffset()
    setToday(new Date(d.getTime() - off * 60_000).toISOString().slice(0, 10))
  }, [])

  const fieldId = (name: FieldName) => `${ids}-${name}`
  const errId = (name: FieldName) => `${ids}-${name}-error`

  const setField = <K extends keyof FormValues>(
    name: K,
    value: FormValues[K],
  ) => {
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  const changeVisitors = (next: number) => {
    setField('visitors', Math.min(10, Math.max(1, next)))
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.email.trim()) next.email = 'Please enter your email.'
    else if (!EMAIL_RE.test(values.email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!values.date) next.date = 'Please choose a date.'
    else if (values.date < today) next.date = 'Date cannot be in the past.'
    if (values.visitors < 1 || values.visitors > 10) {
      next.visitors = 'Choose between 1 and 10 visitors.'
    }
    if (!values.ticket) next.ticket = 'Please select a ticket type.'
    else {
      const ticket = TICKETS.find((option) => option.id === values.ticket)
      const calculatedTotal = ticket ? ticket.price * values.visitors : 0
      if (calculatedTotal <= 0) {
        next.ticket = 'Please select a valid ticket to calculate the total.'
      }
    }
    return next
  }

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSubmitted(true)
    }
  }

  const selectedTicket = TICKETS.find((ticket) => ticket.id === values.ticket)
  const total = selectedTicket ? selectedTicket.price * values.visitors : 0

  return (
    <section id="visit" className="relative z-10 bg-background">
      <div className="gold-hairline" aria-hidden="true" />

      <div className="mx-auto flex max-w-[560px] flex-col items-center px-6 py-28 text-center md:py-40">
        <SplitReveal
          as="h2"
          scroll
          className="mb-6 font-serif text-5xl leading-tight text-foreground text-balance md:text-6xl"
        >
          Book Your Visit
        </SplitReveal>
        <p className="mb-14 max-w-sm font-sans text-sm leading-relaxed text-foreground/55 text-pretty">
          Experience art like never before. Secure your passage to witness the timeless mastery of human history.
        </p>

        <form noValidate onSubmit={onSubmit} className="w-full text-left">
          <FloatingField
            id={fieldId('name')}
            errorId={errId('name')}
            label="Name"
            type="text"
            autoComplete="name"
            value={values.name}
            error={errors.name}
            onChange={(value) => setField('name', value)}
          />
          <FloatingField
            id={fieldId('email')}
            errorId={errId('email')}
            label="Email"
            type="email"
            autoComplete="email"
            value={values.email}
            error={errors.email}
            onChange={(value) => setField('email', value)}
          />
          <FloatingField
            id={fieldId('date')}
            errorId={errId('date')}
            label="Date of Visit"
            type="date"
            min={today || undefined}
            value={values.date}
            error={errors.date}
            onChange={(value) => setField('date', value)}
          />

          <div className="mb-9">
            <label
              htmlFor={fieldId('visitors')}
              className="mb-3 block font-sans text-[0.65rem] tracking-[0.2em] text-foreground/55 uppercase"
            >
              Number of Visitors
            </label>
            <div
              className={`flex h-14 items-center border ${
                errors.visitors ? 'border-[#d9603f]' : 'border-gold/30'
              }`}
            >
              <button
                type="button"
                aria-label="Decrease number of visitors"
                disabled={values.visitors <= 1}
                onClick={() => changeVisitors(values.visitors - 1)}
                className="flex h-full w-14 items-center justify-center text-foreground/55 transition-colors hover:bg-gold/10 hover:text-gold disabled:opacity-25"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <input
                id={fieldId('visitors')}
                type="number"
                min={1}
                max={10}
                value={values.visitors}
                aria-required="true"
                aria-invalid={!!errors.visitors}
                aria-describedby={errors.visitors ? errId('visitors') : undefined}
                onChange={(event) => changeVisitors(Number(event.target.value))}
                className="h-full min-w-0 flex-1 border-x border-gold/20 bg-transparent text-center font-serif text-xl text-foreground [appearance:textfield] focus-visible:ring-1 focus-visible:ring-gold focus-visible:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <button
                type="button"
                aria-label="Increase number of visitors"
                disabled={values.visitors >= 10}
                onClick={() => changeVisitors(values.visitors + 1)}
                className="flex h-full w-14 items-center justify-center text-foreground/55 transition-colors hover:bg-gold/10 hover:text-gold disabled:opacity-25"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {errors.visitors ? (
              <p
                id={errId('visitors')}
                role="alert"
                className="mt-2 font-sans text-xs text-[#d9603f]"
              >
                {errors.visitors}
              </p>
            ) : null}
          </div>

          <fieldset className="mb-9">
            <legend className="mb-3 font-sans text-[0.65rem] tracking-[0.2em] text-foreground/55 uppercase">
              Ticket Type
            </legend>
            <div
              role="radiogroup"
              aria-required="true"
              aria-invalid={!!errors.ticket}
              aria-describedby={errors.ticket ? errId('ticket') : undefined}
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {TICKETS.map((ticket) => {
                const selected = values.ticket === ticket.id
                return (
                  <Magnetic
                    key={ticket.id}
                    className="block h-full"
                    strength={8}
                  >
                    <motion.button
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setField('ticket', ticket.id)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className={`h-full min-h-24 w-full border px-4 py-5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                        selected
                          ? 'border-gold bg-gold/10'
                          : errors.ticket
                            ? 'border-[#d9603f]/70'
                            : 'border-gold/25 hover:border-gold/60'
                      }`}
                    >
                      <span className="block font-serif text-lg text-foreground">
                        {ticket.label}
                      </span>
                      <span className="mt-2 block font-sans text-[0.6rem] tracking-[0.12em] text-gold/70 uppercase">
                        €{ticket.price} per person
                      </span>
                    </motion.button>
                  </Magnetic>
                )
              })}
            </div>
            {errors.ticket ? (
              <p
                id={errId('ticket')}
                role="alert"
                className="mt-2 font-sans text-xs text-[#d9603f]"
              >
                {errors.ticket}
              </p>
            ) : null}
          </fieldset>

          <div
            className="mb-6 flex items-end justify-between border-y border-gold/20 py-5"
            aria-live="polite"
            aria-atomic="true"
          >
            <div>
              <span className="block font-sans text-[0.6rem] tracking-[0.2em] text-foreground/45 uppercase">
                Total Price
              </span>
              <span className="mt-2 block font-sans text-xs text-foreground/40">
                {selectedTicket
                  ? `${values.visitors} ${values.visitors === 1 ? 'visitor' : 'visitors'} · ${selectedTicket.label}`
                  : 'Select a ticket to calculate'}
              </span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${values.ticket}-${values.visitors}-${total}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl text-gold"
              >
                €{total}
              </motion.span>
            </AnimatePresence>
          </div>

          <Magnetic className="block w-full">
            <motion.button
              type="submit"
              disabled={submitted}
              aria-live="polite"
              initial={false}
              animate={{
                backgroundColor: submitted ? '#c9a86a' : 'rgba(201,168,106,0)',
                color: submitted ? '#0a0a0a' : '#f2ede4',
                borderColor: submitted ? '#c9a86a' : 'rgba(201,168,106,0.5)',
              }}
              whileHover={
                submitted
                  ? undefined
                  : {
                      backgroundColor: '#c9a86a',
                      color: '#0a0a0a',
                      borderColor: '#c9a86a',
                    }
              }
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="group mt-6 flex h-14 w-full items-center justify-center gap-3 border font-sans text-xs tracking-[0.3em] uppercase focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.span
                    key="done"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-4 w-4" strokeWidth={2} />
                    Request Received
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    Request Entry
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </Magnetic>
        </form>
      </div>
    </section>
  )
}

type FloatingFieldProps = {
  id: string
  errorId: string
  label: string
  type: string
  value: string
  error?: string
  onChange: (value: string) => void
  autoComplete?: string
  min?: string
}

function FloatingField({
  id,
  errorId,
  label,
  type,
  value,
  error,
  onChange,
  autoComplete,
  min,
}: FloatingFieldProps) {
  return (
    <div className="relative mb-9">
      <input
        id={id}
        type={type}
        value={value}
        min={min}
        autoComplete={autoComplete}
        placeholder=" "
        aria-required="true"
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`peer w-full rounded-sm border-b bg-transparent px-1 pt-5 pb-2 font-sans text-base text-foreground focus-visible:ring-1 focus-visible:ring-gold focus-visible:outline-none ${
          error ? 'border-b-[#d9603f]' : 'border-b-gold/30 focus:border-b-gold'
        } [color-scheme:dark]`}
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-1 origin-left font-sans transition-all duration-200 peer-focus:top-0 peer-focus:text-[0.65rem] peer-focus:tracking-[0.2em] peer-focus:text-gold peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[0.65rem] peer-[:not(:placeholder-shown)]:tracking-[0.2em] peer-[:not(:placeholder-shown)]:uppercase ${
          error ? 'top-0 text-[0.65rem] tracking-[0.2em] text-[#d9603f] uppercase' : 'top-5 text-base text-foreground/45'
        }`}
      >
        {label}
      </label>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 font-sans text-xs text-[#d9603f]"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}
