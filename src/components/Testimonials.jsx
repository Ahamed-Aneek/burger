import SectionHeader from './SectionHeader'
import TestimonialCard from './TestimonialCard'

const reviews = [
  {
    img: '/img/testimonial/1.jpg', name: 'Monica Wilber', role: 'Regular Customer',
    text: "Honestly the best burgers I've ever had. The smash burger is incredible - perfectly crispy edges, juicy inside, and those pickles! We come every Friday now.",
  },
  {
    img: '/img/testimonial/2.jpg', name: 'Cameron Fox', role: 'Food Blogger',
    text: 'Ordered delivery and the food arrived hot and fresh in 22 minutes. Portions are generous. Sarab has become my go-to comfort food spot without question.',
  },
  {
    img: '/img/testimonial/3.jpg', name: 'Priya Sharma', role: 'Food Enthusiast',
    text: "The truffle pasta blew my mind. I didn't expect that quality from a fast food place. Great ambiance, super friendly staff. Highly recommended!",
  },
  {
    img: '/img/testimonial/4.jpg', name: 'David Park', role: 'Corporate Client',
    text: 'Catered our office party of 50 people and everything was flawless. Fresh, delicious, on time and well presented. Nashville chicken was the absolute star!',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <SectionHeader label="What People Say" title={<>Our Customers <span>Feedback</span></>} />
        <div className="swiper tesSwiper">
          <div className="swiper-wrapper">
            {reviews.map((r) => (
              <TestimonialCard key={r.name} {...r} />
            ))}
          </div>
          <div className="swiper-pagination mt-4" style={{ position: 'static' }}></div>
        </div>
      </div>
    </section>
  )
}
