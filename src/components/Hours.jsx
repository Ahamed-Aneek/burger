import SectionHeader from './SectionHeader'
import HoursRow from './HoursRow'
import FindUsRow from './FindUsRow'

const schedule = [
  { day: 'Monday - Tuesday', time: 'Closed', open: false },
  { day: 'Wednesday - Thursday', time: '09:00 AM - 10:00 PM', open: true },
  { day: 'Friday', time: '09:00 AM - 11:00 PM', open: true },
  { day: 'Saturday', time: '10:00 AM - 11:30 PM', open: true },
  { day: 'Sunday', time: '11:00 AM - 09:00 PM', open: true },
]

const contact = [
  { icon: 'fa-location-dot', label: 'Address', value: '42 Flavor Street, NY' },
  { icon: 'fa-phone', label: 'Phone', value: '+1 (800) 123-4567' },
  { icon: 'fa-envelope', label: 'Email', value: 'hello@sarabfood.com' },
]

export default function Hours() {
  return (
    <section id="hours">
      <div className="hrsbg"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <SectionHeader
          label="Opening Hours"
          labelStyle={{ color: '#a5d6bc' }}
          title={<>We're Open <span style={{ color: 'var(--secondary)' }}>For You</span></>}
          titleStyle={{ color: '#fff' }}
        />
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <div className="hrscard">
              {schedule.map((s) => (
                <HoursRow key={s.day} {...s} />
              ))}
            </div>
          </div>
          <div className="col-lg-3">
            <div className="hrscta">
              <i className="fas fa-truck-fast fa-2x mb-3" style={{ color: 'rgba(255,255,255,.8)' }}></i>
              <h4>Order Online</h4>
              <p>Get hot food delivered in 25 minutes</p>
              <a href="#menu" className="btnw">Order Now →</a>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="hrscard">
              <h5
                style={{
                  color: '#fff',
                  marginBottom: '18px',
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: '.95rem',
                  fontWeight: 700,
                }}
              >
                <i className="fas fa-map-marker-alt me-2" style={{ color: 'var(--secondary)' }}></i>Find Us
              </h5>
              {contact.map((c) => (
                <FindUsRow key={c.label} {...c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
