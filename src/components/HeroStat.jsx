export default function HeroStat({ value, unit, label }) {
  return (
    <div className="hstat">
      <span className="snum">{value}<em>{unit}</em></span>
      <small>{label}</small>
    </div>
  )
}
