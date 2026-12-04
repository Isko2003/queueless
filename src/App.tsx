import { useState } from 'react'
import { Input } from '@/components/ui/Input'

function App() {
  const [email, setEmail] = useState('')
  const error = email && !email.includes('@') ? 'Düzgün email daxil edin' : undefined

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 bg-background text-foreground">
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={error}
      />
      <p className="text-sm text-muted">Uzunluq: {email.length}</p>
    </main>
  )
}

export default App
