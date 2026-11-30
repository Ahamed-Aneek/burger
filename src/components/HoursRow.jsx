const iconStyle = { color: 'var(--secondary)' }

export default function HoursRow({ day, time, open }) {
  return (
    <div className="hrsrow">
      <span className="hrsday"><i className="fas fa-calendar-day me-2" style={iconStyle}></i>{day}</span>
      <div className="d-flex align-items-center gap-2">
        <div className={`hdot ${open ? 'on' : 'off'}`}></div>
        <span className="hrstime" style={open ? undefined : { color: '#ff6b6b' }}>{time}</span>
      </div>
    </div>
  )
}
