import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { consultant, specialisms } from '../content'
import './Enquiry.css'

export default function Enquiry({ topic = 'General enquiry', message = '', onClose }) {
  const dialog = useRef(null)
  const [copyState, setCopyState] = useState('')

  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])

  function draft() {
    const data = new FormData(dialog.current.querySelector('form'))
    const sender = [data.get('name'), data.get('mill')].map(s => s.trim()).filter(Boolean).join('\n')
    return {
      subject: 'GIC | ' + data.get('topic'),
      body: `Hello Sanjay,\n\n${data.get('message').trim()}\n\nRegards,\n${sender}`,
    }
  }

  function openMail(event) {
    event.preventDefault()
    const { subject, body } = draft()
    window.location.href = `mailto:${consultant.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  async function copyDraft() {
    const { subject, body } = draft()
    try {
      await navigator.clipboard.writeText(`To: ${consultant.email}\nSubject: ${subject}\n\n${body}`)
      setCopyState('Copied')
    } catch {
      setCopyState('Select the text in your message to copy it manually.')
    }
  }

  return (
    <dialog className="enquiry" ref={dialog} aria-labelledby="dialog-title"
      onCancel={onClose} onClick={e => { if (e.target === dialog.current) onClose() }}>
      <form onSubmit={openMail} onChange={() => setCopyState('')}>
        <button className="round-button dismiss" type="button" onClick={onClose} aria-label="Close enquiry"><X /></button>
        <div className="eyebrow">Get in touch</div>
        <h2 id="dialog-title">Talk to <em>Sanjay.</em></h2>
        <p>This prepares a draft in your email app for <a href={`mailto:${consultant.email}`}>{consultant.email}</a>. You can review it before sending.</p>
        <div className="sender-fields">
          <label>Your name<input name="name" autoComplete="name" required maxLength={70} pattern=".*\S.*" /></label>
          <label>Mill or company <span>(optional)</span><input name="mill" autoComplete="organization" maxLength={80} /></label>
        </div>
        <label>Area of interest
          <select name="topic" defaultValue={topic}>
            <option>General enquiry</option>
            {specialisms.map(({ title }) => <option key={title}>{title}</option>)}
          </select>
        </label>
        <label>Your message
          <textarea name="message" rows={5} required maxLength={850} defaultValue={message}
            placeholder="What’s happening at the mill, and what would you like to improve?" />
        </label>
        <div className="draft-actions">
          <button className="button">Open email draft <ArrowUpRight size={18} /></button>
          <button type="button" onClick={copyDraft} aria-live="polite">
            {copyState === 'Copied' ? <><Check size={17} /> Copied</> : <><Copy size={17} /> Copy draft</>}
          </button>
        </div>
        {copyState && copyState !== 'Copied' && <p role="alert">{copyState}</p>}
      </form>
    </dialog>
  )
}
