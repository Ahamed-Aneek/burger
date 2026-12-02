export default function ChefCard({ img, name, role, experience }) {
  return (
    <div className="col-sm-6 col-lg-3">
      <div className="chcard">
        <div className="chimg">
          <img src={img} alt="" />
          <div className="chsoc">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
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
