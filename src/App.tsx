import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import RootLayout from '@/app/RootLayout'
import HomePage from '@/pages/Home/HomePage'
import NotFoundPage from './pages/NotFound/NotFoundPage'
import { GuestOnlyRoute } from './features/auth/components/GuestOnlyRoute'
import { ProtectedRoute } from './features/auth/components/ProtectedRoute'
import { RoleRoute } from './features/auth/components/RoleRoute'

const LoginPage = lazy(() => import('@/pages/Login/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/Register/RegisterPage'))
const DashboardPage = lazy(() => import('@/pages/Dashboard/DashboardPage'))
const BusinessDashboardPage = lazy(() => import('@/pages/BusinessDashboard/BusinessDashboardPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/ForgotPassword/ForgotPasswordPage'))
const UpdatePasswordPage = lazy(() => import('@/pages/UpdatePassword/UpdatePasswordPage'))
const ExplorePage = lazy(() => import('@/pages/Explore/ExplorePage'))
const BusinessDetailsPage = lazy(() => import('@/pages/BusinessDetails/BusinessDetailsPage'))
const BookingPage = lazy(() => import('@/pages/Booking/BookingPage'))
const ConfirmationPage = lazy(() => import('@/pages/Confirmation/ConfirmationPage'))
const ReschedulePage = lazy(() => import('@/pages/Reschedule/ReschedulePage'))
const ProfilePage = lazy(() => import('@/pages/Profile/ProfilePage'))

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route element={<GuestOnlyRoute />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="update-password" element={<UpdatePasswordPage />} />
          <Route element={<RoleRoute allow="customer" />}>
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>
          <Route element={<RoleRoute allow="business_owner" />}>
            <Route path="business-dashboard" element={<BusinessDashboardPage />} />
          </Route>
          <Route path="business/:slug/book" element={<BookingPage />} />
          <Route path="booking/confirmation/:appointmentId" element={<ConfirmationPage />} />
          <Route path="appointments/:appointmentId/reschedule" element={<ReschedulePage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="business/:slug" element={<BusinessDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
