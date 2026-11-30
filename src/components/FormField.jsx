export default function FormField({ label, name, type = 'text', placeholder, options, rows, required = false, col = 'col-sm-6' }) {
  const id = name || label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  let control
  if (options) {
    control = (
      <select id={id} name={name} className="fctrl" required={required}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    )
  } else if (rows) {
    control = <textarea id={id} name={name} className="fctrl" rows={rows} placeholder={placeholder} required={required}></textarea>
  } else {
    control = <input id={id} name={name} type={type} className="fctrl" placeholder={placeholder} required={required} />
  }

  return (
    <div className={col}>
      <label className="flbl" htmlFor={id}>{label}</label>
      {control}
    </div>
  )
}
