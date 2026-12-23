// Fires two bookings for the same slot at once. Exactly one must succeed.
// Usage: node --env-file=.env.local scripts/booking-race.mjs <email> <password>
import { createClient } from '@supabase/supabase-js'

const [email, password] = process.argv.slice(2)
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false } },
)

function unwrap({ data, error }) {
  if (error) throw error
  return data
}

unwrap(await supabase.auth.signInWithPassword({ email, password }))

const service = unwrap(
  await supabase
    .from('services')
    .select('id, businesses!inner(slug)')
    .eq('businesses.slug', 'cedar-and-comb-barbers')
    .eq('name', 'Haircut')
    .single(),
)

let slot
for (let day = 1; day <= 14 && !slot; day += 1) {
  const date = new Date(Date.now() + day * 86_400_000).toISOString().slice(0, 10)
  const slots = unwrap(
    await supabase.rpc('get_available_slots', { p_service_id: service.id, p_date: date }),
  )
  slot = slots[0]
}
if (!slot) throw new Error('No free slot in the next 14 days')

const book = () =>
  supabase.rpc('create_appointment', { p_service_id: service.id, p_starts_at: slot.starts_at })
const results = await Promise.all([book(), book()])

for (const { data, error } of results) {
  console.log(error ? `rejected ${error.code}: ${error.message}` : `booked ${data}`)
}
