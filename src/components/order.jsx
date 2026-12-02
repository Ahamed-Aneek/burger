import SectionHeader from './SectionHeader'
import FormField from './FormField'
import { useContext, useState } from 'react'
import { Context } from '../App'
import { isEmailJsConfigured, sendCheckoutEmail } from '../services/emailService'
import { saveOrderToBackend } from '../services/orderService'

const methods = [
  { icon: 'fa-motorcycle', label: 'Delivery', hint: '30–40 min' },
  { icon: 'fa-store', label: 'Pickup', hint: '15–20 min' },
]

const DELIVERY_FEE = 3.5
const TAX_RATE = 0.08

export default function Order() {
  const vals = useContext(Context)
  const [orderMethod, setOrderMethod] = useState('Delivery')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const cartItems = vals.state.productCart
  const subTotal = cartItems.reduce(
    (acc, item) => acc + item.qty * (Number.parseFloat(item.price.slice(1)) || 0),
    0
  )
  const deliveryFee = cartItems.length > 0 && orderMethod === 'Delivery' ? DELIVERY_FEE : 0
  const tax = cartItems.length > 0 ? +(subTotal * TAX_RATE).toFixed(2) : 0
  const total = +(subTotal + deliveryFee + tax).toFixed(2)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus(null)

    if (cartItems.length === 0) {
      setStatus({
        type: 'error',
        message: 'Your bag is empty. Please add items from the menu before placing an order.',
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const customerName = String(formData.get('customer_name') || '').trim()
    const customerEmail = String(formData.get('customer_email') || '').trim()
    const deliveryAddress = String(formData.get('delivery_address') || '').trim()

    setIsSubmitting(true)
    try {
      await saveOrderToBackend({
        customerName,
        customerEmail,
        deliveryAddress,
        orderType: orderMethod,
        items: cartItems,
        total,
      })

      if (isEmailJsConfigured()) {
        await sendCheckoutEmail({
          customerName,
          customerEmail,
          customerPhone: String(formData.get('customer_phone') || '').trim(),
          deliveryAddress,
          notes: String(formData.get('notes') || '').trim(),
          orderType: orderMethod,
          items: cartItems,
          subtotal: subTotal,
          deliveryFee,
          tax,
          total,
        })
      }
      setStatus({
        type: 'success',
        message: 'Your order has been sent! We will confirm shortly.',
      })
      form.reset()
      vals.dispatch({ type: 'delete', payload: [] })
    } catch (error) {
      console.error('Order submission failed:', error)
      setStatus({
        type: 'error',
        message: error.message || 'We could not send your order. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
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
          {methods.map((method) => {
            const isActive = orderMethod === method.label
            return (
              <button
                key={method.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`o-method${isActive ? ' active' : ''}`}
                onClick={() => setOrderMethod(method.label)}
              >
                <span className="o-method-icon">
                  <i className={`fas ${method.icon}`} aria-hidden="true"></i>
                </span>
                <span>
                  <strong>{method.label}</strong>
                  <small>{method.hint}</small>
                </span>
              </button>
            )
          })}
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
                    label={orderMethod === 'Delivery' ? 'Delivery Address *' : 'Delivery Address (Optional for Pickup)'}
                    name="delivery_address"
                    placeholder="42 Flavor Street, Apt 4"
                    required={orderMethod === 'Delivery'}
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
                <ul className="o-totals">
                  <li>
                    <span>Subtotal</span>
                    <span>${subTotal.toFixed(2)}</span>
                  </li>
                  <li>
                    <span>Delivery</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </li>
                  <li>
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </li>
                  <li className="o-total">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </li>
                </ul>
                <button
                  className="btn-red w-100 justify-content-center"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <i className={`fas ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-shopping-bag'}`} aria-hidden="true"></i>
                  {isSubmitting ? 'Sending Order...' : 'Place Order'}
                </button>
                {status && (
                  <div
                    role="status"
                    style={{
                      marginTop: '12px',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      textAlign: 'center',
                      background: status.type === 'success' ? 'rgba(45, 106, 79, 0.1)' : 'rgba(214, 40, 40, 0.1)',
                      color: status.type === 'success' ? 'var(--green)' : 'var(--primary)',
                    }}
                  >
                    {status.message}
                  </div>
                )}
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
