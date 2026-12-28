import { useAuth } from '@/features/auth/use-auth'
import { supabase } from '@/lib/supabase'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

export function NotificationsListener() {
  const userId = useAuth().user?.id
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!userId) return
    const invalidate = (keys: string[]) => {
      for (const key of keys) void queryClient.invalidateQueries({ queryKey: [key] })
    }
    const channel = supabase
      .channel(`notifications:${userId}:${crypto.randomUUID()}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`,
        },
        () => invalidate(['notifications', 'bookings', 'my-business']),
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') invalidate(['notifications'])
      })
    return () => {
      void supabase.removeChannel(channel)
    }
  }, [userId, queryClient])

  return null
}
