import 'server-only'
import OpenAI from 'openai'

let _client: OpenAI | null = null

export function openai(): OpenAI {
  if (!_client) _client = new OpenAI()
  return _client
}
