import SectionHeader from './SectionHeader'
import GalleryItem from './GalleryItem'

const items = [
  { img: '/img/portfolio/work1.jpg', alt: 'Burgers', title: 'Gourmet Burgers' },
  { img: '/img/portfolio/work2.jpg', alt: 'Pizza', title: 'Wood-Fired Pizza' },
  { img: '/img/portfolio/work3.jpg', alt: 'Chicken', title: 'Crispy Fried Chicken' },
  { img: '/img/portfolio/work4.jpg', alt: 'Desserts', title: 'Sweet Desserts' },
  { img: '/img/portfolio/work5.jpg', alt: 'Wraps', title: 'Fresh Wraps & Rolls' },
]

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="container">
        <SectionHeader label="Food Showcase" title={<>Let's See Our <span>Fast Food</span></>} />
        <div className="ggrid">
          {items.map((item) => (
            <GalleryItem key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
