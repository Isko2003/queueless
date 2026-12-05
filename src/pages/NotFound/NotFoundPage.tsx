import { Link } from 'react-router'

const NotFoundPage = () => {
  return (
    <div>
      <p>Not Found: 404</p>
      <Link to="/">Go to Home</Link>
    </div>
  )
}

export default NotFoundPage
