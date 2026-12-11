import { createBrowserRouter, Navigate } from 'react-router'
import AuthLayout from '@/layouts/AuthLayout.jsx'
import CardAuthLayout from '@/layouts/CardAuthLayout.jsx'
import DashboardLayout from '@/layouts/DashboardLayout.jsx'
import Login from '@/pages/Login.jsx'
import LoginOtp from '@/pages/LoginOtp.jsx'
import SignUp from '@/pages/SignUp.jsx'
import ForgotPassword from '@/pages/ForgotPassword.jsx'
import ResetPassword from '@/pages/ResetPassword.jsx'
import Onboarding from '@/pages/Onboarding.jsx'
import ApiCredentials from '@/pages/ApiCredentials.jsx'
import Webhooks from '@/pages/Webhooks.jsx'
import ApiSandbox from '@/pages/ApiSandbox.jsx'
import Support from '@/pages/Support.jsx'
import Settings from '@/pages/Settings.jsx'
import NotFound from '@/pages/NotFound.jsx'

export const router = createBrowserRouter([
  // The login page is the first thing users see.
  { path: '/', element: <Navigate to="/login" replace /> },

  // Sign-in pages share the same header, hero and welcome column.
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/verify-email', element: <LoginOtp /> },
      // The two-column sign-up form starts closer to the divider (68px) than the login form.
      { path: '/signup', element: <SignUp />, handle: { rightClassName: 'lg:pl-[68px]' } },
    ],
  },

  // Single-card auth pages: logo and form in a centred card on a grey page.
  {
    element: <CardAuthLayout />,
    children: [
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/forgot-password/reset', element: <ResetPassword /> },
    ],
  },

  // Pages shown after signing in.
  {
    element: <DashboardLayout />,
    children: [
      { path: '/dashboard', element: <Onboarding /> },
      { path: '/credentials', element: <ApiCredentials /> },
      { path: '/webhooks', element: <Webhooks /> },
      { path: '/sandbox', element: <ApiSandbox /> },
      { path: '/support', element: <Support /> },
      { path: '/settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
