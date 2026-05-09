// Generate Supabase TypeScript types from the project configured in .env.local.
// Usage: npm run db:types
import { execSync } from 'child_process'
import { readFileSync } from 'fs'
import { resolve } from 'path'

const env = Object.fromEntries(
  readFileSync(resolve('.env.local'), 'utf8')
    .split('\n')
    .filter((l) => l && !l.startsWith('#') && l.includes('='))
    .map((l) => {
      const [k, ...rest] = l.split('=')
      return [k.trim(), rest.join('=').trim()]
    }),
)

const url = env.NEXT_PUBLIC_SUPABASE_URL
if (!url) throw new Error('NEXT_PUBLIC_SUPABASE_URL not set in .env.local')

// https://abc123.supabase.co → abc123
const projectId = url.replace(/^https?:\/\//, '').split('.')[0]

execSync(
  `supabase gen types typescript --project-id ${projectId} --schema vr > types/db.ts`,
  { stdio: 'inherit' },
)
