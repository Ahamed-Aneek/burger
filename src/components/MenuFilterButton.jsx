import { useContext } from "react"
import { Context } from "../App"

export default function MenuFilterButton({ label, active,index }) {
  const vals=useContext(Context)
  const select=(e)=>{
    vals.catRef.current=e.target.textContent
    console.log(vals.catRef.current)
    vals.dispatch({type:'set',payload:index})
  }
  return <button className={`filtbtn${active ? ' active' : ''}`} onClick={select}>{label}</button>
}
