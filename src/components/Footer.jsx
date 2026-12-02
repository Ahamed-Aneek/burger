import FooterLinks from './FooterLinks'
import FooterContactItem from './FooterContactItem'

const quickLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#menu', label: 'Our Menu' },
  { href: '#order', label: 'Order Online' },
  { href: '#reservation', label: 'Reservation' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact-section', label: 'Contact' },
]

const menuLinks = ['Burgers', 'Pizza', 'Fried Chicken', 'Wraps & Rolls', 'Pasta', 'Desserts'].map((label) => ({
  href: '#menu',
  label,
}))

const contact = [
  { icon: 'fa-map-marker-alt', label: 'Address', value: '42 Flavor Street, Manhattan, NY 10001' },
  { icon: 'fa-phone-alt', label: 'Phone', value: '+1 (800) 123-4567' },
  { icon: 'fa-envelope', label: 'Email', value: 'hello@sarabfood.com' },
  { icon: 'fa-clock', label: 'Hours', value: 'Wed - Sun: 09 AM - 11 PM' },
]

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <div className="fnm">Sar<span>ab</span></div>
            <p className="fdesc">
              We bring the world's finest flavors together in a fast, friendly, and affordable experience. Every meal crafted with love.
            </p>
            <div className="fsoc">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
            </div>
          </div>
          <FooterLinks title="Quick Links" links={quickLinks} />
          <FooterLinks title="Our Menu" links={menuLinks} />
          <div className="col-lg-4">
            <div className="ftit">Get In Touch</div>
            {contact.map((c) => (
              <FooterContactItem key={c.label} {...c} />
            ))}
          </div>
        </div>
      </div>
      <div className="fbot">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <p>
              &copy; 2026 <span>Sarab Restaurant</span>. All Rights Reserved by{' '}
              <a target="_blank" rel="noreferrer" className="mx-0 fw-bold text-success" href="https://bestwpware.com/">Bestwpware</a>.
              Made with <span><i className="fas fa-heart"></i></span> <br />
              Distributed by{' '}
              <a target="_blank" rel="noreferrer" className="mx-0 fw-bold text-success" href="https://themewagon.com">ThemeWagon</a>
            </p>
            <div>
              <a href="#contact-section">Privacy Policy</a>
              <a href="#contact-section">Terms</a>
              <a href="#contact-section">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
