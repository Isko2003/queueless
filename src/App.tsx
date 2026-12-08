import { Route, Routes } from 'react-router'
import RootLayout from '@/app/RootLayout'
import HomePage from '@/pages/Home/HomePage'
import ExplorePage from '@/pages/Explore/ExplorePage'
import NotFoundPage from './pages/NotFound/NotFoundPage'
import RegisterPage from './pages/Register/RegisterPage'
import { GuestOnlyRoute } from './features/auth/components/GuestOnlyRoute'
import LoginPage from './pages/Login/LoginPage'

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route element={<GuestOnlyRoute />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
