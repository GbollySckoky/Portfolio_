import { useState, type FormEvent } from 'react'

const email = 'gbolahandevmail@gmail.com'

const fieldClass =
  'mt-2 w-full rounded-lg border border-current/25 bg-transparent px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const ContactInfo = () => {
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const body = new URLSearchParams({ 'form-name': 'contact' })
    new FormData(form).forEach((value, key) => body.append(key, String(value)))

    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!response.ok) throw new Error(`Form returned ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id='contact' aria-labelledby='contact-title' className='mx-auto w-full max-w-4xl scroll-mt-8 px-5 sm:px-8'>
      <h2 id='contact-title' className='text-2xl font-semibold tracking-tight'>Get in touch</h2>
      <p className='mt-3 leading-relaxed text-[var(--site-muted)]'>
        Have a role or a project in mind? Send a message here or email{' '}
        <a href={`mailto:${email}`} className='break-words text-[var(--site-text)] underline underline-offset-4'>
          {email}
        </a>
        .
      </p>

      <form onSubmit={handleSubmit} className='mt-6 grid gap-5 sm:grid-cols-2'>
        <div>
          <label htmlFor='name' className='text-sm font-medium'>Name</label>
          <input type='text' id='name' name='name' autoComplete='name' required className={fieldClass} />
        </div>
        <div>
          <label htmlFor='email' className='text-sm font-medium'>Email</label>
          <input type='email' id='email' name='email' autoComplete='email' required className={fieldClass} />
        </div>
        <div className='sm:col-span-2'>
          <label htmlFor='message' className='text-sm font-medium'>Message</label>
          <textarea id='message' name='message' rows={5} required className={fieldClass} />
        </div>
        {/* Honeypot: hidden from people, filled in by bots */}
        <input type='text' name='website' tabIndex={-1} autoComplete='off' aria-hidden='true' className='hidden' />
        <div className='flex flex-wrap items-center gap-4 sm:col-span-2'>
          <button
            type='submit'
            disabled={status === 'sending'}
            className='cursor-pointer rounded-lg bg-[var(--site-text)] px-5 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60'
          >
            <span className='text-[var(--site-bg)]'>{status === 'sending' ? 'Sending…' : 'Send message'}</span>
          </button>
          <p role='status' className='text-sm'>
            {status === 'sent' && 'Thanks! Your message has been sent.'}
            {status === 'error' && 'Your message could not be sent. Please email me instead.'}
          </p>
        </div>
      </form>
    </section>
  )
}

export default ContactInfo
