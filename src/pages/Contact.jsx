import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')

    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('success')
      setIsSubmitting(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    }, 2000)
  }

  return (
    <div className="section">
      <div className="container">
        <div className="contact-container">
          <div className="text-center mb-4">
            <h1 className="section-title">Contact Us</h1>
            <p className="section-subtitle">
              Get in touch with our friendly team for any questions or assistance
            </p>
          </div>

          {/* Contact Information */}
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <h3>Visit Our Store</h3>
              <p>
                123 Health Street<br />
                Medical District, MD 12345<br />
                United States
              </p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <h3>Call Us</h3>
              <p>
                Main: +1 (555) 123-4567<br />
                Emergency: +1 (555) 123-4568<br />
                Fax: +1 (555) 123-4569
              </p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <h3>Email Us</h3>
              <p>
                General: info@arogyamedicare.com<br />
                Prescriptions: rx@arogyamedicare.com<br />
                Support: support@arogyamedicare.com
              </p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <h3>Store Hours</h3>
              <p>
                Monday - Friday: 8:00 AM - 10:00 PM<br />
                Saturday: 8:00 AM - 10:00 PM<br />
                Sunday: 9:00 AM - 6:00 PM<br />
                <small style={{color: 'var(--error-color)'}}>Emergency services available 24/7</small>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="card">
              <div className="card-header">
                <h2>Send us a Message</h2>
                <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              </div>
              <div className="card-body">
                {submitStatus === 'success' && (
                  <div className="alert alert-success">
                    Thank you for your message! We'll get back to you within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2">
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-input"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject" className="form-label">Subject *</label>
                      <select
                        id="subject"
                        name="subject"
                        className="form-input"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="prescription">Prescription Inquiry</option>
                        <option value="product">Product Information</option>
                        <option value="insurance">Insurance Questions</option>
                        <option value="delivery">Delivery Services</option>
                        <option value="complaint">Complaint or Concern</option>
                        <option value="general">General Question</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-textarea"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Please provide details about your inquiry..."
                      rows="6"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                    style={{ width: '100%' }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="spinner" style={{ width: '20px', height: '20px', margin: '0 10px 0 0' }}></div>
                        Sending Message...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="emergency-section">
            <div className="alert alert-warning">
              <h4 style={{margin: '0 0 10px 0'}}>🚨 Emergency Information</h4>
              <p style={{margin: 0}}>
                For medical emergencies, please call <strong>911</strong> immediately. 
                For urgent prescription needs after hours, call our emergency line at 
                <strong> +1 (555) 123-4568</strong>.
              </p>
            </div>
          </div>

          {/* Additional Services */}
          <div className="services-section">
            <h2 className="text-center mb-3">Additional Services</h2>
            <div className="grid grid-cols-2">
              <div className="card">
                <div className="card-body text-center">
                  <div className="feature-icon">💉</div>
                  <h3>Vaccination Services</h3>
                  <p>
                    We offer flu shots, COVID-19 vaccines, and other immunizations. 
                    Schedule an appointment for convenient vaccination services.
                  </p>
                  <button className="btn btn-outline">Schedule Vaccination</button>
                </div>
              </div>

              <div className="card">
                <div className="card-body text-center">
                  <div className="feature-icon">🩺</div>
                  <h3>Health Screenings</h3>
                  <p>
                    Basic health screenings including blood pressure checks, 
                    diabetes monitoring, and wellness consultations.
                  </p>
                  <button className="btn btn-outline">Book Screening</button>
                </div>
              </div>

              <div className="card">
                <div className="card-body text-center">
                  <div className="feature-icon">📋</div>
                  <h3>Prescription Transfers</h3>
                  <p>
                    Easily transfer your prescriptions from other pharmacies. 
                    We handle all the paperwork for a smooth transition.
                  </p>
                  <button className="btn btn-outline">Transfer Prescription</button>
                </div>
              </div>

              <div className="card">
                <div className="card-body text-center">
                  <div className="feature-icon">🚚</div>
                  <h3>Delivery Services</h3>
                  <p>
                    Free local delivery for prescriptions and health products. 
                    Same-day delivery available for urgent needs.
                  </p>
                  <button className="btn btn-outline">Learn More</button>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="map-section">
            <h2 className="text-center mb-3">Find Us</h2>
            <div className="card">
              <div className="card-body">
                <div style={{
                  background: 'linear-gradient(45deg, #f0f9ff, #e0f2fe)',
                  padding: '60px 20px',
                  textAlign: 'center',
                  borderRadius: '8px',
                  border: '2px dashed var(--border-color)'
                }}>
                  <div style={{fontSize: '3rem', marginBottom: '20px'}}>🗺️</div>
                  <h3>Interactive Map</h3>
                  <p style={{color: 'var(--text-secondary)', marginBottom: '20px'}}>
                    In a real application, this would show an interactive map with our store location, 
                    parking information, and nearby landmarks.
                  </p>
                  <button className="btn btn-primary">View in Google Maps</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact