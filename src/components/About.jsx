import FeatureItem from './FeatureItem'

const features = [
  {
    tone: 'r',
    icon: 'fa-leaf',
    title: '100% Fresh Ingredients',
    text: 'We source locally and sustainably. Every ingredient is hand-picked daily for maximum freshness.',
  },
  {
    tone: 'y',
    icon: 'fa-award',
    title: 'Award-Winning Recipes',
    text: 'Our signature recipes have won national culinary awards 5 years in a row.',
  },
  {
    tone: 'g',
    icon: 'fa-shipping-fast',
    title: 'Lightning-Fast Delivery',
    text: 'Order online and get hot, fresh food at your door in under 25 minutes, guaranteed.',
  },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="astack">
              <div className="aexp">
                <span className="anum">12+</span>
                <small>Years of<br />Excellence</small>
              </div>
              <div className="amain"><img src="/img/about1.jpg" alt="Restaurant" /></div>
              <div className="asm"><img src="/img/about2.jpg" alt="" /></div>
            </div>
          </div>
          <div className="col-lg-7">
            <span className="slbl">Our Story</span>
            <h2 className="stitle text-start">
              We Invite You to Visit<br />Our <span>Food Restaurant</span>
            </h2>
            <div className="sline lft"></div>
            <p className="sdesc mb-4">
              Founded in 2012, Sarab began as a small corner joint with a big dream - to serve food that brings people together. Today we're proud to serve thousands of happy customers every week with the same passion that started it all.
            </p>
            <div className="mb-4">
              {features.map((f) => (
                <FeatureItem key={f.title} {...f} />
              ))}
            </div>
            <a href="#menu" className="btn-red"><i className="fas fa-book-open"></i>View Full Menu</a>
          </div>
        </div>
      </div>
    </section>
  )
}
