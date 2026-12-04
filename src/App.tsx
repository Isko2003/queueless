import { APP_NAME, APP_TAGLINE } from '@/constants/app'
function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-2 bg-slate-50">
      <h1 className="text-4xl font-bold text-indigo-600">{APP_NAME}</h1>
      <p className="text-center text-xl text-slate-500">{APP_TAGLINE}</p>

      <p>{import.meta.env.VITE_DEMO_MESSAGE}</p>
      <p>{String(import.meta.env.DEMO_SECRET)}</p>
    </main>
  )
}

export default App
