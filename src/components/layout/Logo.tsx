import { CalendarCheck } from 'lucide-react'
import { Link } from 'react-router'
import { APP_NAME } from '@/constants/app'
import { ROUTES } from '@/constants/routes'

export function Logo() {
  return (
    <Link to={ROUTES.home} className="inline-flex items-center gap-2 text-lg font-bold">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <CalendarCheck size={18} />
      </span>
      {APP_NAME}
    </Link>
  )
}
