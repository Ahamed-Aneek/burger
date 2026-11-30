import SectionHeader from './SectionHeader'
import CategoryCard from './CategoryCard'

const categories = [
  { img: '/img/category/1.jpg', name: 'All Items', count: '99 items', active: true },
  { img: '/img/category/2.jpg', name: 'Burgers', count: '24 items' },
  { img: '/img/category/3.jpg', name: 'Pizza', count: '18 items' },
  { img: '/img/category/4.jpg', name: 'Fried Chicken', count: '15 items' },
  { img: '/img/category/5.jpg', name: 'Wraps', count: '12 items' },
  { img: '/img/category/6.jpg', name: 'Desserts', count: '20 items' },
]

export default function Category() {
  return (
    <section id="category">
      <div className="container">
        <SectionHeader
          label="What We Offer"
          title={<>Browse by <span>Category</span></>}
          description="From sizzling burgers to exotic world cuisines - find your favourite in our menu"
        />
        <div className="row g-3 justify-content-center cat-row">
          {categories.map((c, index) => (
            <CategoryCard key={c.name} index={index} {...c} />
          ))}
        </div>
      </div>
    </section>
  )
}
