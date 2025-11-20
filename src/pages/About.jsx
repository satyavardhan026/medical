import React from 'react'

const About = () => {
  return (
    <div className="section">
      <div className="container">
        <div className="about-container">
          <div className="text-center mb-4">
            <h1 className="section-title">About Arogya Medicare</h1>
            <p className="section-subtitle">
              Your trusted partner in health and wellness since 2020
            </p>
          </div>

          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Arogya Medicare was founded with a simple mission: to provide accessible, 
              affordable, and high-quality healthcare products to our community. What 
              started as a small neighborhood pharmacy has grown into a trusted healthcare 
              destination, serving thousands of customers with dedication and care.
            </p>
            <p>
              We believe that good health should be accessible to everyone. That's why 
              we've built our business on the principles of trust, quality, and 
              exceptional customer service. Every product we sell undergoes rigorous 
              quality checks, and our team of qualified pharmacists is always ready 
              to provide expert advice and guidance.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              To improve the health and well-being of our community by providing 
              high-quality pharmaceutical products, professional healthcare services, 
              and expert guidance in a caring and accessible environment.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Vision</h2>
            <p>
              To be the most trusted and preferred healthcare partner in our community, 
              known for our commitment to quality, innovation, and exceptional customer 
              care in the pharmaceutical industry.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Values</h2>
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon">🎯</div>
                <h3>Quality First</h3>
                <p>
                  We source only the highest quality medicines and health products 
                  from certified and reputable manufacturers.
                </p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">💝</div>
                <h3>Customer Care</h3>
                <p>
                  Every customer is treated with respect, compassion, and receives 
                  personalized attention to their healthcare needs.
                </p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🔒</div>
                <h3>Trust & Integrity</h3>
                <p>
                  We maintain the highest standards of professional ethics and 
                  transparency in all our interactions.
                </p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🚀</div>
                <h3>Innovation</h3>
                <p>
                  We continuously evolve and adopt new technologies to better 
                  serve our customers' healthcare needs.
                </p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Our Services</h2>
            <div className="grid grid-cols-2">
              <div className="card">
                <div className="card-body">
                  <h3>💊 Prescription Medicines</h3>
                  <p>
                    Complete range of prescription medications with proper verification 
                    and pharmacist consultation to ensure safe and effective treatment.
                  </p>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h3>🏪 Over-the-Counter Products</h3>
                  <p>
                    Wide selection of OTC medications, vitamins, supplements, and 
                    health products for everyday wellness needs.
                  </p>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h3>🩺 Medical Devices</h3>
                  <p>
                    Quality medical equipment and devices including blood pressure 
                    monitors, thermometers, and diabetes care products.
                  </p>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h3>👨‍⚕️ Pharmacist Consultation</h3>
                  <p>
                    Professional advice from qualified pharmacists on medication 
                    usage, drug interactions, and health concerns.
                  </p>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h3>🚚 Home Delivery</h3>
                  <p>
                    Convenient and secure delivery service to bring your medications 
                    and health products directly to your doorstep.
                  </p>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h3>💳 Insurance Support</h3>
                  <p>
                    We work with most insurance providers to help you get the 
                    medications you need at affordable prices.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Why Choose Us?</h2>
            <div className="grid grid-cols-1">
              <div className="card">
                <div className="card-body">
                  <ul style={{listStyle: 'none', padding: 0}}>
                    <li style={{marginBottom: '15px', display: 'flex', alignItems: 'center'}}>
                      <span style={{marginRight: '10px', fontSize: '1.2rem'}}>✅</span>
                      Licensed and certified pharmacy with qualified pharmacists
                    </li>
                    <li style={{marginBottom: '15px', display: 'flex', alignItems: 'center'}}>
                      <span style={{marginRight: '10px', fontSize: '1.2rem'}}>✅</span>
                      Competitive prices and regular discounts on health products
                    </li>
                    <li style={{marginBottom: '15px', display: 'flex', alignItems: 'center'}}>
                      <span style={{marginRight: '10px', fontSize: '1.2rem'}}>✅</span>
                      Fast and reliable prescription fulfillment
                    </li>
                    <li style={{marginBottom: '15px', display: 'flex', alignItems: 'center'}}>
                      <span style={{marginRight: '10px', fontSize: '1.2rem'}}>✅</span>
                      Comprehensive health and wellness product selection
                    </li>
                    <li style={{marginBottom: '15px', display: 'flex', alignItems: 'center'}}>
                      <span style={{marginRight: '10px', fontSize: '1.2rem'}}>✅</span>
                      Convenient online ordering and home delivery
                    </li>
                    <li style={{marginBottom: '15px', display: 'flex', alignItems: 'center'}}>
                      <span style={{marginRight: '10px', fontSize: '1.2rem'}}>✅</span>
                      Personalized customer service and health consultations
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-4">
            <h3 style={{marginBottom: '20px'}}>Ready to Experience Better Healthcare?</h3>
            <p style={{marginBottom: '30px', color: 'var(--text-secondary)'}}>
              Join thousands of satisfied customers who trust Arogya Medicare for their healthcare needs.
            </p>
            <div style={{display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap'}}>
              <a href="/contact" className="btn btn-primary">Contact Us</a>
              <a href="/products" className="btn btn-outline">Browse Products</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About