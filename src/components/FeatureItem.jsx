export default function FeatureItem({ tone, icon, title, text }) {
  return (
    <div className="fti">
      <div className={`ftico ${tone}`}><i className={`fas ${icon}`}></i></div>
      <div>
        <h6>{title}</h6>
        <p>{text}</p>
      </div>
    </div>
  )
}
