import { useState } from 'react'
import { useCreateReview, useMyReviews } from '../hooks'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'

export function ReviewForm({ appointmentId }: { appointmentId: string }) {
  const mine = useMyReviews()
  const create = useCreateReview()
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const existing = mine?.data?.find((review) => review.appointment_id === appointmentId)

  if (!mine.data) return null
  if (existing) return <p className="mt-4 text-sm">You rated this {existing.rating} out of 5.</p>

  return (
    <details className="mt-4">
      <summary className="cursor-pointer text-sm font-semibold text-primary">
        Leave a review
      </summary>

      <form
        className="mt-3 space-y-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (rating > 0) create.mutate({ appointmentId, rating, comment })
        }}
      >
        <fieldset>
          <legend className="text-sm font-medium">Rating out of 5</legend>
          <div className="mt-1 flex gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <label
                key={value}
                className="cursor-pointer rounded-md border border-border-strong px-4 py-2 text-sm font-semibold has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-primary"
              >
                <input
                  type="radio"
                  name={`rating-${appointmentId}`}
                  className="sr-only"
                  checked={rating === value}
                  onChange={() => setRating(value)}
                />
                {value}
              </label>
            ))}
          </div>
        </fieldset>
        <Textarea
          label="Comment (optional)"
          maxLength={1000}
          rows={3}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        {create.isError && (
          <p role="alert" className="text-sm text-error-strong">
            We could not save your review.
          </p>
        )}
        <Button type="submit" size="sm" disabled={rating === 0 || create.isPending}>
          Publish review
        </Button>
      </form>
    </details>
  )
}
