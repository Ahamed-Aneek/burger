import SectionHeader from './SectionHeader'
import FormField from './FormField'
import { useContext } from 'react'
import { Context } from '../App'
import emailjs from '@emailjs/browser'

const methods = [
  { icon: 'fa-motorcycle', label: 'Delivery', hint: '30–40 min', active: true },
  { icon: 'fa-store', label: 'Pickup', hint: '15–20 min', active: false },
]

const cart = [
  {
    img: '/img/menu/1.jpg',
    title: 'Classic Smash Burger',
    meta: 'Extra cheddar · No pickles',
    qty: 2,
    price: '$14.99',
  },
  {
    img: '/img/menu/2.jpg',
    title: 'Margherita Royale',
    meta: 'Medium · Extra basil',
    qty: 1,
    price: '$19.99',
  },
  {
    img: '/img/menu/5.jpg',
    title: 'Nutella Lava Cake',
    meta: 'With vanilla ice cream',
    qty: 1,
    price: '$8.99',
  },
]

const totals = [
  { label: 'Subtotal', value: '$58.96' },
  { label: 'Delivery', value: '$3.50' },
  { label: 'Tax', value: '$4.72' },
]

export default function Order() {
  const vals=useContext(Context)
  const subTotal=vals.state.productCart.length>0 ? vals.state.productCart.map(e=>e.qty*Number.parseFloat(e.price.slice(1))).reduce((acc,curr)=>acc+curr):0
  console.log(subTotal)
  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const { REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, REACT_APP_EMAILJS_PUBLIC_KEY } = process.env
    if (!REACT_APP_EMAILJS_SERVICE_ID || !REACT_APP_EMAILJS_TEMPLATE_ID || !REACT_APP_EMAILJS_PUBLIC_KEY) {
      window.alert('Order email is not configured yet. Please contact us directly.')
      return
    }

    try {
      await emailjs.sendForm(REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, form, {
        publicKey: REACT_APP_EMAILJS_PUBLIC_KEY,
      })
      window.alert('Your order has been sent. Thank you!')
      form.reset()
    } catch (error) {
      console.error('EmailJS order submission failed:', error)
      window.alert('We could not send your order. Please try again.')
    }
  }
  return (
    <section id="order">
      <div className="container">
        <SectionHeader
          label="Order Online"
          title={<>Place Your <span>Order</span></>}
          description="Choose delivery or pickup, review your bag, and complete checkout in a few steps."
        />

        <div className="o-methods" role="tablist" aria-label="Order type">
          {methods.map((method) => (
            <button
              key={method.label}
              type="button"
              className={`o-method${method.active ? ' active' : ''}`}
            >
              <span className="o-method-icon">
                <i className={`fas ${method.icon}`} aria-hidden="true"></i>
              </span>
              <span>
                <strong>{method.label}</strong>
                <small>{method.hint}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-lg-7">
            <div className="o-bag">
              <div className="o-bag-head">
                <h3>Your Bag</h3>
                <span>{vals.state.productCart.length} items</span>
              </div>
              <ul className="o-list">
                {vals.state.productCart.length>0 && vals.state.productCart.map((item) => (
                  <li className="o-item" key={item.title}>
                    <img src={item.img} alt="" />
                    <div className="o-item-body">
                      <div className="o-item-title">{item.title}</div>
                      <div className="o-item-meta">{item.meta}</div>
                      <div className="o-qty" aria-hidden="true">
                        <button type="button" onClick={()=>{
                          item.qty=item.qty-1
                          vals.dispatch({type:'add',payload:''})
                        }}>−</button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={()=>{
                          item.qty=item.qty+1                                   
                         vals.dispatch({type:'add',payload:''})
                        }}>+</button>
                      </div>
                    </div>
                    <div className="o-item-side">
                      <div className="o-item-price">{Number.parseFloat(item.price.slice(1))*item.qty}</div>
                      <button type="button" className="o-remove" title="Remove" onClick={()=>{
                        const updated=vals.state.productCart.filter((e)=>e.title!==item.title)
                         console.log(updated)
                        vals.dispatch({type:'delete', payload:updated})
                       
                      }}>
                        <i className="fas fa-trash-alt" aria-hidden="true"></i>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#menu" className="o-add-more">
                <i className="fas fa-plus" aria-hidden="true"></i>
                Add more from the menu
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <aside className="o-summary">
              <h3>Checkout</h3>
              <form className="o-form" onSubmit={handleSubmit}>
                <div className="row g-3">
                  <FormField label="Full Name *" name="customer_name" placeholder="John Doe" required />
                  <FormField label="Email *" name="customer_email" type="email" placeholder="you@example.com" required />
                  <FormField label="Phone *" name="customer_phone" type="tel" placeholder="+1 (800) 000-0000" required />
                  <FormField
                    label="Delivery Address *"
                    name="delivery_address"
                    placeholder="42 Flavor Street, Apt 4"
                    required
                    col="col-12"
                  />
                  <FormField
                    label="Notes"
                    name="notes"
                    rows={2}
                    placeholder="Gate code, allergies, extra napkins..."
                    col="col-12"
                  />
                </div>
                <input type="hidden" name="to_email" value="aneekahamed58@gmail.com" readOnly />
                <input type="hidden" name="order_items" value={vals.state.productCart.map((item) => `${item.title} x ${item.qty}`).join(', ') || 'No items in cart'} readOnly />
                <input type="hidden" name="order_details" value={vals.state.productCart.map((item) => `${item.title} x ${item.qty} — $${(Number.parseFloat(item.price.slice(1)) * item.qty).toFixed(2)}`).join('\n') || 'No items in cart'} readOnly />
                <ul className="o-totals">
                  <li>
                    <span>subtotal</span>
                    <span>${subTotal}</span>
                  </li>
                  {totals.slice(1).map((row) => (
                    <li key={row.label}>
                      <span>{row.label}</span>
                      <span>{row.value}</span>
                    </li>
                  ))}
                  <li className="o-total">
                    <span>Total</span>
                    <span>${subTotal>0 ? subTotal+3.5+4.72:0}</span>
                  </li>
                </ul>
                <button className="btn-red w-100 justify-content-center" type="submit">
                  <i className="fas fa-shopping-bag" aria-hidden="true"></i>
                  Place Order
                </button>
                <p className="o-pay-note">
                  <i className="fas fa-lock" aria-hidden="true"></i>
                  Pay on delivery or at pickup. Card checkout coming soon.
                </p>
              </form>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
