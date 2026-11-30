export default function ChefCard({ img, name, role, experience }) {
  return (
    <div className="col-sm-6 col-lg-3">
      <div className="chcard">
        <div className="chimg">
          <img src={img} alt="" />
          <div className="chsoc">
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
        <div className="chbody">
          <div className="chnm">{name}</div>
          <div className="chrole">{role}</div>
          <div className="chexp">{experience}</div>
        </div>
      </div>
    </div>
  )
}
