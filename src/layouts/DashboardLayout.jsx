import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Navigate, Outlet, useNavigate } from 'react-router'
import Sidebar from '@/components/dashboard/Sidebar.jsx'
import TopBar from '@/components/dashboard/TopBar.jsx'
import { mainNav, utilityNav } from '@/components/dashboard/navigation.js'
import { logout } from '@/features/auth'
import { getNotifications } from '@/features/notifications'
import { getSession } from '@/lib/session.js'

/** Shell for signed-in pages: sidebar on the left, white panel on the right. */
export default function DashboardLayout() {
  const session = getSession()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLive, setIsLive] = useState(true)

  const notifications = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotifications,
  })

  const signOut = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      // Drop cached data from the signed-in session.
      queryClient.clear()
      navigate('/login', { replace: true })
    },
  })

  // Signed-in pages need a session; send everyone else to the login page.
  if (!session) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-canvas font-sans text-ink lg:flex">
      <Sidebar
        company={session.user.companyName}
        email={session.user.email}
        onLogout={() => signOut.mutate()}
        isLoggingOut={signOut.isPending}
        sections={mainNav}
        utilitySection={utilityNav}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="min-w-0 flex-1 p-2 lg:py-[15px] lg:pr-4 lg:pl-0">
        <div className="min-h-[calc(100vh-16px)] rounded-[15px] border border-edge bg-white lg:min-h-[calc(100vh-30px)]">
          <TopBar
            notifications={notifications.data}
            notificationsLoading={notifications.isPending}
            isLive={isLive}
            onToggleLive={() => setIsLive((live) => !live)}
            apiStatus="operational"
            onOpenMenu={() => setMenuOpen(true)}
          />
          <main className="px-4 pt-[19px] pb-10 sm:pr-[33px] sm:pl-[43px]">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
