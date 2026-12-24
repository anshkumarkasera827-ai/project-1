import { useEffect, useRef, useState } from 'react';
import SignalOrb from './react-bits/SignalOrb.jsx';
import StatusMark from './react-bits/StatusMark.jsx';
import { SERVICES } from '../data/services.js';
import { askDocuEaseAI } from '../utils/ai.js';

export default function ChatWidget({
  variant = 'home',
  selectedState,
  selectedDistrict
}) {
  const isFull = variant === 'page';
  const [lang, setLang] = useState('en');
  const [input, setInput] = useState('');
  const [orbState, setOrbState] = useState('idle');
  const [requestStatus, setRequestStatus] = useState(null); // null | 'running' | 'done' | 'failed'
  const [messages, setMessages] = useState(() =>
    isFull
      ? [
          {
            id: 1,
            role: 'bot',
            text: 'Namaste! Ask me about Caste Certificate, Income Certificate, Domicile, PAN Card, Aadhaar Update, Passport, Ayushman Card, or estimated fees in Hindi or English.'
          }
        ]
      : [
          { id: 1, role: 'user', text: 'What documents are needed for a caste certificate?' },
          {
            id: 2,
            role: 'bot',
            text: 'To apply for a Caste Certificate, you will need: proof of residence, Aadhaar ID, a photograph, and a signed self-declaration. You can apply via your state e-District portal or nearest Jan Seva Kendra.',
            serviceSlug: 'caste-certificate'
          }
        ]
  );

  const listRef = useRef(null);
  const speakTimerRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, requestStatus]);

  useEffect(() => () => {
    if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
  }, []);

  async function sendQuestion(rawQuestion) {
    const q = rawQuestion.trim();
    if (!q || requestStatus === 'running') return;

    if (speakTimerRef.current) clearTimeout(speakTimerRef.current);

    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', text: q }]);
    setOrbState('thinking');
    setRequestStatus('running');

    try {
      const result = await askDocuEaseAI({
        question: q,
        lang,
        selectedState,
        selectedDistrict
      });
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'bot',
          text: result.reply,
          serviceSlug: result.serviceSlug
        }
      ]);
      setOrbState('speaking');
      setRequestStatus('done');
      speakTimerRef.current = setTimeout(() => setOrbState('idle'), 1800);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'bot',
          text: error instanceof Error ? error.message : 'Unable to get an AI response right now.',
          isError: true
        }
      ]);
      setOrbState('idle');
      setRequestStatus('failed');
    }
  }

  const suggestions = isFull
    ? [
        'Caste certificate kaise banwaye?',
        'Income certificate ke liye kya documents chahiye?',
        'PAN card apply kaise karein?',
        'How to check Ayushman card eligibility?'
      ]
    : [
        'How to apply for a PAN card?',
        'What is the fee for income certificate?',
        'How long does passport processing take?'
      ];

  return (
    <div className="chat-panel" style={isFull ? { maxWidth: 860, margin: '0 auto' } : undefined}>
      <div className="chat-header">
        <div className="chat-header-left">
          <SignalOrb
            state={orbState}
            size={42}
            color="#2563eb"
            highlight="#60a5fa"
            followPointer={false}
            ariaLabel={`DocuEase AI assistant ${orbState}`}
          />
          <div>
            <div className="chat-bot-name">{isFull ? 'DocuEase AI Assistant' : 'DocuEase AI'}</div>
            <div className="chat-bot-sub" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>{isFull ? 'Simple Hindi & English Public Service Guide' : 'Government Services Assistant'}</span>
              {requestStatus && (
                <StatusMark
                  status={requestStatus}
                  size={15}
                  fontSize={12}
                  strike={false}
                  label={requestStatus === 'running' ? 'Thinking' : requestStatus === 'done' ? 'Ready' : 'Retry'}
                  doneColor="#16a34a"
                  errorColor="#dc2626"
                />
              )}
            </div>
          </div>
        </div>

        {isFull ? (
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`lang-chip${lang === 'en' ? ' is-hindi' : ''}`}
              onClick={() => setLang('en')}
            >
              English
            </button>
            <button
              type="button"
              className={`lang-chip${lang === 'hi' ? ' is-hindi' : ''}`}
              onClick={() => setLang('hi')}
            >
              हिंदी (Hindi)
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={`lang-chip${lang === 'hi' ? ' is-hindi' : ''}`}
            onClick={() => setLang((cur) => (cur === 'en' ? 'hi' : 'en'))}
          >
            {lang === 'hi' ? 'English' : 'Hindi'}
          </button>
        )}
      </div>

      <div
        className="chat-messages"
        ref={listRef}
        aria-live="polite"
        style={isFull ? { maxHeight: 380, minHeight: 220 } : undefined}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}
            role={m.isError ? 'alert' : undefined}
            style={
              m.isError
                ? {
                    borderColor: 'var(--error-border)',
                    background: 'var(--error-bg)',
                    color: 'var(--error-fg)'
                  }
                : undefined
            }
          >
            <span>{m.text}</span>
            {m.role === 'bot' && m.serviceSlug && SERVICES[m.serviceSlug] && (
              <>
                <br />
                <a className="chat-reply-link" href={`#/service/${m.serviceSlug}`}>
                  Open {SERVICES[m.serviceSlug].title} Checklist →
                </a>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="chat-suggestions">
        {suggestions.map((chip) => (
          <button key={chip} type="button" className="chat-chip" onClick={() => sendQuestion(chip)}>
            {chip}
          </button>
        ))}
      </div>

      <form
        className="chat-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          const val = input;
          setInput('');
          sendQuestion(val);
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isFull ? 'Apna sawal yahan likhein / Type your question...' : 'Ask about any government service...'}
          aria-label="Ask about any government service"
        />
        <button type="submit" className="chat-send-btn" aria-label="Send message" disabled={requestStatus === 'running'}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </form>
    </div>
  );
}
