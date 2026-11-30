export default function ContactItem({ icon, label, children }) {
  return (
    <div className="ctitem">
      <div className="cticon"><i className={`fas ${icon}`}></i></div>
      <div className="ctinfo">
        <strong>{label}</strong>
        <span>{children}</span>
      </div>
    </div>
  )
}
