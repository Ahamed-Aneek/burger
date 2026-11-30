export default function SectionHeader({ label, title, description, labelStyle, titleStyle }) {
  return (
    <div className="text-center mb-5">
      <span className="slbl" style={labelStyle}>{label}</span>
      <h2 className="stitle" style={titleStyle}>{title}</h2>
      <div className="sline"></div>
      {description && (
        <p className="sdesc mx-auto" style={{ maxWidth: '480px' }}>{description}</p>
      )}
    </div>
  )
}
