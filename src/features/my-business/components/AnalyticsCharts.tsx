import type { ReactElement } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatDate } from '@/features/bookings/dates'
import type { Analytics } from '@/features/my-business/analytics'

interface FigureProps {
  title: string
  headers: [string, string]
  rows: [string, number][]
  children: ReactElement
}

function ChartFigure({ title, headers, rows, children }: FigureProps) {
  return (
    <figure className="min-w-0 rounded-xl border border-border bg-surface p-4">
      <figcaption className="mb-3 font-semibold">{title}</figcaption>
      <div aria-hidden="true" className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
      <div className="sr-only">
        <table>
          <thead>
            <tr>
              <th>{headers[0]}</th>
              <th>{headers[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export function AnalyticsCharts({ daily, services }: Pick<Analytics, 'daily' | 'services'>) {
  const days = daily.map((d) => ({
    ...d,
    label: formatDate(d.day, { day: 'numeric', month: 'short' }),
  }))

  return (
    <div className="space-y-4">
      <ChartFigure
        title="Bookings, last 30 days"
        headers={['Day', 'Bookings']}
        rows={days.map((d) => [d.label, d.bookings])}
      >
        <BarChart data={days} accessibilityLayer={false}>
          <CartesianGrid vertical={false} stroke="var(--color-border)" />
          <XAxis dataKey="label" fontSize={12} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} width={32} fontSize={12} axisLine={false} tickLine={false} />
          <Tooltip />
          <Bar
            dataKey="bookings"
            name="Bookings"
            fill="var(--color-primary)"
            radius={[4, 4, 0, 0]}
            isAnimationActive={false}
          />
        </BarChart>
      </ChartFigure>

      <ChartFigure
        title="Revenue from completed bookings (AZN)"
        headers={['Day', 'Revenue']}
        rows={days.map((d) => [d.label, d.revenue])}
      >
        <LineChart data={days} accessibilityLayer={false}>
          <CartesianGrid vertical={false} stroke="var(--color-border)" />
          <XAxis dataKey="label" fontSize={12} axisLine={false} tickLine={false} />
          <YAxis width={40} fontSize={12} axisLine={false} tickLine={false} />
          <Tooltip />
          <Line
            dataKey="revenue"
            name="AZN"
            stroke="var(--color-primary)"
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ChartFigure>

      {services.length > 0 && (
        <ChartFigure
          title="Most popular services"
          headers={['Service', 'Bookings']}
          rows={services.map((s) => [s.name, s.bookings])}
        >
          <BarChart data={services} layout="vertical" accessibilityLayer={false}>
            <XAxis
              type="number"
              allowDecimals={false}
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={110}
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Bar
              dataKey="bookings"
              name="Bookings"
              fill="var(--color-primary)"
              radius={[0, 4, 4, 0]}
              isAnimationActive={false}
            />
          </BarChart>
        </ChartFigure>
      )}
    </div>
  )
}
