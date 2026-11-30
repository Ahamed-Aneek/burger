export default function TimelineItem({ year, title, text }) {
  const content = (
    <>
      <div className="tlyear">{year}</div>
      <h5>{title}</h5>
      <p>{text}</p>
    </>
  )
  return (
    <div className="tli">
      <div className="tl-left">{content}</div>
      <div className="tl-center"><div className="tldot"></div></div>
      <div className="tl-right">{content}</div>
    </div>
  )
}
