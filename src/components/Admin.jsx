import { useCallback, useContext, useEffect, useState } from 'react'
import { Context } from '../App'
import { fetchOrders } from '../services/orderService'
import { fetchUsers } from '../services/authService'

const CATEGORIES = ['Burgers', 'Pizza', 'Chicken', 'Wraps', 'Desserts', 'Pasta']

const EMPTY_FORM = {
  title: '',
  category: 'Burgers',
  price: '',
  oldPrice: '',
  img: '/img/menu/1.jpg',
  description: '',
  badgeText: '',
}

function normalizePrice(value) {
  const trimmed = String(value || '').trim()
  if (!trimmed) return ''
  return trimmed.startsWith('$') ? trimmed : `$${trimmed}`
}

export default function Admin() {
  const { state, dispatch } = useContext(Context)
  const [activeTab, setActiveTab] = useState('menu')
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingIndex, setEditingIndex] = useState(null)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [status, setStatus] = useState(null)
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [ordersError, setOrdersError] = useState(null)
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [usersError, setUsersError] = useState(null)

  const isAdmin = state.user?.user_name?.toLowerCase() === 'admin'

  const loadOrders = useCallback(async () => {
    setOrdersLoading(true)
    setOrdersError(null)
    try {
      const data = await fetchOrders()
      setOrders(data)
    } catch (error) {
      setOrdersError(error.message || 'Could not load orders.')
    } finally {
      setOrdersLoading(false)
    }
  }, [])

  const loadUsers = useCallback(async () => {
    setUsersLoading(true)
    setUsersError(null)
    try {
      const data = await fetchUsers()
      setUsers(data)
    } catch (error) {
      setUsersError(error.message || 'Could not load users.')
    } finally {
      setUsersLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isAdmin && activeTab === 'orders') {
      loadOrders()
    } else if (isAdmin && activeTab === 'users') {
      loadUsers()
    }
  }, [isAdmin, activeTab, loadOrders, loadUsers])

  const goToPage = (page, hash) => {
    window.location.hash = hash
    dispatch({ type: 'set_page', payload: page })
  }

  if (!isAdmin) {
    return (
      <section
        id="admin"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--cream, #fdf8f2)',
          padding: '48px 16px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '460px',
            background: '#fff',
            borderRadius: '20px',
            padding: '36px 32px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08)',
          }}
        >
          <div
            style={{
              width: '60px',
              height: '60px',
              margin: '0 auto 16px',
              borderRadius: '50%',
              background: 'rgba(214, 40, 40, 0.1)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
            }}
          >
            <i className="fas fa-lock" aria-hidden="true"></i>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
            Admin Access Only
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '24px' }}>
            {state.user
              ? `Signed in as "${state.user.user_name}". Only the admin account can manage menu items.`
              : 'Please sign in with the admin account to access this page.'}
          </p>
          <div className="d-flex gap-2 justify-content-center">
            <button
              type="button"
              className="btn-red"
              onClick={() => goToPage('login', '#login')}
            >
              Go to Login
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              style={{ borderRadius: '999px', padding: '10px 20px', fontWeight: 600 }}
              onClick={() => goToPage('home', '')}
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus(null)

    const title = form.title.trim()
    const price = normalizePrice(form.price)
    const oldPrice = normalizePrice(form.oldPrice)
    const description = form.description.trim()
    const img = form.img.trim() || '/img/menu/1.jpg'
    const badgeText = form.badgeText.trim()

    if (!title || !price || !description) {
      setStatus({ type: 'error', message: 'Title, price, and description are required.' })
      return
    }

    const duplicate = state.arr.some(
      (item, idx) =>
        idx !== editingIndex && item.title.toLowerCase() === title.toLowerCase()
    )
    if (duplicate) {
      setStatus({ type: 'error', message: `An item named "${title}" already exists.` })
      return
    }

    const existing = editingIndex !== null ? state.arr[editingIndex] : null
    const nextItem = {
      ...(existing || {}),
      img,
      alt: existing?.alt || form.category,
      category: form.category,
      title,
      description,
      price,
      reviews: existing?.reviews ?? 0,
    }

    if (oldPrice) {
      nextItem.oldPrice = oldPrice
    } else {
      delete nextItem.oldPrice
    }

    if (badgeText) {
      nextItem.badge = { icon: true, text: badgeText }
      nextItem.badgeClass = badgeText.toLowerCase() === 'new' ? 'new' : 'hot'
    } else {
      delete nextItem.badge
      delete nextItem.badgeClass
    }

    if (editingIndex !== null) {
      dispatch({ type: 'update_item', payload: { index: editingIndex, item: nextItem } })
      setStatus({ type: 'success', message: `Updated "${title}".` })
      setEditingIndex(null)
    } else {
      dispatch({ type: 'add_item', payload: nextItem })
      setStatus({ type: 'success', message: `Added "${title}" to the menu.` })
    }

    setForm(EMPTY_FORM)
  }

  const startEdit = (index) => {
    const item = state.arr[index]
    setEditingIndex(index)
    setForm({
      title: item.title || '',
      category: item.category || 'Burgers',
      price: item.price || '',
      oldPrice: item.oldPrice || '',
      img: item.img || '/img/menu/1.jpg',
      description: item.description || '',
      badgeText: item.badge?.text || '',
    })
    setStatus(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleRemove = (index, title) => {
    dispatch({ type: 'delete_item', payload: index })
    if (editingIndex === index) {
      setEditingIndex(null)
      setForm(EMPTY_FORM)
    } else if (editingIndex !== null && index < editingIndex) {
      setEditingIndex(editingIndex - 1)
    }
    setStatus({ type: 'success', message: `Removed "${title}".` })
  }

  const handleReset = () => {
    dispatch({ type: 'reset_items' })
    setEditingIndex(null)
    setForm(EMPTY_FORM)
    setStatus({ type: 'success', message: 'Menu restored to default items.' })
  }

  const filteredItems = state.arr
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => {
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter
      const q = search.trim().toLowerCase()
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })

  return (
    <section
      id="admin"
      style={{
        minHeight: '100vh',
        background: 'var(--cream, #fdf8f2)',
        padding: '32px 0 64px',
      }}
    >
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div className="blogo">
            <div className="bico"><i className="fas fa-utensils"></i></div>
            <div>
              <div className="bname">Sar<span>ab</span> Admin</div>
              <div className="bsub">Menu Management Dashboard</div>
            </div>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className={`btn ${activeTab === 'menu' ? 'btn-dark' : 'btn-outline-secondary'}`}
              style={{ borderRadius: '999px', fontWeight: 600 }}
              onClick={() => setActiveTab('menu')}
            >
              Menu Items
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'orders' ? 'btn-dark' : 'btn-outline-secondary'}`}
              style={{ borderRadius: '999px', fontWeight: 600 }}
              onClick={() => setActiveTab('orders')}
            >
              View Orders
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'users' ? 'btn-dark' : 'btn-outline-secondary'}`}
              style={{ borderRadius: '999px', fontWeight: 600 }}
              onClick={() => setActiveTab('users')}
            >
              View Users
            </button>
            {activeTab === 'menu' && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                style={{ borderRadius: '999px', fontWeight: 600 }}
                onClick={handleReset}
              >
                Reset Defaults
              </button>
            )}
            <button
              type="button"
              className="btn-red"
              onClick={() => goToPage('home', '')}
            >
              <i className="fas fa-arrow-left" aria-hidden="true"></i>
              Back to Store
            </button>
          </div>
        </div>

        {activeTab === 'users' ? (
          <div
            style={{
              background: '#fff',
              borderRadius: '18px',
              padding: '24px',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.06)',
            }}
          >
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
                All Users ({users.length})
              </h3>
              <button
                type="button"
                className="btn btn-outline-secondary"
                style={{ borderRadius: '999px', fontWeight: 600 }}
                onClick={loadUsers}
                disabled={usersLoading}
              >
                <i
                  className={`fas ${usersLoading ? 'fa-spinner fa-spin' : 'fa-sync-alt'} me-1`}
                  aria-hidden="true"
                ></i>
                Refresh
              </button>
            </div>

            {usersError && (
              <div
                role="alert"
                style={{
                  marginBottom: '16px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  background: 'rgba(214, 40, 40, 0.1)',
                  color: 'var(--primary)',
                }}
              >
                {usersError}
              </div>
            )}

            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Username</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, idx) => (
                    <tr key={`${u.user_name}-${idx}`}>
                      <td>{idx + 1}</td>
                      <td style={{ fontWeight: 700 }}>{u.user_name}</td>
                      <td>{u.user_name?.toLowerCase() === 'admin' ? 'Admin' : 'Customer'}</td>
                    </tr>
                  ))}
                  {!usersLoading && users.length === 0 && (
                    <tr>
                      <td colSpan={3} className="text-center text-muted py-4">
                        No users found in the database yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'orders' ? (
          <div
            style={{
              background: '#fff',
              borderRadius: '18px',
              padding: '24px',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.06)',
            }}
          >
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
                Customer Orders ({orders.length})
              </h3>
              <button
                type="button"
                className="btn btn-outline-secondary"
                style={{ borderRadius: '999px', fontWeight: 600 }}
                onClick={loadOrders}
                disabled={ordersLoading}
              >
                <i
                  className={`fas ${ordersLoading ? 'fa-spinner fa-spin' : 'fa-sync-alt'} me-1`}
                  aria-hidden="true"
                ></i>
                Refresh
              </button>
            </div>

            {ordersError && (
              <div
                role="alert"
                style={{
                  marginBottom: '16px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  background: 'rgba(214, 40, 40, 0.1)',
                  color: 'var(--primary)',
                }}
              >
                {ordersError}
              </div>
            )}

            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Items</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, idx) => (
                    <tr key={`${order.name}-${order.email}-${idx}`}>
                      <td>{idx + 1}</td>
                      <td style={{ fontWeight: 700 }}>{order.name}</td>
                      <td>{order.email || '—'}</td>
                      <td>{order.address || '—'}</td>
                      <td>{order.items}</td>
                      <td style={{ fontWeight: 700 }}>${order.price ?? 0}</td>
                    </tr>
                  ))}
                  {!ordersLoading && orders.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-4">
                        No orders found in the database yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
        <div className="row g-4 align-items-start">
          <div className="col-lg-4">
            <div
              style={{
                background: '#fff',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.06)',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
                {editingIndex !== null ? 'Update Item' : 'Add New Item'}
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="flbl" htmlFor="admin_title">Title *</label>
                  <input
                    id="admin_title"
                    type="text"
                    className="fctrl"
                    placeholder="e.g. Classic Smash Burger"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="flbl" htmlFor="admin_category">Category *</label>
                  <select
                    id="admin_category"
                    className="fctrl"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="flbl" htmlFor="admin_price">Price *</label>
                    <input
                      id="admin_price"
                      type="text"
                      className="fctrl"
                      placeholder="$14.99"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <label className="flbl" htmlFor="admin_old_price">Old Price</label>
                    <input
                      id="admin_old_price"
                      type="text"
                      className="fctrl"
                      placeholder="$18.99"
                      value={form.oldPrice}
                      onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="flbl" htmlFor="admin_img">Image Path</label>
                  <input
                    id="admin_img"
                    type="text"
                    className="fctrl"
                    placeholder="/img/menu/1.jpg"
                    value={form.img}
                    onChange={(e) => setForm({ ...form, img: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="flbl" htmlFor="admin_badge">Badge (Optional)</label>
                  <input
                    id="admin_badge"
                    type="text"
                    className="fctrl"
                    placeholder="Hot, New, Best Seller..."
                    value={form.badgeText}
                    onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="flbl" htmlFor="admin_description">Description *</label>
                  <textarea
                    id="admin_description"
                    className="fctrl"
                    rows={3}
                    placeholder="Describe ingredients and flavor..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    required
                  ></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn-red flex-grow-1 justify-content-center">
                    <i
                      className={`fas ${editingIndex !== null ? 'fa-save' : 'fa-plus'}`}
                      aria-hidden="true"
                    ></i>
                    {editingIndex !== null ? 'Update Item' : 'Add Item'}
                  </button>
                  {editingIndex !== null && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      style={{ borderRadius: '999px', fontWeight: 600 }}
                      onClick={() => {
                        setEditingIndex(null)
                        setForm(EMPTY_FORM)
                        setStatus(null)
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>

                {status && (
                  <div
                    role="status"
                    style={{
                      marginTop: '14px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      textAlign: 'center',
                      background:
                        status.type === 'success' ? 'rgba(45, 106, 79, 0.1)' : 'rgba(214, 40, 40, 0.1)',
                      color: status.type === 'success' ? 'var(--green)' : 'var(--primary)',
                    }}
                  >
                    {status.message}
                  </div>
                )}
              </form>
            </div>
          </div>

          <div className="col-lg-8">
            <div
              style={{
                background: '#fff',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.06)',
              }}
            >
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
                  Menu Items ({filteredItems.length})
                </h3>
                <div className="d-flex flex-wrap gap-2 w-100 w-md-auto" style={{ maxWidth: '380px' }}>
                  <input
                    type="text"
                    className="fctrl flex-grow-1"
                    style={{ minWidth: '140px', padding: '8px 12px' }}
                    placeholder="Search items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <select
                    className="fctrl"
                    style={{ width: '130px', padding: '8px 12px' }}
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="All">All</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.map(({ item, index }) => (
                      <tr key={item.title}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={item.img}
                              alt={item.title}
                              style={{
                                width: '48px',
                                height: '48px',
                                objectFit: 'cover',
                                borderRadius: '10px',
                              }}
                            />
                            <div>
                              <div style={{ fontWeight: 700 }}>{item.title}</div>
                              <div
                                style={{
                                  fontSize: '0.82rem',
                                  color: 'var(--muted)',
                                  maxWidth: '320px',
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                              >
                                {item.description}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>{item.category}</td>
                        <td>
                          <span style={{ fontWeight: 700 }}>{item.price}</span>
                          {item.oldPrice && (
                            <small className="text-muted text-decoration-line-through ms-2">
                              {item.oldPrice}
                            </small>
                          )}
                        </td>
                        <td className="text-end">
                          <div className="d-inline-flex gap-2">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => startEdit(index)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleRemove(index, item.title)}
                            >
                              Remove
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredItems.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center text-muted py-4">
                          No matching menu items found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  )
}
