import React, { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { products, categories } from '../data/products'
import Checkout from '../components/Checkout'

const Products = () => {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const { cartItems, addToCart, removeFromCart, updateQuantity, getCartTotal, getCartItemsCount, clearCart } = useCart()

  // Filter products based on search term and category
  useEffect(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory])

  const handleAddToCart = (product) => {
    if (product.inStock) {
      addToCart(product)
      // Show a brief confirmation
      const button = document.querySelector(`[data-product-id="${product.id}"]`)
      if (button) {
        const originalText = button.textContent
        button.textContent = 'Added!'
        button.style.backgroundColor = 'var(--success-color)'
        setTimeout(() => {
          button.textContent = originalText
          button.style.backgroundColor = ''
        }, 1000)
      }
    }
  }

  const CartModal = () => (
    <div className="cart-modal-overlay" onClick={() => setShowCart(false)}>
      <div className="cart-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Shopping Cart ({getCartItemsCount()} items)</h3>
          <button 
            className="cart-close"
            onClick={() => setShowCart(false)}
          >
            ✕
          </button>
        </div>
        
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="cart-item-image"
                    />
                    <div className="cart-item-details">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-price">₹{item.price} each</div>
                    </div>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-item-total">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      title="Remove item"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="cart-summary">
                <div className="cart-total">
                  Total: ₹{getCartTotal().toFixed(2)}
                </div>
                <div className="cart-actions">
                  <button 
                    className="btn btn-outline"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={() => {
                      setShowCart(false)
                      setShowCheckout(true)
                    }}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="text-center mb-4">
            <h1 className="section-title">Our Products</h1>
            <p className="section-subtitle">
              Browse our comprehensive selection of quality medicines and health products
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="search-filter-section">
            <div className="container">
              <div className="search-filter-container">
                <input
                  type="text"
                  placeholder="Search for medicines, vitamins, or health products..."
                  className="search-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                  className="filter-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <button 
                  className="btn btn-primary cart-toggle-btn"
                  onClick={() => setShowCart(true)}
                >
                  🛒 Cart ({getCartItemsCount()})
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-section">
            {filteredProducts.length === 0 ? (
              <div className="text-center">
                <h3>No products found</h3>
                <p className="text-secondary">
                  Try adjusting your search terms or category filter.
                </p>
              </div>
            ) : (
              <>
                <div className="results-info mb-3">
                  <p className="text-secondary">
                    Showing {filteredProducts.length} of {products.length} products
                    {selectedCategory !== 'All Categories' && ` in ${selectedCategory}`}
                  </p>
                </div>
                
                <div className="grid grid-cols-3">
                  {filteredProducts.map(product => (
                    <div key={product.id} className="product-card">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="product-image"
                      />
                      <div className="product-content">
                        <div className="product-category">{product.category}</div>
                        <h3 className="product-name">{product.name}</h3>
                        <p className="product-description">{product.description}</p>
                        
                        {product.prescription && (
                          <span className="prescription-badge">Prescription Required</span>
                        )}
                        
                        <div className="product-price">₹{product.price}</div>
                        
                        <div className="product-meta">
                          <small className="text-secondary">
                            Manufacturer: {product.manufacturer}
                          </small>
                          {product.expiryDate && (
                            <small className="text-secondary">
                              Expires: {new Date(product.expiryDate).toLocaleDateString()}
                            </small>
                          )}
                        </div>

                        <div className="product-actions">
                          {product.inStock ? (
                            <button
                              className="btn btn-primary"
                              data-product-id={product.id}
                              onClick={() => handleAddToCart(product)}
                            >
                              Add to Cart
                            </button>
                          ) : (
                            <button className="btn" disabled style={{backgroundColor: '#ccc'}}>
                              Out of Stock
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Important Notice */}
          <div className="alert alert-warning mt-4">
            <strong>Important Notice:</strong> Prescription medications require a valid prescription 
            from a licensed healthcare provider. Please consult with our pharmacists for any 
            questions about drug interactions or proper usage.
          </div>
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && <CartModal />}

      {/* Checkout Modal */}
      {showCheckout && (
        <Checkout 
          onClose={() => setShowCheckout(false)}
          onOrderComplete={() => {
            setShowCheckout(false)
            setShowCart(false)
          }}
        />
      )}

      {/* Cart Modal Styles */}
      <style jsx>{`
        .cart-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 20px;
        }

        .cart-modal {
          background: white;
          border-radius: 12px;
          width: 100%;
          max-width: 600px;
          max-height: 80vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .cart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          border-bottom: 1px solid var(--border-color);
        }

        .cart-header h3 {
          margin: 0;
          color: var(--text-primary);
        }

        .cart-close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--text-secondary);
          padding: 5px;
        }

        .cart-close:hover {
          color: var(--text-primary);
        }

        .cart-content {
          flex: 1;
          overflow-y: auto;
        }

        .cart-empty {
          padding: 40px;
          text-align: center;
          color: var(--text-secondary);
        }

        .cart-items {
          padding: 0 20px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 0;
          border-bottom: 1px solid var(--border-color);
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .cart-item-total {
          font-weight: 600;
          color: var(--secondary-color);
          min-width: 80px;
          text-align: right;
        }

        .remove-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
          padding: 5px;
          color: var(--error-color);
        }

        .remove-btn:hover {
          background-color: var(--bg-secondary);
          border-radius: 4px;
        }

        .cart-actions {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }

        .cart-actions .btn {
          flex: 1;
        }

        .product-meta {
          font-size: 0.8rem;
          margin-bottom: 15px;
        }

        .product-meta small {
          display: block;
          margin-bottom: 2px;
        }

        .cart-toggle-btn {
          white-space: nowrap;
        }

        @media (max-width: 768px) {
          .cart-modal {
            margin: 10px;
            max-height: 90vh;
          }

          .cart-item {
            flex-wrap: wrap;
            gap: 10px;
          }

          .cart-item-details {
            flex: 1;
            min-width: 150px;
          }

          .quantity-controls {
            order: 3;
          }

          .cart-item-total {
            order: 4;
            min-width: auto;
          }

          .remove-btn {
            order: 5;
          }
        }
      `}</style>
    </>
  )
}

export default Products