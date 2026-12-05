import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div>
      <p>Not Found: 404</p>
      <Link to="/" className="text-primary hover:underline">
        Go to Home
      </Link>
    </div>
  )
}
