import SectionHeader from './SectionHeader'
import TimelineItem from './TimelineItem'

const milestones = [
  {
    year: '2012',
    title: 'Evolution of Restaurants',
    text: 'Sarab opens its first 20-seat diner on Flavor Street. Within 3 months, lines stretch around the block every evening as word of our food spreads.',
  },
  {
    year: '2015',
    title: 'Fine Dining & The Concept',
    text: 'Expanding the vision - we introduced our signature tasting menu and hired our first Michelin-trained chef, elevating our craft to remarkable new heights.',
  },
  {
    year: '2019',
    title: 'Modern Fast Food Origins',
    text: 'Launched our signature fast-food line, merging gourmet quality with speed and convenience. Within 6 months we won 3 prestigious culinary awards nationally.',
  },
  {
    year: '2026',
    title: 'National Expansion',
    text: 'Now operating in 8 cities across the US with an online delivery platform handling 10,000+ orders weekly - and growing every single day.',
  },
]

export default function History() {
  return (
    <section id="history">
      <div className="container">
        <SectionHeader
          label="Our Journey"
          title={<>A History of <span>Restaurant</span></>}
          description="From humble beginnings to the city's most beloved restaurant - every chapter written with passion."
        />
        <div className="timeline">
          {milestones.map((m) => (
            <TimelineItem key={m.year} {...m} />
          ))}
        </div>
      </div>
    </section>
  )
}
