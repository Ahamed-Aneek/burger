export default function FooterContactItem({ icon, label, value }) {
  return (
    <div className="fci">
      <div className="fciico"><i className={`fas ${icon}`}></i></div>
      <div className="fciinfo"><strong>{label}</strong>{value}</div>
    </div>
  )
}
