import { useEffect, useRef, useState } from 'react'
import './FeedbackForm.css'

const initialForm = {
  name: '',
  email: '',
  feedback: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function FeedbackForm() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [reviewData, setReviewData] = useState(null)
  const reviewDialogRef = useRef(null)

  useEffect(() => {
    if (reviewData && reviewDialogRef.current && !reviewDialogRef.current.open) {
      reviewDialogRef.current.showModal()
    }
  }, [reviewData])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
    setStatus({ type: '', message: '' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleaned = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      feedback: formData.feedback.trim(),
    }
    const nextErrors = {}

    if (!cleaned.name) {
      nextErrors.name = 'Enter your full name.'
    }

    if (!cleaned.email) {
      nextErrors.email = 'Enter your email address.'
    } else if (!emailPattern.test(cleaned.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!cleaned.feedback) {
      nextErrors.feedback = 'Enter a feedback message.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before continuing.',
      })
      return
    }

    setStatus({ type: '', message: '' })
    setReviewData(cleaned)
  }

  const handleConfirm = () => {
    setFormData({ ...initialForm })
    setErrors({})
    setReviewData(null)
    reviewDialogRef.current?.close()
    setStatus({
      type: 'success',
      message: `Thank you, ${reviewData.name}. This was a frontend demo; your feedback was not sent or stored.`,
    })
  }

  return (
    <div className="feedback-page">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Feedback Desk home">
          feedback<span>desk</span>
        </a>
        <span className="demo-badge">Frontend demo</span>
      </header>

      <main className="feedback-main" id="top">
        <div className="page-intro">
          <p className="eyebrow">YOUR VOICE MATTERS</p>
          <h1>Help us do better.</h1>
          <p className="intro-copy">
            A thoughtful note can make a real difference. Tell us what you think.
          </p>
        </div>

        <form
          className="feedback-form"
          onSubmit={handleSubmit}
          aria-labelledby="feedback-form-title"
          noValidate
        >
          <div className="form-heading">
            <h2 id="feedback-form-title">Share your feedback</h2>
            <p>All fields are required.</p>
          </div>

          <div className="field-group">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Alex Morgan"
              required
              value={formData.name}
              onChange={handleChange}
              maxLength={80}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <span className="field-error" id="name-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={handleChange}
              maxLength={254}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <span className="field-error" id="email-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="feedback">Feedback message</label>
            <textarea
              id="feedback"
              name="feedback"
              placeholder="What would you like us to know?"
              required
              value={formData.feedback}
              onChange={handleChange}
              rows={5}
              maxLength={2000}
              aria-invalid={Boolean(errors.feedback)}
              aria-describedby={
                errors.feedback ? 'feedback-error' : 'feedback-hint'
              }
            />
            {errors.feedback ? (
              <span className="field-error" id="feedback-error">
                {errors.feedback}
              </span>
            ) : (
              <span className="field-hint" id="feedback-hint">
                Please don&apos;t include sensitive personal information.
              </span>
            )}
          </div>

          <button className="submit-button" type="submit">
            Review feedback
            <span aria-hidden="true">→</span>
          </button>

          {status.message && (
            <p
              className={`form-status ${status.type}`}
              role={status.type === 'error' ? 'alert' : 'status'}
            >
              {status.message}
            </p>
          )}

          <p className="privacy-note">
            This is a frontend-only demo. Nothing is sent to or stored by a
            server.
          </p>
        </form>

        <footer className="page-footer">
          <span>Thanks for taking the time to write.</span>
        </footer>
      </main>

      <dialog
        className="review-dialog"
        ref={reviewDialogRef}
        aria-labelledby="review-title"
        aria-describedby="review-description"
        onClose={() => setReviewData(null)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            reviewDialogRef.current?.close()
          }
        }}
      >
        {reviewData && (
          <>
            <p className="eyebrow">ONE LAST LOOK</p>
            <h2 id="review-title">Review your feedback</h2>
            <p className="dialog-description" id="review-description">
              Check the details below. Confirming only completes this local demo;
              nothing will be sent or saved.
            </p>
            <dl className="review-details">
              <div>
                <dt>Full name</dt>
                <dd>{reviewData.name}</dd>
              </div>
              <div>
                <dt>Email address</dt>
                <dd>{reviewData.email}</dd>
              </div>
              <div>
                <dt>Feedback message</dt>
                <dd>{reviewData.feedback}</dd>
              </div>
            </dl>
            <div className="dialog-actions">
              <button
                className="cancel-button"
                type="button"
                onClick={() => reviewDialogRef.current?.close()}
              >
                Go back
              </button>
              <button
                className="submit-button confirm-button"
                type="button"
                onClick={handleConfirm}
              >
                Confirm
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  )
}

export default FeedbackForm
