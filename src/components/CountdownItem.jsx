export default function CountdownItem({ id, value, label }) {
  return (
    <div className="cditem">
      <span className="cdnum" id={id}>{value}</span>
      <span className="cdlbl">{label}</span>
    </div>
  )
}
