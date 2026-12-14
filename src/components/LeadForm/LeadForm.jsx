import React, { useId, useState } from 'react'
import styles from './LeadForm.module.css'

/**
 * Public lead-capture form shared by the homepage footer section and the
 * contact page. Posts to the anonymous `/api/leads` endpoint (honeypot +
 * per-IP rate limit live server-side); see tuyaopen-be LEADS-API.md.
 */
const LEAD_ENDPOINT = 'https://bjffnzljqd.execute-api.ap-southeast-2.amazonaws.com/api/leads'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FIELD_LIMITS = { name: 100, company: 200, email: 200, phone: 50, content: 5000 }

const INITIAL_VALUES = {
  name: '',
  company: '',
  email: '',
  phone: '',
  intent: '',
  content: '',
  website: '',
}

const ERROR_BY_CODE = {
  invalid_name: 'invalid_name',
  invalid_email: 'invalid_email',
  invalid_intent: 'invalid_intent',
  field_too_long: 'field_too_long',
  rate_limited: 'rate_limited',
  not_configured: 'not_configured',
  invalid_payload: 'server',
}

export default function LeadForm({ copy, idPrefix = 'lead' }) {
  const uid = useId()
  const fieldId = (name) => `${idPrefix}-${name}-${uid}`
  const [values, setValues] = useState(INITIAL_VALUES)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const setValue = (name) => (event) => {
    setValues((current) => ({ ...current, [name]: event.target.value }))
  }

  const resetForm = () => {
    setValues(INITIAL_VALUES)
    setError('')
    setDone(false)
  }

  const submit = async (event) => {
    event.preventDefault()
    const name = values.name.trim()
    const email = values.email.trim()
    const intent = values.intent
    if (!name) return setError(copy.errors.name)
    if (!EMAIL_PATTERN.test(email)) return setError(copy.errors.email)
    if (!intent) return setError(copy.errors.intent)

    setSubmitting(true)
    setError('')
    try {
      const response = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name,
          company: values.company.trim(),
          email,
          phone: values.phone.trim(),
          intent,
          content: values.content.trim(),
          website: values.website,
        }),
      })
      let payload = null
      try {
        payload = await response.json()
      } catch (e) {
        /* a non-JSON body means the gateway itself answered */
      }
      if (response.ok) {
        setDone(true)
        return
      }
      const key = ERROR_BY_CODE[payload && payload.error]
      setError(copy.errors[key || 'server'])
    } catch (e) {
      setError(copy.errors.network)
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className={styles.panel} role="status">
        <div className={styles.doneIcon} aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className={styles.doneTitle}>{copy.doneTitle}</h3>
        <p className={styles.doneBody}>{copy.doneBody}</p>
        <button type="button" className={styles.again} onClick={resetForm}>
          {copy.doneAgain}
        </button>
      </div>
    )
  }

  return (
    <form className={styles.panel} onSubmit={submit} noValidate>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={fieldId('name')}>
            {copy.fields.name} <span className={styles.required} aria-hidden>*</span>
          </label>
          <input
            id={fieldId('name')}
            className={styles.input}
            value={values.name}
            onChange={setValue('name')}
            maxLength={FIELD_LIMITS.name}
            autoComplete="name"
            required
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={fieldId('company')}>
            {copy.fields.company} <span className={styles.optional}>{copy.fields.optional}</span>
          </label>
          <input
            id={fieldId('company')}
            className={styles.input}
            value={values.company}
            onChange={setValue('company')}
            maxLength={FIELD_LIMITS.company}
            autoComplete="organization"
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={fieldId('email')}>
            {copy.fields.email} <span className={styles.required} aria-hidden>*</span>
          </label>
          <input
            id={fieldId('email')}
            className={styles.input}
            type="email"
            value={values.email}
            onChange={setValue('email')}
            maxLength={FIELD_LIMITS.email}
            autoComplete="email"
            required
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={fieldId('phone')}>
            {copy.fields.phone} <span className={styles.optional}>{copy.fields.optional}</span>
          </label>
          <input
            id={fieldId('phone')}
            className={styles.input}
            type="tel"
            value={values.phone}
            onChange={setValue('phone')}
            maxLength={FIELD_LIMITS.phone}
            autoComplete="tel"
          />
        </div>
        <div className={styles.fieldFull}>
          <label className={styles.label} htmlFor={fieldId('intent')}>
            {copy.fields.intent} <span className={styles.required} aria-hidden>*</span>
          </label>
          <div className={styles.selectWrap}>
            <select
              id={fieldId('intent')}
              className={styles.select}
              value={values.intent}
              onChange={setValue('intent')}
              required
            >
              <option value="" disabled>
                {copy.fields.intent}
              </option>
              {copy.intents.map((intent) => (
                <option key={intent.value} value={intent.value}>
                  {intent.label}
                </option>
              ))}
            </select>
            <svg className={styles.selectArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
        <div className={styles.fieldFull}>
          <label className={styles.label} htmlFor={fieldId('content')}>
            {copy.fields.content} <span className={styles.optional}>{copy.fields.optional}</span>
          </label>
          <textarea
            id={fieldId('content')}
            className={styles.textarea}
            value={values.content}
            onChange={setValue('content')}
            maxLength={FIELD_LIMITS.content}
            placeholder={copy.fields.contentPlaceholder}
            rows={4}
          />
        </div>
      </div>

      {/* Honeypot — real people never see or fill this. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={fieldId('website')}>Website</label>
        <input
          id={fieldId('website')}
          value={values.website}
          onChange={setValue('website')}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className={styles.error} role="alert" aria-live="polite">
        {error}
      </p>

      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={submitting}>
          {submitting ? copy.submitting : copy.submit}
          {submitting ? null : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </button>
        <p className={styles.privacy}>{copy.privacy}</p>
      </div>
    </form>
  )
}
