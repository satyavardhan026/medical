import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { products } from '../data/products'

const Home = () => {
  const { user } = useAuth()
  
  // Get featured products (first 6 products)
  const featuredProducts = products.slice(0, 6)

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Welcome to Arogya Medicare</h1>
          <p>
            Quality medicines, health products, and professional pharmaceutical services 
            delivered with care and expertise.
          </p>
          {!user ? (
            <Link to="/login" className="btn btn-secondary">
              Get Started
            </Link>
          ) : (
            <Link to="/products" className="btn btn-secondary">
              Shop Now
            </Link>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Why Choose Arogya Medicare?</h2>
          <div className="grid grid-cols-3">
            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon">💊</div>
                <h3>Quality Medicines</h3>
                <p>
                  We source all our medications from certified manufacturers and 
                  maintain strict quality control standards.
                </p>
              </div>
            </div>
            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon">👨‍⚕️</div>
                <h3>Expert Consultation</h3>
                <p>
                  Our qualified pharmacists are available to provide professional 
                  advice and guidance on medication usage.
                </p>
              </div>
            </div>
            <div className="card text-center">
              <div className="card-body">
                <div className="feature-icon">🚚</div>
                <h3>Fast Delivery</h3>
                <p>
                  Get your medicines delivered quickly and safely to your doorstep 
                  with our reliable delivery service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {user && (
        <section className="section bg-secondary">
          <div className="container">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">
              Discover our most popular and trusted healthcare products
            </p>
            <div className="grid grid-cols-3">
              {featuredProducts.map(product => (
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
                    <div className="product-price">${product.price}</div>
                    {!product.inStock && (
                      <div className="out-of-stock">Out of Stock</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <Link to="/products" className="btn btn-primary">
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Health Tips Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Health & Wellness Tips</h2>
          <div className="grid grid-cols-2">
            <div className="card">
              <div className="card-body">
                <h3>💡 Medication Safety</h3>
                <p>
                  Always read medication labels carefully and follow the prescribed 
                  dosage. Store medicines in a cool, dry place away from children.
                </p>
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <h3>🏃‍♂️ Stay Active</h3>
                <p>
                  Regular exercise can help prevent many health conditions. Aim for 
                  at least 30 minutes of moderate activity most days of the week.
                </p>
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <h3>🥗 Healthy Eating</h3>
                <p>
                  A balanced diet rich in fruits, vegetables, and whole grains can 
                  boost your immune system and overall health.
                </p>
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <h3>😴 Quality Sleep</h3>
                <p>
                  Getting 7-9 hours of quality sleep each night is essential for 
                  your body's healing and recovery processes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section bg-primary" style={{color: 'white'}}>
        <div className="container text-center">
          <h2 style={{color: 'white', marginBottom: '20px'}}>
            Need Help with Your Medication?
          </h2>
          <p style={{fontSize: '1.125rem', marginBottom: '30px', opacity: '0.9'}}>
            Our experienced pharmacists are here to help you with any questions 
            about your medications or health concerns.
          </p>
          <Link to="/contact" className="btn btn-secondary">
            Contact Our Pharmacists
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home