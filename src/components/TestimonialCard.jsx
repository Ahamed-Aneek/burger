export default function TestimonialCard({ img, name, role, text }) {
  return (
    <div className="swiper-slide">
      <div className="tescard">
        <div className="tesq">"</div>
        <div className="tess">
          {[0, 1, 2, 3, 4].map((i) => (
            <i className="fas fa-star" key={i}></i>
          ))}
        </div>
        <p className="testxt">{text}</p>
        <div className="tesauth">
          <img src={img} alt="" />
          <div>
            <div className="tesnm">{name}</div>
            <div className="tesrl">{role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
