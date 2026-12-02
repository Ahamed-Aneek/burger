const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081'

/**
 * Send checkout order data to the backend Express server to store in MySQL.
 * @param {Object} params
 * @param {string} params.customerName
 * @param {Array<{title: string, qty: number}>} params.items
 */
export async function saveOrderToBackend({ customerName, items }) {
  const response = await fetch(`${API_BASE_URL}/order`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      customerName,
      items: items.map((item) => ({
        title: item.title,
        qty: item.qty,
      })),
    }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }
  return data
}
