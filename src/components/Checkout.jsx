import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import './Checkout.css'

const Checkout = ({ onClose, onOrderComplete }) => {
  const { cartItems, getCartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const [currentStep, setCurrentStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderId, setOrderId] = useState('')

  const [customerDetails, setCustomerDetails] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    phone: '',
    dateOfBirth: '',
    emergencyContact: '',
    emergencyPhone: ''
  })

  const [billingAddress, setBillingAddress] = useState({
    street: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  })

  const [deliveryDetails, setDeliveryDetails] = useState({
    deliveryMethod: 'home_delivery',
    sameAsBilling: true,
    deliveryAddress: {
      street: '',
      apartment: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India'
    },
    deliveryNotes: '',
    preferredTime: 'morning'
  })

  const [insuranceDetails, setInsuranceDetails] = useState({
    hasInsurance: false,
    provider: '',
    policyNumber: '',
    groupNumber: '',
    copayAmount: ''
  })

  const [prescriptionInfo, setPrescriptionInfo] = useState({
    hasPresciptions: false,
    doctorName: '',
    doctorPhone: '',
    prescriptionFiles: []
  })

  const [paymentMethod, setPaymentMethod] = useState({
    method: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  })

  const [agreement, setAgreement] = useState({
    termsAccepted: false,
    hipaaAccepted: false,
    pharmacyConsent: false
  })

  const handleCustomerDetailsChange = (e) => {
    setCustomerDetails({
      ...customerDetails,
      [e.target.name]: e.target.value
    })
  }

  const handleBillingAddressChange = (e) => {
    setBillingAddress({
      ...billingAddress,
      [e.target.name]: e.target.value
    })
  }

  const handleDeliveryDetailsChange = (e) => {
    const { name, value, type, checked } = e.target
    if (name === 'sameAsBilling') {
      setDeliveryDetails({
        ...deliveryDetails,
        [name]: checked,
        deliveryAddress: checked ? billingAddress : deliveryDetails.deliveryAddress
      })
    } else if (name.startsWith('deliveryAddress.')) {
      const addressField = name.split('.')[1]
      setDeliveryDetails({
        ...deliveryDetails,
        deliveryAddress: {
          ...deliveryDetails.deliveryAddress,
          [addressField]: value
        }
      })
    } else {
      setDeliveryDetails({
        ...deliveryDetails,
        [name]: type === 'checkbox' ? checked : value
      })
    }
  }

  const handleInsuranceChange = (e) => {
    const { name, value, type, checked } = e.target
    setInsuranceDetails({
      ...insuranceDetails,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handlePrescriptionChange = (e) => {
    const { name, value, type, checked } = e.target
    setPrescriptionInfo({
      ...prescriptionInfo,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handlePaymentChange = (e) => {
    setPaymentMethod({
      ...paymentMethod,
      [e.target.name]: e.target.value
    })
  }

  const handleAgreementChange = (e) => {
    setAgreement({
      ...agreement,
      [e.target.name]: e.target.checked
    })
  }

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return customerDetails.firstName && customerDetails.lastName && 
               customerDetails.email && customerDetails.phone && customerDetails.dateOfBirth
      case 2:
        return billingAddress.street && billingAddress.city && 
               billingAddress.state && billingAddress.zipCode
      case 3:
        if (deliveryDetails.deliveryMethod === 'pickup') return true
        return deliveryDetails.sameAsBilling || 
               (deliveryDetails.deliveryAddress.street && deliveryDetails.deliveryAddress.city)
      case 4:
        // Insurance is optional
        return true
      case 5:
        // Check if any items require prescription
        const requiresPrescription = cartItems.some(item => item.prescription)
        if (requiresPrescription) {
          return prescriptionInfo.hasPresciptions && prescriptionInfo.doctorName
        }
        return true
      case 6:
        return paymentMethod.cardNumber && paymentMethod.expiryDate && 
               paymentMethod.cvv && paymentMethod.cardholderName
      case 7:
        return agreement.termsAccepted && agreement.hipaaAccepted && agreement.pharmacyConsent
      default:
        return true
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const calculateTotals = () => {
    const subtotal = getCartTotal()
    const tax = subtotal * 0.08 // 8% tax
    const deliveryFee = deliveryDetails.deliveryMethod === 'home_delivery' ? 5.99 : 0
    const insuranceDiscount = insuranceDetails.hasInsurance && insuranceDetails.copayAmount ? 
                             parseFloat(insuranceDetails.copayAmount) : 0
    const total = subtotal + tax + deliveryFee - insuranceDiscount
    
    return { subtotal, tax, deliveryFee, insuranceDiscount, total }
  }

  const processOrder = async () => {
    setIsProcessing(true)
    
    // Simulate order processing
    setTimeout(() => {
      const newOrderId = 'RX' + Date.now().toString().slice(-6)
      
      // Create order object
      const orderData = {
        id: newOrderId,
        customerId: 'CUST' + Date.now().toString().slice(-6),
        customerName: `${customerDetails.firstName} ${customerDetails.lastName}`,
        customerEmail: customerDetails.email,
        customerPhone: customerDetails.phone,
        dateOfBirth: customerDetails.dateOfBirth,
        emergencyContact: customerDetails.emergencyContact,
        emergencyPhone: customerDetails.emergencyPhone,
        orderDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        items: cartItems,
        subtotal,
        tax,
        deliveryFee,
        total,
        billingAddress,
        deliveryMethod: deliveryDetails.deliveryMethod,
        deliveryAddress: deliveryDetails.sameAsBilling ? 'Same as billing' : deliveryDetails.deliveryAddress,
        insurance: insuranceDetails,
        prescriptionInfo: prescriptionInfo.hasPresciptions ? prescriptionInfo : null,
        paymentMethod: `Credit Card ending in ${paymentMethod.cardNumber.slice(-4)}`
      }
      
      // Save order to localStorage (in real app, this would be sent to backend)
      const existingOrders = JSON.parse(localStorage.getItem('medicalStoreOrders') || '[]')
      existingOrders.unshift(orderData)
      localStorage.setItem('medicalStoreOrders', JSON.stringify(existingOrders))
      
      setOrderId(newOrderId)
      setOrderComplete(true)
      setIsProcessing(false)
      clearCart()
    }, 3000)
  }

  const { subtotal, tax, deliveryFee, insuranceDiscount, total } = calculateTotals()

  if (orderComplete) {
    return (
      <div className="checkout-modal-overlay">
        <div className="checkout-modal">
          <div className="order-success">
            <div className="success-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <div className="order-details">
              <p><strong>Order ID:</strong> {orderId}</p>
              <p><strong>Total Amount:</strong> ₹{total.toFixed(2)}</p>
              <p><strong>Estimated Delivery:</strong> 2-3 business days</p>
            </div>
            <div className="success-message">
              <p>Thank you for your order! Your prescription and medications will be prepared by our licensed pharmacists.</p>
              <p>You will receive an email confirmation shortly with tracking information.</p>
            </div>
            <div className="success-actions">
              <button className="btn btn-primary" onClick={onClose}>
                Continue Shopping
              </button>
              <button className="btn btn-outline">
                Track Order
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal">
        <div className="checkout-header">
          <h2>Secure Checkout</h2>
          <button className="checkout-close" onClick={onClose}>✕</button>
        </div>

        <div className="checkout-progress">
          <div className="progress-steps">
            {[1, 2, 3, 4, 5, 6, 7].map(step => (
              <div key={step} className={`progress-step ${currentStep >= step ? 'active' : ''}`}>
                <span>{step}</span>
              </div>
            ))}
          </div>
          <div className="progress-labels">
            <span>Customer</span>
            <span>Billing</span>
            <span>Delivery</span>
            <span>Insurance</span>
            <span>Prescription</span>
            <span>Payment</span>
            <span>Review</span>
          </div>
        </div>

        <div className="checkout-content">
          <div className="checkout-form">
            {/* Step 1: Customer Details */}
            {currentStep === 1 && (
              <div className="checkout-step">
                <h3>Customer Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      className="form-input"
                      value={customerDetails.firstName}
                      onChange={handleCustomerDetailsChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      className="form-input"
                      value={customerDetails.lastName}
                      onChange={handleCustomerDetailsChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={customerDetails.email}
                      onChange={handleCustomerDetailsChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      value={customerDetails.phone}
                      onChange={handleCustomerDetailsChange}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Date of Birth *</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      className="form-input"
                      value={customerDetails.dateOfBirth}
                      onChange={handleCustomerDetailsChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Emergency Contact</label>
                    <input
                      type="text"
                      name="emergencyContact"
                      className="form-input"
                      value={customerDetails.emergencyContact}
                      onChange={handleCustomerDetailsChange}
                      placeholder="Emergency contact name"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Emergency Phone</label>
                    <input
                      type="tel"
                      name="emergencyPhone"
                      className="form-input"
                      value={customerDetails.emergencyPhone}
                      onChange={handleCustomerDetailsChange}
                      placeholder="Emergency contact phone"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Billing Address */}
            {currentStep === 2 && (
              <div className="checkout-step">
                <h3>Billing Address</h3>
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label className="form-label">Street Address *</label>
                    <input
                      type="text"
                      name="street"
                      className="form-input"
                      value={billingAddress.street}
                      onChange={handleBillingAddressChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Apartment/Suite</label>
                    <input
                      type="text"
                      name="apartment"
                      className="form-input"
                      value={billingAddress.apartment}
                      onChange={handleBillingAddressChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      name="city"
                      className="form-input"
                      value={billingAddress.city}
                      onChange={handleBillingAddressChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State / Union Territory *</label>
                    <select
                      name="state"
                      className="form-input"
                      value={billingAddress.state}
                      onChange={handleBillingAddressChange}
                      required
                    >
                      <option value="">Select State</option>
                      <option value="AN">Andaman and Nicobar Islands</option>
                      <option value="AP">Andhra Pradesh</option>
                      <option value="AR">Arunachal Pradesh</option>
                      <option value="AS">Assam</option>
                      <option value="BR">Bihar</option>
                      <option value="CH">Chandigarh</option>
                      <option value="CT">Chhattisgarh</option>
                      <option value="DN">Dadra and Nagar Haveli</option>
                      <option value="DD">Daman and Diu</option>
                      <option value="DL">Delhi</option>
                      <option value="GA">Goa</option>
                      <option value="GJ">Gujarat</option>
                      <option value="HR">Haryana</option>
                      <option value="HP">Himachal Pradesh</option>
                      <option value="JK">Jammu and Kashmir</option>
                      <option value="JH">Jharkhand</option>
                      <option value="KA">Karnataka</option>
                      <option value="KL">Kerala</option>
                      <option value="LA">Ladakh</option>
                      <option value="LD">Lakshadweep</option>
                      <option value="MP">Madhya Pradesh</option>
                      <option value="MH">Maharashtra</option>
                      <option value="MN">Manipur</option>
                      <option value="ML">Meghalaya</option>
                      <option value="MZ">Mizoram</option>
                      <option value="NL">Nagaland</option>
                      <option value="OR">Odisha</option>
                      <option value="PY">Puducherry</option>
                      <option value="PB">Punjab</option>
                      <option value="RJ">Rajasthan</option>
                      <option value="SK">Sikkim</option>
                      <option value="TN">Tamil Nadu</option>
                      <option value="TS">Telangana</option>
                      <option value="TR">Tripura</option>
                      <option value="UP">Uttar Pradesh</option>
                      <option value="UK">Uttarakhand</option>
                      <option value="WB">West Bengal</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">PIN Code *</label>
                    <input
                      type="text"
                      name="zipCode"
                      className="form-input"
                      value={billingAddress.zipCode}
                      onChange={handleBillingAddressChange}
                      placeholder="6-digit PIN code"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Delivery Options */}
            {currentStep === 3 && (
              <div className="checkout-step">
                <h3>Delivery Information</h3>
                <div className="delivery-options">
                  <div className="delivery-option">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="home_delivery"
                      checked={deliveryDetails.deliveryMethod === 'home_delivery'}
                      onChange={handleDeliveryDetailsChange}
                    />
                    <label>
                      <strong>Home Delivery</strong> - ₹5.99
                      <span>Delivered to your doorstep in 2-3 business days</span>
                    </label>
                  </div>
                  <div className="delivery-option">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="pickup"
                      checked={deliveryDetails.deliveryMethod === 'pickup'}
                      onChange={handleDeliveryDetailsChange}
                    />
                    <label>
                      <strong>Store Pickup</strong> - Free
                      <span>Ready for pickup in 2-4 hours</span>
                    </label>
                  </div>
                </div>

                {deliveryDetails.deliveryMethod === 'home_delivery' && (
                  <>
                    <div className="checkbox-group">
                      <input
                        type="checkbox"
                        name="sameAsBilling"
                        checked={deliveryDetails.sameAsBilling}
                        onChange={handleDeliveryDetailsChange}
                      />
                      <label>Same as billing address</label>
                    </div>

                    {!deliveryDetails.sameAsBilling && (
                      <div className="form-grid">
                        <div className="form-group full-width">
                          <label className="form-label">Delivery Street Address</label>
                          <input
                            type="text"
                            name="deliveryAddress.street"
                            className="form-input"
                            value={deliveryDetails.deliveryAddress.street}
                            onChange={handleDeliveryDetailsChange}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <input
                            type="text"
                            name="deliveryAddress.city"
                            className="form-input"
                            value={deliveryDetails.deliveryAddress.city}
                            onChange={handleDeliveryDetailsChange}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">State / Union Territory</label>
                          <select
                            name="deliveryAddress.state"
                            className="form-input"
                            value={deliveryDetails.deliveryAddress.state}
                            onChange={(e) => {
                              const addressField = 'state';
                              setDeliveryDetails({
                                ...deliveryDetails,
                                deliveryAddress: {
                                  ...deliveryDetails.deliveryAddress,
                                  [addressField]: e.target.value
                                }
                              });
                            }}
                          >
                            <option value="">Select State</option>
                            <option value="AN">Andaman and Nicobar Islands</option>
                            <option value="AP">Andhra Pradesh</option>
                            <option value="AR">Arunachal Pradesh</option>
                            <option value="AS">Assam</option>
                            <option value="BR">Bihar</option>
                            <option value="CH">Chandigarh</option>
                            <option value="CT">Chhattisgarh</option>
                            <option value="DN">Dadra and Nagar Haveli</option>
                            <option value="DD">Daman and Diu</option>
                            <option value="DL">Delhi</option>
                            <option value="GA">Goa</option>
                            <option value="GJ">Gujarat</option>
                            <option value="HR">Haryana</option>
                            <option value="HP">Himachal Pradesh</option>
                            <option value="JK">Jammu and Kashmir</option>
                            <option value="JH">Jharkhand</option>
                            <option value="KA">Karnataka</option>
                            <option value="KL">Kerala</option>
                            <option value="LA">Ladakh</option>
                            <option value="LD">Lakshadweep</option>
                            <option value="MP">Madhya Pradesh</option>
                            <option value="MH">Maharashtra</option>
                            <option value="MN">Manipur</option>
                            <option value="ML">Meghalaya</option>
                            <option value="MZ">Mizoram</option>
                            <option value="NL">Nagaland</option>
                            <option value="OR">Odisha</option>
                            <option value="PY">Puducherry</option>
                            <option value="PB">Punjab</option>
                            <option value="RJ">Rajasthan</option>
                            <option value="SK">Sikkim</option>
                            <option value="TN">Tamil Nadu</option>
                            <option value="TS">Telangana</option>
                            <option value="TR">Tripura</option>
                            <option value="UP">Uttar Pradesh</option>
                            <option value="UK">Uttarakhand</option>
                            <option value="WB">West Bengal</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">PIN Code</label>
                          <input
                            type="text"
                            name="deliveryAddress.zipCode"
                            className="form-input"
                            value={deliveryDetails.deliveryAddress.zipCode}
                            onChange={(e) => {
                              const addressField = 'zipCode';
                              setDeliveryDetails({
                                ...deliveryDetails,
                                deliveryAddress: {
                                  ...deliveryDetails.deliveryAddress,
                                  [addressField]: e.target.value
                                }
                              });
                            }}
                            placeholder="6-digit PIN code"
                          />
                        </div>
                      </div>
                    )}

                    <div className="form-group">
                      <label className="form-label">Preferred Delivery Time</label>
                      <select
                        name="preferredTime"
                        className="form-input"
                        value={deliveryDetails.preferredTime}
                        onChange={handleDeliveryDetailsChange}
                      >
                        <option value="morning">Morning (9 AM - 12 PM)</option>
                        <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                        <option value="evening">Evening (5 PM - 8 PM)</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Delivery Notes</label>
                      <textarea
                        name="deliveryNotes"
                        className="form-textarea"
                        value={deliveryDetails.deliveryNotes}
                        onChange={handleDeliveryDetailsChange}
                        placeholder="Special delivery instructions..."
                        rows="3"
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 4: Insurance Information */}
            {currentStep === 4 && (
              <div className="checkout-step">
                <h3>Insurance Information (Optional)</h3>
                <div className="insurance-options">
                  <div className="insurance-option">
                    <input
                      type="radio"
                      name="hasInsurance"
                      value="true"
                      checked={insuranceDetails.hasInsurance === true}
                      onChange={() => setInsuranceDetails({...insuranceDetails, hasInsurance: true})}
                    />
                    <label>
                      <strong>I have health insurance</strong>
                      <span>Please provide your insurance details for coverage verification</span>
                    </label>
                  </div>
                  <div className="insurance-option">
                    <input
                      type="radio"
                      name="hasInsurance"
                      value="false"
                      checked={insuranceDetails.hasInsurance === false}
                      onChange={() => setInsuranceDetails({...insuranceDetails, hasInsurance: false})}
                    />
                    <label>
                      <strong>I'll pay out of pocket</strong>
                      <span>No insurance coverage will be applied</span>
                    </label>
                  </div>
                </div>

                {insuranceDetails.hasInsurance && (
                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Insurance Provider</label>
                      <input
                        type="text"
                        name="provider"
                        className="form-input"
                        value={insuranceDetails.provider}
                        onChange={handleInsuranceChange}
                        placeholder="e.g., Blue Cross, Aetna, Cigna"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Policy Number</label>
                      <input
                        type="text"
                        name="policyNumber"
                        className="form-input"
                        value={insuranceDetails.policyNumber}
                        onChange={handleInsuranceChange}
                        placeholder="Insurance policy number"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Group Number</label>
                      <input
                        type="text"
                        name="groupNumber"
                        className="form-input"
                        value={insuranceDetails.groupNumber}
                        onChange={handleInsuranceChange}
                        placeholder="Group number (if applicable)"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Copay Amount (₹)</label>
                      <input
                        type="number"
                        name="copayAmount"
                        className="form-input"
                        value={insuranceDetails.copayAmount}
                        onChange={handleInsuranceChange}
                        placeholder="Your copay amount"
                        min="0"
                        step="0.01"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Prescription Information */}
            {currentStep === 5 && (
              <div className="checkout-step">
                <h3>Prescription Information</h3>
                
                {cartItems.some(item => item.prescription) && (
                  <div className="prescription-alert">
                    <h4>⚠️ Prescription Required Items</h4>
                    <p>Some items in your cart require a valid prescription from a licensed healthcare provider.</p>
                  </div>
                )}

                <div className="prescription-items">
                  <h4>Items requiring prescription:</h4>
                  <ul>
                    {cartItems.filter(item => item.prescription).map(item => (
                      <li key={item.id}>{item.name} (Qty: {item.quantity})</li>
                    ))}
                  </ul>
                </div>

                {cartItems.some(item => item.prescription) && (
                  <>
                    <div className="checkbox-group">
                      <input
                        type="checkbox"
                        name="hasPresciptions"
                        checked={prescriptionInfo.hasPresciptions}
                        onChange={handlePrescriptionChange}
                      />
                      <label>I have valid prescriptions for the required items</label>
                    </div>

                    {prescriptionInfo.hasPresciptions && (
                      <div className="form-grid">
                        <div className="form-group">
                          <label className="form-label">Prescribing Doctor Name *</label>
                          <input
                            type="text"
                            name="doctorName"
                            className="form-input"
                            value={prescriptionInfo.doctorName}
                            onChange={handlePrescriptionChange}
                            placeholder="Dr. John Smith"
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Doctor's Phone Number</label>
                          <input
                            type="tel"
                            name="doctorPhone"
                            className="form-input"
                            value={prescriptionInfo.doctorPhone}
                            onChange={handlePrescriptionChange}
                            placeholder="(555) 123-4567"
                          />
                        </div>
                      </div>
                    )}

                    <div className="file-upload">
                      <input
                        type="file"
                        id="prescription-files"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      <label htmlFor="prescription-files">
                        <div style={{fontSize: '2rem', marginBottom: '10px'}}>📄</div>
                        <strong>Upload Prescription Images</strong>
                        <p>Click to upload or drag prescription images here</p>
                        <small>Accepted formats: PDF, JPG, PNG (Max 10MB each)</small>
                      </label>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 6: Payment Information */}
            {currentStep === 6 && (
              <div className="checkout-step">
                <h3>Payment Information</h3>
                <div className="payment-methods">
                  <div className="payment-method">
                    <input
                      type="radio"
                      name="method"
                      value="card"
                      checked={paymentMethod.method === 'card'}
                      onChange={handlePaymentChange}
                    />
                    <label>
                      <strong>💳 Credit/Debit Card</strong>
                      <span>Visa, MasterCard, American Express accepted</span>
                    </label>
                  </div>
                  <div className="payment-method">
                    <input
                      type="radio"
                      name="method"
                      value="insurance"
                      checked={paymentMethod.method === 'insurance'}
                      onChange={handlePaymentChange}
                    />
                    <label>
                      <strong>🏥 Insurance + Card</strong>
                      <span>Use insurance for covered items, card for remainder</span>
                    </label>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group full-width">
                    <label className="form-label">Cardholder Name *</label>
                    <input
                      type="text"
                      name="cardholderName"
                      className="form-input"
                      value={paymentMethod.cardholderName}
                      onChange={handlePaymentChange}
                      placeholder="Name as it appears on card"
                      required
                    />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Card Number *</label>
                    <input
                      type="text"
                      name="cardNumber"
                      className="form-input"
                      value={paymentMethod.cardNumber}
                      onChange={handlePaymentChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      required
                    />
                  </div>
                  <div className="card-row">
                    <div className="form-group">
                      <label className="form-label">Expiry Date *</label>
                      <input
                        type="text"
                        name="expiryDate"
                        className="form-input"
                        value={paymentMethod.expiryDate}
                        onChange={handlePaymentChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">CVV *</label>
                      <input
                        type="text"
                        name="cvv"
                        className="form-input"
                        value={paymentMethod.cvv}
                        onChange={handlePaymentChange}
                        placeholder="123"
                        maxLength="4"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 7: Review & Agreement */}
            {currentStep === 7 && (
              <div className="checkout-step">
                <h3>Review Order & Agreements</h3>
                
                <div className="order-review">
                  <h4>Order Summary</h4>
                  <div className="review-section">
                    <strong>Customer:</strong> {customerDetails.firstName} {customerDetails.lastName}<br/>
                    <strong>Email:</strong> {customerDetails.email}<br/>
                    <strong>Phone:</strong> {customerDetails.phone}
                  </div>
                  
                  <div className="review-section">
                    <strong>Delivery:</strong> {deliveryDetails.deliveryMethod === 'home_delivery' ? 'Home Delivery' : 'Store Pickup'}<br/>
                    {deliveryDetails.deliveryMethod === 'home_delivery' && (
                      <span>
                        <strong>Address:</strong> {deliveryDetails.sameAsBilling ? 
                          `${billingAddress.street}, ${billingAddress.city}, ${billingAddress.state} ${billingAddress.zipCode}` :
                          `${deliveryDetails.deliveryAddress.street}, ${deliveryDetails.deliveryAddress.city}, ${deliveryDetails.deliveryAddress.state} ${deliveryDetails.deliveryAddress.zipCode}`
                        }
                      </span>
                    )}
                  </div>

                  {insuranceDetails.hasInsurance && (
                    <div className="review-section">
                      <strong>Insurance:</strong> {insuranceDetails.provider}<br/>
                      <strong>Policy:</strong> {insuranceDetails.policyNumber}
                    </div>
                  )}

                  <div className="review-section">
                    <strong>Payment:</strong> {paymentMethod.method === 'card' ? 'Credit/Debit Card' : 'Insurance + Card'}<br/>
                    <strong>Card:</strong> **** **** **** {paymentMethod.cardNumber.slice(-4)}
                  </div>
                </div>

                <div className="agreements">
                  <h4>Required Agreements</h4>
                  
                  <div className="agreement-item">
                    <input
                      type="checkbox"
                      name="termsAccepted"
                      checked={agreement.termsAccepted}
                      onChange={handleAgreementChange}
                      required
                    />
                    <label>
                      <strong>Terms & Conditions:</strong> I agree to the terms and conditions of service, 
                      including medication dispensing policies and return procedures.
                    </label>
                  </div>

                  <div className="agreement-item">
                    <input
                      type="checkbox"
                      name="hipaaAccepted"
                      checked={agreement.hipaaAccepted}
                      onChange={handleAgreementChange}
                      required
                    />
                    <label>
                      <strong>HIPAA Privacy Notice:</strong> I acknowledge receipt of the HIPAA Privacy Notice 
                      and consent to the use and disclosure of my health information for treatment, payment, and operations.
                    </label>
                  </div>

                  <div className="agreement-item">
                    <input
                      type="checkbox"
                      name="pharmacyConsent"
                      checked={agreement.pharmacyConsent}
                      onChange={handleAgreementChange}
                      required
                    />
                    <label>
                      <strong>Pharmacy Consultation:</strong> I understand that pharmacist consultation is available 
                      and consent to receive medication counseling and drug interaction screening.
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="order-items">
              {cartItems.map(item => (
                <div key={item.id} className="order-item">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">x{item.quantity}</span>
                  <span className="item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="order-totals">
              <div className="total-line">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Tax:</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Delivery:</span>
                <span>₹{deliveryFee.toFixed(2)}</span>
              </div>
              {insuranceDiscount > 0 && (
                <div className="total-line discount">
                  <span>Insurance Discount:</span>
                  <span>-₹{insuranceDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="total-line final">
                <strong>
                  <span>Total:</span>
                  <span>₹{total.toFixed(2)}</span>
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="checkout-actions">
          {currentStep > 1 && (
            <button className="btn btn-outline" onClick={prevStep}>
              Previous
            </button>
          )}
          
          {currentStep < 7 ? (
            <button 
              className="btn btn-primary" 
              onClick={nextStep}
              disabled={!validateStep(currentStep)}
            >
              Next Step
            </button>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={processOrder}
              disabled={isProcessing || !validateStep(currentStep)}
            >
              {isProcessing ? (
                <>
                  <div className="spinner"></div>
                  Processing Order...
                </>
              ) : (
                'Place Order'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Checkout