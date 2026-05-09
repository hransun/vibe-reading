import 'server-only'
import { NextResponse } from 'next/server'
import type { Database } from '@/types/db'
import type { SupabaseClient } from '@supabase/supabase-js'

type VrClient = SupabaseClient<Database, 'vr'>
type BookRow = { id: string; owner_id: string | null }

/**
 * Fetches the book by id and verifies the given user owns it.
 * Returns the book on success, or a NextResponse error to return immediately.
 */
export async function requireBookOwner(
  db: VrClient,
  bookId: string,
  userId: string,
): Promise<{ book: BookRow } | { error: NextResponse }> {
  const { data: book } = await db
    .from('books')
    .select('id, owner_id')
    .eq('id', bookId)
    .single()
  if (!book || book.owner_id !== userId) {
    return {
      error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    }
  }
  return { book }
}
