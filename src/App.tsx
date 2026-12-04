import { APP_NAME, APP_TAGLINE } from '@/constants/app'
function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-2 bg-background text-foreground">
      <h1 className="text-4xl font-bold text-primary">{APP_NAME}</h1>
      <p className="text-center text-xl text-muted">{APP_TAGLINE}</p>

      <p>Əlaqə: ğıöüçş İstanbul</p>
    </main>
  )
}

export default App
