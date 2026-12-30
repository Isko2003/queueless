import { formatRating, formatReviewCount } from '@/utils/format'
import { useBusinessReviews } from '../hooks'

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' })

export function BusinessReviews({ businessId }: { businessId: string }) {
  const { data, isError } = useBusinessReviews(businessId)
  if (isError) return <p className="mt-10 text-sm text-muted">Reviews could not be loaded.</p>
  if (!data) return null

  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold">Reviews</h2>
      {data.total === 0 ? (
        <p className="mt-2 text-muted">No reviews yet. Reviews come from completed visits.</p>
      ) : (
        <>
          <p className="mt-1 font-display text-2xl font-bold">
            {formatRating(data.average)}{' '}
            <span className="text-sm text-muted">out of 5, {formatReviewCount(data.total)}</span>
          </p>
          <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-surface">
            {data.items.map((review) => (
              <li key={review.id} className="p-4 text-sm">
                <p className="font-semibold">
                  {review.reviewer}: {review.rating} out of 5
                </p>
                {review.comment && <p className="mt-1 wrap-break-word">{review.comment}</p>}
                <time dateTime={review.created_at} className="text-muted">
                  {date.format(new Date(review.created_at))}
                </time>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
