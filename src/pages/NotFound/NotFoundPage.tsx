import { Container } from '@/components/layout/Container'
import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <Container className="py-12">
      <p>Not Found: 404</p>
      <Link to="/" className="text-primary hover:underline">
        Go to Home
      </Link>
    </Container>
  )
}
