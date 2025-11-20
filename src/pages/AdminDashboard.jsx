import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'
import './AdminDashboard.css'

const AdminDashboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [dateFilter, setDateFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  // Redirect if not admin
  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  // Sample orders data (in real app, this would come from API)
  useEffect(() => {
    // Load orders from localStorage (real orders from checkout)
    const storedOrders = JSON.parse(localStorage.getItem('medicalStoreOrders') || '[]')
    
    const sampleOrders = [
      {
        id: 'RX001234',
        customerId: 'CUST001',
        customerName: 'John Smith',
        customerEmail: 'john.smith@email.com',
        customerPhone: '(555) 123-4567',
        dateOfBirth: '1985-03-15',
        emergencyContact: 'Jane Smith',
        emergencyPhone: '(555) 123-4568',
        orderDate: '2024-01-08',
        status: 'processing',
        items: [
          { name: 'Amoxicillin 250mg', quantity: 1, price: 45.50, prescription: true },
          { name: 'Paracetamol 500mg', quantity: 2, price: 25.99, prescription: false }
        ],
        subtotal: 97.48,
        tax: 7.80,
        deliveryFee: 5.99,
        total: 111.27,
        billingAddress: {
          street: '123 Main St',
          city: 'Springfield',
          state: 'CA',
          zipCode: '90210'
        },
        deliveryMethod: 'home_delivery',
        deliveryAddress: 'Same as billing',
        insurance: {
          hasInsurance: true,
          provider: 'Blue Cross',
          policyNumber: 'BC123456789',
          copayAmount: 15.00
        },
        prescriptionInfo: {
          doctorName: 'Dr. Michael Johnson',
          doctorPhone: '(555) 999-8888'
        },
        paymentMethod: 'Credit Card ending in 1234'
      },
      {
        id: 'RX001235',
        customerId: 'CUST002',
        customerName: 'Sarah Johnson',
        customerEmail: 'sarah.j@email.com',
        customerPhone: '(555) 234-5678',
        dateOfBirth: '1992-07-22',
        emergencyContact: 'Mike Johnson',
        emergencyPhone: '(555) 234-5679',
        orderDate: '2024-01-07',
        status: 'completed',
        items: [
          { name: 'Vitamin D3 1000IU', quantity: 1, price: 18.75, prescription: false },
          { name: 'Blood Pressure Monitor', quantity: 1, price: 89.99, prescription: false }
        ],
        subtotal: 108.74,
        tax: 8.70,
        deliveryFee: 0.00,
        total: 117.44,
        billingAddress: {
          street: '456 Oak Ave',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90028'
        },
        deliveryMethod: 'pickup',
        deliveryAddress: 'Store Pickup',
        insurance: {
          hasInsurance: false
        },
        paymentMethod: 'Credit Card ending in 5678'
      },
      {
        id: 'RX001236',
        customerId: 'CUST003',
        customerName: 'Robert Davis',
        customerEmail: 'r.davis@email.com',
        customerPhone: '(555) 345-6789',
        dateOfBirth: '1978-12-05',
        emergencyContact: 'Lisa Davis',
        emergencyPhone: '(555) 345-6790',
        orderDate: '2024-01-06',
        status: 'pending',
        items: [
          { name: 'Insulin Pen', quantity: 2, price: 125.00, prescription: true },
          { name: 'Thermometer Digital', quantity: 1, price: 24.50, prescription: false }
        ],
        subtotal: 274.50,
        tax: 21.96,
        deliveryFee: 5.99,
        total: 302.45,
        billingAddress: {
          street: '789 Pine St',
          city: 'San Diego',
          state: 'CA',
          zipCode: '92101'
        },
        deliveryMethod: 'home_delivery',
        deliveryAddress: 'Same as billing',
        insurance: {
          hasInsurance: true,
          provider: 'Aetna',
          policyNumber: 'AET987654321',
          copayAmount: 25.00
        },
        prescriptionInfo: {
          doctorName: 'Dr. Emily Chen',
          doctorPhone: '(555) 777-6666'
        },
        paymentMethod: 'Credit Card ending in 9012'
      }
    ]
    
    // Combine stored orders with sample orders
    const allOrders = [...storedOrders, ...sampleOrders]
    setOrders(allOrders)

    // Extract unique customers from all orders
    const uniqueCustomers = allOrders.reduce((acc, order) => {
      const existing = acc.find(c => c.id === order.customerId)
      if (!existing) {
        acc.push({
          id: order.customerId,
          name: order.customerName,
          email: order.customerEmail,
          phone: order.customerPhone,
          dateOfBirth: order.dateOfBirth,
          totalOrders: 1,
          totalSpent: order.total,
          lastOrderDate: order.orderDate,
          status: 'active'
        })
      } else {
        existing.totalOrders += 1
        existing.totalSpent += order.total
        if (new Date(order.orderDate) > new Date(existing.lastOrderDate)) {
          existing.lastOrderDate = order.orderDate
        }
      }
      return acc
    }, [])
    setCustomers(uniqueCustomers)
  }, [])

  const getFilteredOrders = () => {
    let filtered = orders

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    if (dateFilter !== 'all') {
      const today = new Date()
      const filterDate = new Date()
      
      switch (dateFilter) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0)
          filtered = filtered.filter(order => new Date(order.orderDate) >= filterDate)
          break
        case 'week':
          filterDate.setDate(today.getDate() - 7)
          filtered = filtered.filter(order => new Date(order.orderDate) >= filterDate)
          break
        case 'month':
          filterDate.setMonth(today.getMonth() - 1)
          filtered = filtered.filter(order => new Date(order.orderDate) >= filterDate)
          break
      }
    }

    return filtered
  }

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f59e0b'
      case 'processing': return '#3b82f6'
      case 'completed': return '#10b981'
      case 'cancelled': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const getDashboardStats = () => {
    const totalOrders = orders.length
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
    const pendingOrders = orders.filter(order => order.status === 'pending').length
    const completedOrders = orders.filter(order => order.status === 'completed').length
    
    return { totalOrders, totalRevenue, pendingOrders, completedOrders }
  }

  const stats = getDashboardStats()

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user.name}! Manage your medical store operations.</p>
        </div>
      </div>

      <div className="container">
        <div className="dashboard-tabs">
          <button 
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            📋 Orders
          </button>
          <button 
            className={`tab ${activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => setActiveTab('customers')}
          >
            👥 Customers
          </button>
          <button 
            className={`tab ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
          >
            📦 Inventory
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="dashboard-content">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📈</div>
                <div className="stat-info">
                  <h3>Total Orders</h3>
                  <p className="stat-number">{stats.totalOrders}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h3>Total Revenue</h3>
                  <p className="stat-number">₹{stats.totalRevenue.toFixed(2)}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>Pending Orders</h3>
                  <p className="stat-number">{stats.pendingOrders}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h3>Completed Orders</h3>
                  <p className="stat-number">{stats.completedOrders}</p>
                </div>
              </div>
            </div>

            <div className="recent-orders">
              <h2>Recent Orders</h2>
              <div className="orders-table">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map(order => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customerName}</td>
                        <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                        <td>₹{order.total.toFixed(2)}</td>
                        <td>
                          <span 
                            className="status-badge"
                            style={{ backgroundColor: getStatusColor(order.status) }}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <button 
                            className="btn-small btn-primary"
                            onClick={() => setSelectedOrder(order)}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="dashboard-content">
            <div className="filters">
              <div className="filter-group">
                <label>Filter by Date:</label>
                <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Filter by Status:</label>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="orders-list">
              <h2>All Orders ({getFilteredOrders().length})</h2>
              <div className="orders-table">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Date</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredOrders().map(order => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customerName}</td>
                        <td>{order.customerEmail}</td>
                        <td>{order.customerPhone}</td>
                        <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                        <td>{order.items.length} items</td>
                        <td>${order.total.toFixed(2)}</td>
                        <td>
                          <select 
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className="status-select"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td>
                          <button 
                            className="btn-small btn-primary"
                            onClick={() => setSelectedOrder(order)}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="dashboard-content">
            <div className="customers-list">
              <h2>Customer Database ({customers.length} customers)</h2>
              <div className="customers-table">
                <table>
                  <thead>
                    <tr>
                      <th>Customer ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Date of Birth</th>
                      <th>Total Orders</th>
                      <th>Total Spent</th>
                      <th>Last Order</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map(customer => (
                      <tr key={customer.id}>
                        <td>{customer.id}</td>
                        <td>{customer.name}</td>
                        <td>{customer.email}</td>
                        <td>{customer.phone}</td>
                        <td>{new Date(customer.dateOfBirth).toLocaleDateString()}</td>
                        <td>{customer.totalOrders}</td>
                        <td>₹{customer.totalSpent.toFixed(2)}</td>
                        <td>{new Date(customer.lastOrderDate).toLocaleDateString()}</td>
                        <td>
                          <span className="status-badge" style={{ backgroundColor: '#10b981' }}>
                            {customer.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div className="dashboard-content">
            <div className="inventory-section">
              <h2>Inventory Management</h2>
              <p>This section would contain product inventory management, stock levels, reorder alerts, and supplier information in a full implementation.</p>
              <div className="coming-soon">
                <div className="coming-soon-icon">🚧</div>
                <h3>Coming Soon</h3>
                <p>Inventory management features are being developed.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="order-details-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order Details - {selectedOrder.id}</h2>
              <button className="modal-close" onClick={() => setSelectedOrder(null)}>✕</button>
            </div>
            
            <div className="modal-content">
              <div className="order-info-grid">
                <div className="info-section">
                  <h3>Customer Information</h3>
                  <p><strong>Name:</strong> {selectedOrder.customerName}</p>
                  <p><strong>Email:</strong> {selectedOrder.customerEmail}</p>
                  <p><strong>Phone:</strong> {selectedOrder.customerPhone}</p>
                  <p><strong>Date of Birth:</strong> {new Date(selectedOrder.dateOfBirth).toLocaleDateString()}</p>
                  <p><strong>Emergency Contact:</strong> {selectedOrder.emergencyContact}</p>
                  <p><strong>Emergency Phone:</strong> {selectedOrder.emergencyPhone}</p>
                </div>

                <div className="info-section">
                  <h3>Order Information</h3>
                  <p><strong>Order Date:</strong> {new Date(selectedOrder.orderDate).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> 
                    <span 
                      className="status-badge ml-1"
                      style={{ backgroundColor: getStatusColor(selectedOrder.status) }}
                    >
                      {selectedOrder.status}
                    </span>
                  </p>
                  <p><strong>Delivery Method:</strong> {selectedOrder.deliveryMethod === 'home_delivery' ? 'Home Delivery' : 'Store Pickup'}</p>
                  <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod}</p>
                </div>

                <div className="info-section">
                  <h3>Billing Address</h3>
                  <p>{selectedOrder.billingAddress.street}</p>
                  <p>{selectedOrder.billingAddress.city}, {selectedOrder.billingAddress.state} {selectedOrder.billingAddress.zipCode}</p>
                </div>

                <div className="info-section">
                  <h3>Insurance Information</h3>
                  {selectedOrder.insurance.hasInsurance ? (
                    <>
                      <p><strong>Provider:</strong> {selectedOrder.insurance.provider}</p>
                      <p><strong>Policy Number:</strong> {selectedOrder.insurance.policyNumber}</p>
                      <p><strong>Copay Amount:</strong> ₹{selectedOrder.insurance.copayAmount?.toFixed(2)}</p>
                    </>
                  ) : (
                    <p>No insurance - Paying out of pocket</p>
                  )}
                </div>

                {selectedOrder.prescriptionInfo && (
                  <div className="info-section">
                    <h3>Prescription Information</h3>
                    <p><strong>Doctor:</strong> {selectedOrder.prescriptionInfo.doctorName}</p>
                    <p><strong>Doctor Phone:</strong> {selectedOrder.prescriptionInfo.doctorPhone}</p>
                  </div>
                )}
              </div>

              <div className="order-items-section">
                <h3>Order Items</h3>
                <table className="order-items-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                      <th>Prescription</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, index) => (
                      <tr key={index}>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>₹{item.price.toFixed(2)}</td>
                        <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                        <td>{item.prescription ? '✅ Required' : '❌ Not Required'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="order-totals-section">
                <div className="totals-grid">
                  <div>Subtotal: ₹{selectedOrder.subtotal.toFixed(2)}</div>
                  <div>Tax: ₹{selectedOrder.tax.toFixed(2)}</div>
                  <div>Delivery: ₹{selectedOrder.deliveryFee.toFixed(2)}</div>
                  <div className="total-final"><strong>Total: ₹{selectedOrder.total.toFixed(2)}</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard