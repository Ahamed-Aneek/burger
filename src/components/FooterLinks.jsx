export default function FooterLinks({ title, links }) {
  return (
    <div className="col-sm-6 col-lg-2">
      <div className="ftit">{title}</div>
      <ul className="flinks ps-0">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href}><i className="fas fa-chevron-right"></i>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
