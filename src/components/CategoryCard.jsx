export default function CategoryCard({ img, name, count, active, index = 0 }) {
  return (
    <div className="col-6 col-sm-4 col-md-3 col-lg-2" style={{ '--i': index }}>
      <div className={`catcard${active ? ' active' : ''}`}>
        <div className="catimg-wrap">
          <img className="catimg" src={img} alt="" />
        </div>
        <div className="catnm">{name}</div>
        <div className="catct">{count}</div>
      </div>
    </div>
  )
}
