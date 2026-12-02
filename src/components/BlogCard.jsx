export default function BlogCard({ img, day, month, tag, title, author, comments }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="blcard">
        <div className="blimg">
          <img src={img} alt="" />
          <div className="bldatebdg"><span className="bd">{day}</span><span className="bm">{month}</span></div>
        </div>
        <div className="blbody">
          <div className="bltag">{tag}</div>
          <div className="bltit"><a href="#blog">{title}</a></div>
          <div className="blmeta">
            <span><i className="fas fa-user"></i>{author}</span>
            <span><i className="fas fa-comment"></i>{comments} Comments</span>
          </div>
          <a href="#blog" className="blmore">Read More <i className="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  )
}
