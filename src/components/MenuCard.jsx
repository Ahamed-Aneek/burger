import { useContext } from "react"
import { Context } from "../App"

export default function MenuCard({ img, alt, badge, badgeClass, category, title, description, price, oldPrice, reviews }) {
  const vals=useContext(Context)
  const insert=()=>{
    const obj={
      img,
    title,
    qty: 1,
    price,
    }
    const a=vals.state.productCart.some(e=>e.title===obj.title);
console.log(a,obj)
   if(a) return
    vals.dispatch({type:'insert',payload:obj})
  }
  return (
    <div className="col-sm-6 col-lg-4 mwrap">
      <div className="mcard">
        <div className="mimg">
          <img src={img} alt={alt} />
          {badge && (
            <div className={`mbdg${badgeClass ? ` ${badgeClass}` : ''}`}>
              {badge.icon && <i className="fas fa-star"></i>}{badge.icon ? ' ' : ''}{badge.text}
            </div>
          )}
          <div className="mhrt"><i className="far fa-heart"></i></div>
        </div>
        <div className="mbody">
          <div className="mcat">{category}</div>
          <div className="mtit">{title}</div>
          <div className="mdesc">{description}</div>
          <div className="mfoot">
            <div>
              <div className="mprice">
                {price}{oldPrice && <> <small>{oldPrice}</small></>}
              </div>
              <div className="mstars">
                <i className="fas fa-star"></i>{' '}
                <span style={{ color: '#bbb', fontSize: '.7rem' }}>({reviews})</span>
              </div>
            </div>
            <button className="madd" title="View Details" onClick={insert}><i className="fas fa-plus" ></i></button>
          </div>
        </div>
      </div>
    </div>
  )
}
