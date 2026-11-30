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
  return (
    <nav className="navbar navbar-expand-lg" id="nav">
      <div className="container">
        <a className="navbar-brand" href="#">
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
            <a href="#order" className="nav-link nav-cta"><i className="fas fa-shopping-bag me-1"></i>Order Now</a>
          </div>
        </div>
      </div>
    </nav>
  )
}
