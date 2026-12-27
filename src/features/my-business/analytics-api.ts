import { analyticsSchema } from '@/features/my-business/analytics'
import { supabase } from '@/lib/supabase'

export async function fetchAnalytics(businessId: string) {
  const { data, error } = await supabase.rpc('get_business_analytics', {
    p_business_id: businessId,
  })

  if (error) throw error

  return analyticsSchema.parse(data)
}
