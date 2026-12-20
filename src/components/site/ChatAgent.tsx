'use client'

import { useEffect, useRef, useState } from 'react'

type Block = { type: string; text?: string; [key: string]: unknown }
type ApiMessage = { role: 'user' | 'assistant'; content: string | Block[] }
type Bubble = { from: 'me' | 'ai'; text: string }

const STORE = 'salim-chat-v1'
const STARTERS = ['Free SEO audit', 'Fix my ad tracking', 'WhatsApp lead system', 'Hire Salim remotely']

const greeting = (name: string): Bubble => ({
  from: 'ai',
  text: `Hi! I'm ${name}'s AI assistant. Ask me anything about SEO, ad tracking, WhatsApp leads or the free audit.`,
})

/** Turns the saved API history into chat bubbles (text only; tool calls and thinking stay hidden). */
const toBubbles = (history: ApiMessage[]): Bubble[] =>
  history.flatMap((m): Bubble[] => {
    if (typeof m.content === 'string') return [{ from: m.role === 'user' ? 'me' : 'ai', text: m.content }]
    if (m.role !== 'assistant') return []
    const text = m.content.filter((b) => b.type === 'text' && typeof b.text === 'string').map((b) => b.text).join('\n').trim()
    return text ? [{ from: 'ai', text }] : []
  })

export function ChatAgent({ ownerName, whatsappHref }: { ownerName: string; whatsappHref?: string | null }) {
  const [open, setOpen] = useState(false)
  const [history, setHistory] = useState<ApiMessage[]>([])
  const [extra, setExtra] = useState<Bubble | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE)
      if (saved) setHistory(JSON.parse(saved))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(history))
    } catch {}
  }, [history])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' })
  }, [history, extra, busy, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  async function send(text: string) {
    const msg = text.trim().slice(0, 1000)
    if (!msg || busy) return
    setInput('')
    setExtra(null)
    setFailed(null)
    const outgoing: ApiMessage[] = [...history, { role: 'user', content: msg }]
    setHistory(outgoing)
    setBusy(true)
    try {
      const res = await fetch('/lead-chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: outgoing }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (res.status === 503) setUnavailable(true)
        setHistory(history)
        setFailed(msg)
        setExtra({ from: 'ai', text: data.error || 'Something went wrong. Please try again.' })
        return
      }
      if (data.added?.length) setHistory([...outgoing, ...data.added])
      else {
        setHistory(history)
        setExtra({ from: 'ai', text: data.reply })
      }
    } catch {
      setHistory(history)
      setFailed(msg)
      setExtra({ from: 'ai', text: 'Connection problem. Please try again.' })
    } finally {
      setBusy(false)
    }
  }

  function reset() {
    setHistory([])
    setExtra(null)
    setFailed(null)
    sessionStorage.removeItem(STORE)
  }

  const bubbles = [greeting(ownerName), ...toBubbles(history)]

  return (
    <div className={`chat${open ? ' open' : ''}`}>
      {open && (
        <section className="chat-panel" role="dialog" aria-label={`Chat with ${ownerName}'s AI assistant`}>
          <header className="chat-head">
            <span className="chat-avatar" aria-hidden="true">
              <span className="orb" />
            </span>
            <div>
              <strong>AI assistant</strong>
              <small>
                <i className="dot" /> Replies instantly · {ownerName} follows up on WhatsApp
              </small>
            </div>
            <div className="chat-actions">
              {history.length > 0 && (
                <button type="button" onClick={reset} title="Start a new chat" aria-label="Start a new chat">
                  ↺
                </button>
              )}
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
                ×
              </button>
            </div>
          </header>

          <div className="chat-log" ref={logRef} aria-live="polite">
            {bubbles.map((b, i) => (
              <p key={i} className={`msg ${b.from}`}>
                {b.text}
              </p>
            ))}
            {failed && (
              <div className="msg-failed">
                <p className="msg me">{failed}</p>
                <span>
                  Not sent ·{' '}
                  <button type="button" onClick={() => send(failed)} disabled={busy}>
                    Retry
                  </button>
                </span>
              </div>
            )}
            {extra && <p className="msg ai error">{extra.text}</p>}
            {busy && (
              <p className="msg ai typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </p>
            )}
            {history.length === 0 && !busy && (
              <div className="chat-starters">
                {STARTERS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {unavailable && whatsappHref ? (
            <a className="chat-fallback" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Message {ownerName} on WhatsApp instead →
            </a>
          ) : (
            <form
              className="chat-input"
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={1000}
                placeholder="Type your message…"
                aria-label="Your message"
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    send(input)
                  }
                }}
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
                ↑
              </button>
            </form>
          )}
          <p className="chat-note">AI can make mistakes. Your details go only to {ownerName}.</p>
        </section>
      )}

      <button type="button" className="chat-launch" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Close chat' : 'Chat with my AI assistant'}>
        {open ? (
          <span aria-hidden="true">×</span>
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
              <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
            </svg>
            <span className="chat-launch-label">Ask my AI</span>
          </>
        )}
      </button>
    </div>
  )
}
