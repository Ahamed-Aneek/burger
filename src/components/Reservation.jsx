import SectionHeader from './SectionHeader'
import ReservationInfoItem from './ReservationInfoItem'
import FormField from './FormField'

const info = [
  { icon: 'fa-clock', label: 'Opening Hours', value: 'Wed - Sun, 9 AM - 11 PM' },
  { icon: 'fa-phone-alt', label: 'Call for Booking', value: '+1 (800) 123-4567' },
  { icon: 'fa-users', label: 'Group Dining', value: 'Special menus for 10+ guests' },
  { icon: 'fa-map-marker-alt', label: 'Location', value: '42 Flavor Street, NY' },
]

const guests = ['1 Person', '2 People', '3 - 4 People', '5 - 6 People', '7 -10 People', '10+ People']

const times = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM',
  '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM',
]

export default function Reservation() {
  return (
    <section id="reservation">
      <div className="container">
        <SectionHeader
          label="Book a Table"
          title={<>Make a <span>Reservation</span></>}
          description="Reserve your table for a memorable dining experience. We recommend booking 24 hours in advance for weekend evenings."
        />
        <div className="row g-4 align-items-start">
          <div className="col-lg-4">
            <div style={{ background: 'var(--dark)', borderRadius: '18px', padding: '36px' }}>
              <h4 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '8px' }}>Contact Info</h4>
              <p style={{ color: 'rgba(255,255,255,.55)', fontSize: '.85rem', marginBottom: '26px' }}>
                We're happy to help you plan the perfect dining experience.
              </p>
              <div className="d-flex flex-column gap-3">
                {info.map((i) => (
                  <ReservationInfoItem key={i.label} {...i} />
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="fcard">
              <div className="row g-3">
                <FormField label="Full Name *" placeholder="John Doe" />
                <FormField label="Phone Number *" type="tel" placeholder="+1 (800) 000-0000" />
                <FormField label="Email Address *" type="email" placeholder="you@email.com" />
                <FormField label="Number of Guests *" options={guests} />
                <FormField label="Date *" type="date" />
                <FormField label="Time *" options={times} />
                <FormField
                  label="Special Requests"
                  rows={3}
                  placeholder="Allergies, dietary needs, special occasions..."
                  col="col-12"
                />
                <div className="col-12">
                  <button className="btn-red w-100 justify-content-center" id="resBtn">
                    <i className="fas fa-calendar-check"></i>Confirm Reservation
                  </button>
                </div>
              </div>
              <div className="sucmsg" id="resOk">
                <i className="fas fa-check-circle"></i>
                <p>Table reserved! We'll confirm via email shortly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
