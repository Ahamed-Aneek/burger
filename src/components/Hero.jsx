import { Fragment } from 'react'
import HeroStat from './HeroStat'
import FloatingCard from './FloatingCard'

const stats = [
  { value: '850', unit: '+', label: 'Happy Customers' },
  { value: '120', unit: '+', label: 'Menu Items' },
  { value: '15', unit: '+', label: 'Expert Chefs' },
  { value: '12', unit: 'yr', label: 'Experience' },
]

const floatingCards = [
  { position: 'fc1', tone: 'r', icon: 'fa-fire', title: 'Hot Deal', subtitle: '30% off today' },
  { position: 'fc2', tone: 'y', icon: 'fa-star', title: '4.9/5', subtitle: '2k+ reviews' },
  { position: 'fc3', tone: 'g', icon: 'fa-clock', title: '20 min', subtitle: 'Fast delivery' },
]

export default function Hero() {
  return (
    <section id="hero">
      <div className="hs hs1"></div>
      <div className="hs hs2"></div>
      <div className="hbgtxt">FOOD</div>
      <div className="container">
        <div className="row align-items-center g-5" style={{ minHeight: '88vh' }}>
          <div className="col-lg-6">
            <div className="hbadge">
              <div className="hbi"><i className="fas fa-star"></i></div>
              <span>#1 Rated Fast Food Restaurant in New York</span>
            </div>
            <h1 className="htitle">
              Delicious <span className="hl">Fast Food</span><br />for Every Moment
            </h1>
            <p className="hdesc">
              Experience bold flavors crafted from premium ingredients. From crispy burgers to gourmet pizzas - every bite is an adventure worth savoring.
            </p>
            <div className="d-flex flex-wrap gap-3 mb-2">
              <a href="#menu" className="btn-red"><i className="fas fa-utensils"></i>Explore Menu</a>
              <a href="https://www.youtube.com/watch?v=RXv_uIN6e-Y" className="magnific_popup btn-play popup-youtube">
                <div className="pico"><i className="fas fa-play"></i></div>
                <span>Watch Our Story</span>
              </a>
            </div>
            <div className="hstats d-flex gap-3 flex-wrap mt-4">
              {stats.map((s, i) => (
                <Fragment key={s.label}>
                  {i > 0 && <div className="sdiv"></div>}
                  <HeroStat {...s} />
                </Fragment>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <div className="hcircle">
                <img src="/img/banner-img.jpg" alt="Burger" />
              </div>
              {floatingCards.map((c) => (
                <FloatingCard key={c.position} {...c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
