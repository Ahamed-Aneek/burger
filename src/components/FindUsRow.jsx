export default function FindUsRow({ icon, label, value }) {
  return (
    <div className="hrsrow">
      <span className="hrsday">
        <i className={`fas ${icon} me-2`} style={{ color: 'var(--secondary)' }}></i>{label}
      </span>
      <span className="hrstime" style={{ fontSize: '.8rem' }}>{value}</span>
    </div>
  )
}
