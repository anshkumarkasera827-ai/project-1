import { useState } from 'react';
import StatusMark from './react-bits/StatusMark.jsx';

export default function ContactForm({ compact = false }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | running | done | failed
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();
    const nextErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    } else if (trimmedMsg.length < 5) {
      nextErrors.message = 'Please write a short message (at least 5 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('failed');
      setFeedback(nextErrors.name || nextErrors.email || nextErrors.message);
      return;
    }

    setErrors({});
    setStatus('running');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMsg
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not save your feedback.');
      }
      setStatus('done');
      setFeedback(data.message || 'Thank you! Your feedback has been saved.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('failed');
      setFeedback(err instanceof Error ? err.message : 'Unable to submit right now.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={compact ? undefined : { marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}
    >
      {compact ? (
        <>
          <div className="contact-fields">
            <input
              type="text"
              className={`contact-input${errors.name ? ' input-error' : ''}`}
              placeholder="Your Name"
              aria-label="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              className={`contact-input${errors.email ? ' input-error' : ''}`}
              placeholder="Your Email"
              aria-label="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="contact-msg-row">
            <input
              type="text"
              className={`contact-input${errors.message ? ' input-error' : ''}`}
              placeholder="Your message or feedback..."
              aria-label="Your message or feedback"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button
              type="submit"
              className="btn-primary"
              style={{ height: 46, padding: '0 22px' }}
              disabled={status === 'running'}
            >
              {status === 'running' ? 'Sending...' : 'Send'}
            </button>
          </div>
        </>
      ) : (
        <>
          <input
            type="text"
            className={`contact-input${errors.name ? ' input-error' : ''}`}
            placeholder="Your Full Name"
            aria-label="Your Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            className={`contact-input${errors.email ? ' input-error' : ''}`}
            placeholder="Your Email Address"
            aria-label="Your Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            className={`contact-input${errors.message ? ' input-error' : ''}`}
            style={{ height: 120, padding: '12px 14px', resize: 'vertical' }}
            placeholder="Write your message or feedback..."
            aria-label="Your message or feedback"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button
            type="submit"
            className="btn-primary"
            style={{ height: 48, alignSelf: 'flex-start', padding: '0 28px' }}
            disabled={status === 'running'}
          >
            {status === 'running' ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </>
      )}

      <div
        className={`contact-feedback-note${status === 'failed' ? ' is-error' : ''}`}
        aria-live="polite"
        style={{ display: 'flex', alignItems: 'center', gap: 8 }}
      >
        {status !== 'idle' && (
          <StatusMark
            status={status === 'running' ? 'running' : status === 'done' ? 'done' : 'failed'}
            size={16}
            fontSize={13.5}
            strike={false}
            label={feedback || (status === 'running' ? 'Saving feedback...' : '')}
            doneColor="#15803d"
            errorColor="#dc2626"
          />
        )}
      </div>
    </form>
  );
}
