import { createClient } from '@supabase/supabase-js'

const url  = process.env.NEXT_PUBLIC_SUPABASE_URL  || 'https://skleocvotqtsajndaxnh.supabase.co'
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_rBAZw4IHbF2xFVvv375STQ_GskmshRn'

export const supabase = createClient(url, anon)

export type ContactForm = {
  name: string; email: string; company?: string
  service?: string; budget?: string; message: string
}

// ONLY Supabase call in the entire app — save contact form to DB
export async function saveContact(data: ContactForm) {
  const { error } = await supabase
    .from('contact_submissions')
    .insert([{ ...data, created_at: new Date().toISOString() }])
  if (error) throw error
}
