const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081'

/**
 * Send checkout order data to the backend Express server to store in MySQL.
 * @param {Object} params
 * @param {string} params.customerName
 * @param {string} params.customerEmail
 * @param {string} params.deliveryAddress
 * @param {string} params.orderType
 * @param {Array<{title: string, qty: number}>} params.items
 * @param {number} params.total
 */
export async function saveOrderToBackend({
  customerName,
  customerEmail,
  deliveryAddress,
  orderType,
  items,
  total,
}) {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      customerName,
      customerEmail,
      deliveryAddress,
      orderType,
      items: items.map((item) => ({
        title: item.title,
        qty: item.qty,
      })),
      total,
    }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }
  return data
}

export async function fetchOrders() {
  const response = await fetch(`${API_BASE_URL}/orders`)
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }
  return Array.isArray(data) ? data : []
}
