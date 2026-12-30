import { supabase } from '@/lib/supabase'

export async function fetchBusinessReviews(businessId: string) {
  const { data, error } = await supabase.rpc('get_business_reviews', { p_business_id: businessId })
  if (error) throw error
  return { average: data[0]?.average ?? 0, total: data[0]?.total ?? 0, items: data }
}

export async function fetchMyReviews(userId: string) {
  const { data, error } = await supabase
    .from('reviews')
    .select('appointment_id, rating')
    .eq('customer_id', userId)
  if (error) throw error
  return data
}

export async function createReview(input: {
  appointmentId: string
  rating: number
  comment: string
}) {
  const { error } = await supabase.rpc('create_review', {
    p_appointment_id: input.appointmentId,
    p_rating: input.rating,
    p_comment: input.comment,
  })
  if (error) throw error
}
