import emailjs from '@emailjs/browser'

const DEFAULT_RECIPIENT_EMAIL = 'aneekahamed58@gmail.com'

function getEmailJsConfig() {
  const {
    REACT_APP_EMAILJS_SERVICE_ID,
    REACT_APP_EMAILJS_TEMPLATE_ID,
    REACT_APP_EMAILJS_PUBLIC_KEY,
  } = process.env

  return {
    serviceId: REACT_APP_EMAILJS_SERVICE_ID?.trim(),
    templateId: REACT_APP_EMAILJS_TEMPLATE_ID?.trim(),
    publicKey: REACT_APP_EMAILJS_PUBLIC_KEY?.trim(),
  }
}

export function isEmailJsConfigured() {
  const { serviceId, templateId, publicKey } = getEmailJsConfig()
  return Boolean(serviceId && templateId && publicKey)
}

/**
 * Send a checkout order confirmation email via EmailJS.
 * @param {Object} params
 * @param {string} params.customerName
 * @param {string} params.customerEmail
 * @param {string} params.customerPhone
 * @param {string} params.deliveryAddress
 * @param {string} params.notes
 * @param {string} params.orderType
 * @param {Array} params.items
 * @param {number} params.subtotal
 * @param {number} params.deliveryFee
 * @param {number} params.tax
 * @param {number} params.total
 */
export async function sendCheckoutEmail({
  customerName,
  customerEmail,
  customerPhone,
  deliveryAddress,
  notes,
  orderType,
  items,
  subtotal,
  deliveryFee,
  tax,
  total,
}) {
  const { serviceId, templateId, publicKey } = getEmailJsConfig()

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      'EmailJS is not configured. Set REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, and REACT_APP_EMAILJS_PUBLIC_KEY in .env.local.'
    )
  }

  const orderItems = items.map((item) => `${item.title} x ${item.qty}`).join(', ')
  const orderDetails = items
    .map((item) => {
      const unitPrice = Number.parseFloat(item.price.slice(1)) || 0
      return `${item.title} x ${item.qty} — $${(unitPrice * item.qty).toFixed(2)}`
    })
    .join('\n')

  const templateParams = {
    to_email: DEFAULT_RECIPIENT_EMAIL,
    reply_to: customerEmail,
    customer_name: customerName,
    customer_email: customerEmail,
    customer_phone: customerPhone,
    delivery_address: orderType === 'Pickup' ? 'Pickup at restaurant' : deliveryAddress,
    notes: notes || 'None',
    order_type: orderType,
    order_items: orderItems,
    order_details: orderDetails,
    subtotal: `$${subtotal.toFixed(2)}`,
    delivery_fee: `$${deliveryFee.toFixed(2)}`,
    tax: `$${tax.toFixed(2)}`,
    total_amount: `$${total.toFixed(2)}`,
    order_date: new Date().toLocaleString(),
  }

  return emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
  })
}
