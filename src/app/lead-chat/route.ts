import { NextResponse } from 'next/server'

import { type ChatMessage, gatewayKey, rateLimited, runTurn } from '@/lib/chat-agent'

export const runtime = 'nodejs'
export const maxDuration = 60

const MAX_MESSAGES = 60
const MAX_USER_CHARS = 1000
const MAX_BODY_BYTES = 300_000

const fail = (status: number, error: string) => NextResponse.json({ error }, { status })

function validHistory(value: unknown): value is ChatMessage[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_MESSAGES) return false
  return value.every(
    (m) =>
      m &&
      typeof m === 'object' &&
      (m.role === 'user' || m.role === 'assistant') &&
      (typeof m.content === 'string' || (Array.isArray(m.content) && m.content.every((b: unknown) => b && typeof b === 'object' && typeof (b as { type?: unknown }).type === 'string'))),
  )
}

export async function POST(req: Request) {
  const key = gatewayKey(req)
  if (!key) return fail(503, 'Chat is not set up yet.')

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(`chat:${ip}`, 30, 10 * 60 * 1000)) return fail(429, 'Too many messages. Please wait a few minutes.')

  const raw = await req.text()
  if (raw.length > MAX_BODY_BYTES) return fail(413, 'This chat is too long. Please start a new one.')

  let messages: unknown
  try {
    messages = JSON.parse(raw).messages
  } catch {
    return fail(400, 'Bad request.')
  }
  if (!validHistory(messages)) return fail(400, 'Bad request.')

  const last = messages[messages.length - 1]
  if (last.role !== 'user' || typeof last.content !== 'string' || !last.content.trim()) return fail(400, 'Bad request.')
  if (last.content.length > MAX_USER_CHARS) return fail(400, `Please keep messages under ${MAX_USER_CHARS} characters.`)

  try {
    const { added, reply, leadSaved } = await runTurn(messages, ip, key)
    return NextResponse.json({ added, reply, leadSaved })
  } catch (e) {
    console.error('[chat]', e)
    return fail(502, 'The assistant is unavailable right now.')
  }
}
