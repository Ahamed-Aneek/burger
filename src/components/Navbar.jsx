import { useContext } from 'react'
import { Context } from '../App'

const links = [
  { href: '#hero', label: 'Home', active: true },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#order', label: 'Order' },
  { href: '#chefs', label: 'Chefs' },
  { href: '#reservation', label: 'Reservation' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact-section', label: 'Contact' },
]

export default function Navbar() {
  const { state, dispatch } = useContext(Context)

  const openLoginPage = () => {
    window.location.hash = '#login'
    dispatch({ type: 'set_page', payload: 'login' })
  }

  const openAdminPage = () => {
    window.location.hash = '#admin'
    dispatch({ type: 'set_page', payload: 'admin' })
  }

  const isAdmin = state.user?.user_name?.toLowerCase() === 'admin'

  const handleLogout = () => {
    localStorage.removeItem('sarab_user')
    dispatch({ type: 'set_user', payload: null })
  }

  return (
    <nav className="navbar navbar-expand-lg" id="nav">
      <div className="container">
        <a className="navbar-brand" href="#hero">
          <div className="blogo">
            <div className="bico"><i className="fas fa-utensils"></i></div>
            <div>
              <div className="bname">Sar<span>ab</span></div>
              <div className="bsub">Fast Food &amp; Restaurant</div>
            </div>
          </div>
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navmenu"
        >
          <i className="fas fa-bars" style={{ color: 'var(--primary)', fontSize: '1.35rem' }}></i>
        </button>
        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav mx-auto">
            {links.map((l) => (
              <li className="nav-item" key={l.href}>
                <a className={`nav-link${l.active ? ' active' : ''}`} href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="d-flex align-items-center gap-1">
            <button id="navSearchBtn" title="Search"><i className="fas fa-search"></i></button>
            {isAdmin && (
              <button
                type="button"
                onClick={openAdminPage}
                className="nav-link border-0 bg-transparent"
              >
                <i className="fas fa-sliders-h me-1"></i>Admin
              </button>
            )}
            {state.user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="nav-link border-0 bg-transparent"
                title="Sign out"
              >
                <i className="fas fa-user me-1"></i>
                {state.user.user_name} (Logout)
              </button>
            ) : (
              <button
                type="button"
                onClick={openLoginPage}
                className="nav-link border-0 bg-transparent"
              >
                <i className="fas fa-sign-in-alt me-1"></i>Login
              </button>
            )}
            <a href="#order" className="nav-link nav-cta"><i className="fas fa-shopping-bag me-1"></i>Order Now</a>
          </div>
        </div>
      </div>
    </nav>
  )
}
