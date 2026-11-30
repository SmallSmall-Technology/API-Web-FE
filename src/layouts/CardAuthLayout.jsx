import { Link, Outlet } from 'react-router'
import logo from '@/assets/images/smallsmall-logo.svg'
import Footer from '@/components/layout/Footer.jsx'

/**
 * Shell for the single-card auth pages (Forgot password).
 * A centred white card with the logo on a grey page, and the footer below it.
 */
export default function CardAuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-canvas px-4 pt-12 font-sans text-ink sm:pt-[107px]">
      <main className="w-full max-w-[433px] rounded-[9px] bg-white px-6 pt-[55px] pb-[62px] sm:px-[50px]">
        <Link to="/login" className="mx-auto block w-fit">
          <img src={logo} alt="SmallSmall" width="149.119" height="40" />
        </Link>
        <Outlet />
      </main>

      <Footer className="justify-center pt-[110px] pb-9" />
    </div>
  )
}
