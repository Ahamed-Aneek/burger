import SectionHeader from './SectionHeader'
import ChefCard from './ChefCard'

const chefs = [
  { img: '/img/chefs/1.jpg', name: 'Alice Mortal', role: 'Head Chef', experience: '12 years experience' },
  { img: '/img/chefs/2.jpg', name: 'Michael Corn', role: 'Grill Master', experience: '8 years experience' },
  { img: '/img/chefs/3.jpg', name: 'Faz Chowdel', role: 'Pastry Chef', experience: '10 years experience' },
  { img: '/img/chefs/4.jpg', name: 'William Latnum', role: 'Pizza Artisan', experience: '9 years experience' },
]

export default function Chefs() {
  return (
    <section id="chefs">
      <div className="container">
        <SectionHeader label="The Culinary Team" title={<>Meet Our Expert <span>Chefs</span></>} />
        <div className="row g-4">
          {chefs.map((c) => (
            <ChefCard key={c.name} {...c} />
          ))}
        </div>
      </div>
    </section>
  )
}
