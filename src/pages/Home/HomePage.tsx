import { APP_NAME, APP_TAGLINE } from '@/constants/app'

export default function HomePage() {
  return (
    <div>
      <h1>{APP_NAME}</h1>
      <p>{APP_TAGLINE}</p>
    </div>
  )
}
