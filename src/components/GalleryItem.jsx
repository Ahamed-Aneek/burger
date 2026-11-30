export default function GalleryItem({ img, alt, title }) {
  return (
    <div className="gitem">
      <img src={img} alt={alt} />
      <div className="gover"><span><i className="fas fa-expand-alt"></i> {title}</span></div>
    </div>
  )
}
