import SectionHeader from './SectionHeader'
import ContactItem from './ContactItem'
import FormField from './FormField'

const subjects = ['General Inquiry', 'Catering & Events', 'Feedback', 'Partnership', 'Media & Press']

export default function Contact() {
  return (
    <section id="contact-section">
      <div className="container">
        <SectionHeader
          label="Get In Touch"
          title={<>Contact <span>Us</span></>}
          description="Have a question, feedback, or want to plan a special event? We'd love to hear from you."
        />
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="ctdark">
              <h4>Let's Talk</h4>
              <p className="ctsub">We typically respond within 2 hours during business hours.</p>
              <ContactItem icon="fa-map-marker-alt" label="Address">
                42 Flavor Street, Manhattan,<br />New York, NY 10001
              </ContactItem>
              <ContactItem icon="fa-phone-alt" label="Phone">+1 (800) 123-4567</ContactItem>
              <ContactItem icon="fa-envelope" label="Email">hello@sarabfood.com</ContactItem>
              <ContactItem icon="fa-clock" label="Working Hours">Wed - Sun: 9 AM - 11 PM</ContactItem>
              <div className="ctsocrow">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="fcard">
              <div className="row g-3">
                <FormField label="Your Name *" placeholder="John Doe" />
                <FormField label="Email Address *" type="email" placeholder="you@email.com" />
                <FormField label="Phone Number" type="tel" placeholder="+1 (800) 000-0000" />
                <FormField label="Subject *" options={subjects} />
                <FormField label="Message *" rows={5} placeholder="Write your message here..." col="col-12" />
                <div className="col-12">
                  <button className="btn-red" id="ctcBtn"><i className="fas fa-paper-plane"></i>Send Message</button>
                </div>
              </div>
              <div className="sucmsg" id="ctcOk">
                <i className="fas fa-check-circle"></i>
                <p>Message sent! We'll reply within 2 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
