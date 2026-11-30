export default function FloatingCard({ position, tone, icon, title, subtitle }) {
  return (
    <div className={`fcard ${position}`}>
      <div className={`fcoi ${tone}`}><i className={`fas ${icon}`}></i></div>
      <div>
        <span className="fcnum">{title}</span>
        <span className="fcsm">{subtitle}</span>
      </div>
    </div>
  )
}
