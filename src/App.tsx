import { APP_NAME, APP_TAGLINE } from '@/constants/app'
import { Button } from './components/ui/Button'

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-2 bg-background text-foreground">
      <h1 className="text-4xl font-bold text-primary">{APP_NAME}</h1>
      <p className="text-center text-xl text-muted">{APP_TAGLINE}</p>

      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => console.log('clicked')}>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost" size="sm">
          Ghost sm
        </Button>
        <Button size="lg">Large</Button>
        <Button disabled>Disabled</Button>
        <Button className="bg-error">Override</Button>
      </div>
    </main>
  )
}

export default App
