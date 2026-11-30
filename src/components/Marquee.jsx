const items = [
  'Crispy Fried Chicken',
  'Gourmet Burgers',
  'Artisan Pizzas',
  'Fresh Wraps & Rolls',
  'Loaded Fries',
  'Ice Cream Shakes',
  'Grilled Sandwiches',
]

export default function Marquee() {
  // The list is rendered twice so the track can loop seamlessly
  const doubled = [...items, ...items]
  return (
    <div className="mqsec">
      <div className="mqtrack">
        {doubled.map((text, i) => (
          <div className="mqitem" key={i}><i className="fas fa-circle"></i>{text}</div>
        ))}
      </div>
    </div>
  )
}
