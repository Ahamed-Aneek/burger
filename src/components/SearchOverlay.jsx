const cats = [
  { label: 'All Items', img: '/img/menu/1.jpg', active: true },
  { label: 'Burgers', img: '/img/menu/1.jpg' },
  { label: 'Pizza', img: '/img/menu/2.jpg' },
  { label: 'Chicken', img: '/img/menu/3.jpg' },
  { label: 'Wraps', img: '/img/menu/4.jpg' },
  { label: 'Pasta', img: '/img/menu/5.jpg' },
  { label: 'Desserts', img: '/img/menu/6.jpg' },
]

const trending = ['Smash Burger', 'Nashville Chicken', 'Truffle Pizza', 'Lava Cake', 'Loaded Fries', 'Mango Shake']

export default function SearchOverlay() {
  return (
    <div id="searchOv">
      <button className="sovclose" id="searchClose"><i className="fas fa-times"></i></button>
      <div className="sovbox">
        <h4>What are you craving today?</h4>
        <div className="sovinput">
          <input type="text" id="searchInput" placeholder="Search burgers, pizza, chicken..." autoComplete="off" />
          <button><i className="fas fa-search"></i></button>
        </div>
        <div className="sovcats">
          {cats.map((c) => (
            <div className={`sovcat${c.active ? ' active' : ''}`} key={c.label}>
              <img src={c.img} alt="" />{c.label}
            </div>
          ))}
        </div>
        <div className="sovtrend">
          <p><i className="fas fa-fire me-1" style={{ color: 'var(--secondary)' }}></i>Trending Searches</p>
          {trending.map((t) => (
            <span className="ttag" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
