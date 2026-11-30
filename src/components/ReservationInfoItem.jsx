const iconBoxStyle = {
  width: '46px',
  height: '46px',
  borderRadius: '11px',
  background: 'rgba(232,40,26,.2)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--primary)',
  fontSize: '1.1rem',
  flexShrink: 0,
}

const labelStyle = {
  display: 'block',
  color: '#ccc',
  fontSize: '.78rem',
  textTransform: 'uppercase',
  letterSpacing: '.8px',
}

export default function ReservationInfoItem({ icon, label, value }) {
  return (
    <div className="d-flex align-items-center gap-3">
      <div style={iconBoxStyle}><i className={`fas ${icon}`}></i></div>
      <div>
        <strong style={labelStyle}>{label}</strong>
        <span style={{ color: '#fff', fontSize: '.87rem' }}>{value}</span>
      </div>
    </div>
  )
}
