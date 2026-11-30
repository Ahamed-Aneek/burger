import CountdownItem from './CountdownItem'

export default function SpecialOffer() {
  return (
    <section id="special">
      <div className="spbg"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="sptag"><i className="fas fa-bolt me-1"></i>Limited Time Offer</div>
            <h2 className="sptitle">
              Get 30% Off<br />Our Signature<br /><span>Burger</span> Meal
            </h2>
            <p className="spdesc">
              Don't miss our weekend special - grab our award-winning signature burger combo with loaded fries and a premium shake at an unbeatable price.
            </p>
            <div className="cdwrap">
              <CountdownItem id="cdH" value="08" label="Hours" />
              <CountdownItem id="cdM" value="45" label="Minutes" />
              <CountdownItem id="cdS" value="30" label="Seconds" />
            </div>
            <a href="#menu" className="btn-red"><i className="fas fa-shopping-cart"></i>Grab the Deal</a>
          </div>
          <div className="col-lg-6">
            <div className="spimgw">
              <div className="spglow"></div>
              <div className="sppbdg"><span className="old">$24.99</span><span className="np">$17.49</span></div>
              <img src="/img/off-img.jpg" alt="Special Burger" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
