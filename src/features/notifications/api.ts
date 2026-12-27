import { supabase } from '@/lib/supabase'
import { ROUTES } from '@/constants/routes'

export async function fetchNotifications(userId: string) {
  const [list, unread] = await Promise.all([
    supabase
      .from('notifications')
      .select(
        `
        id,
        title,
        message,
        is_read,
        created_at,
        appointment_id,
        appointments ( customer_id ),
        waiting_list (
          service_id,
          preferred_date,
          businesses ( slug )
        )
      `,
      )
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(30),
    supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_read', false),
  ])

  if (list.error) throw list.error
  if (unread.error) throw unread.error

  return {
    unread: unread.count ?? 0,
    items: list.data.map((row) => ({
      id: row.id,
      title: row.title,
      message: row.message,
      isRead: row.is_read,
      createdAt: row.created_at,
      appointmentId: row.appointment_id,
      customerId: row.appointments?.customer_id ?? null,
      bookingPath: row.waiting_list?.businesses
        ? ROUTES.bookOnDate(
            row.waiting_list.businesses.slug,
            row.waiting_list.service_id,
            row.waiting_list.preferred_date,
          )
        : null,
    })),
  }
}

export async function makeAsRead(id: string) {
  const { error } = await supabase.from('notifications').update({ is_read: true }).eq('id', id)
  if (error) throw error
}

export async function makeAllAsRead(userId: string) {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('user_id', userId)
    .eq('is_read', false)

  if (error) throw error
}
