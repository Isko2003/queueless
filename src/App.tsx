import { Route, Routes } from 'react-router'
import RootLayout from '@/components/layout/RootLayout'
import HomePage from '@/pages/Home/HomePage'
import ExplorePage from '@/pages/Explore/ExplorePage'
import NotFoundPage from './pages/NotFound/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
