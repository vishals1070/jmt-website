import { useState } from 'react'
import Layout from '../components/Layout'
import { FaCalculator, FaShippingFast } from 'react-icons/fa'
import { STRINGS } from '../constants/strings'

export default function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    pickupLocation: '',
    deliveryLocation: '',
    goodsType: '',
    weight: '',
    dimensions: '',
    urgency: '',
    additionalInfo: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    alert('Thank you for your quote request! Our team will contact you within 2 hours with a detailed quotation.')
    setFormData({
      name: '', email: '', phone: '', company: '', serviceType: '',
      pickupLocation: '', deliveryLocation: '', goodsType: '', weight: '',
      dimensions: '', urgency: '', additionalInfo: ''
    })
  }

  return (
    <Layout title="Get Quote - Jai Malhar Transport">
      {/* Hero Section */}
      <section style={{ backgroundColor: '#111827', color: 'var(--white)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <FaCalculator style={{ fontSize: '3rem', marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Get Free Quote</h1>
          <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>
            Fill out the form below and get a customized quote within 2 hours
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>
              {/* Personal Information */}
              <div style={{ 
                backgroundColor: 'var(--light-gray)', 
                padding: '2rem', 
                borderRadius: '1rem' 
              }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                  Contact Information
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.FULL_NAME} {STRINGS.REQUIRED}</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.PHONE_NUMBER} {STRINGS.REQUIRED}</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.EMAIL_ADDRESS} {STRINGS.REQUIRED}</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.COMPANY_NAME}</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Service Details */}
              <div style={{ 
                backgroundColor: 'var(--white)', 
                padding: '2rem', 
                borderRadius: '1rem',
                border: '2px solid var(--light-gray)'
              }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                  Service Requirements
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.SERVICE_TYPE} {STRINGS.REQUIRED}</label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    >
                      <option value="">{STRINGS.SELECT_SERVICE_TYPE}</option>
                      <option value="road-transport">Road Transport</option>
                      <option value="container-transport">Container Transport</option>
                      <option value="specialized-goods">Specialized Goods</option>
                      <option value="warehousing">Warehousing & Storage</option>
                      <option value="packaging">Packaging & Crating</option>
                      <option value="custom">Custom Solution</option>
                    </select>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.PICKUP_LOCATION} {STRINGS.REQUIRED}</label>
                      <input
                        type="text"
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        onChange={handleChange}
                        required
                        placeholder={STRINGS.CITY_STATE}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.DELIVERY_LOCATION} {STRINGS.REQUIRED}</label>
                      <input
                        type="text"
                        name="deliveryLocation"
                        value={formData.deliveryLocation}
                        onChange={handleChange}
                        required
                        placeholder={STRINGS.CITY_STATE}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.TYPE_OF_GOODS} {STRINGS.REQUIRED}</label>
                    <input
                      type="text"
                      name="goodsType"
                      value={formData.goodsType}
                      onChange={handleChange}
                      required
                      placeholder={STRINGS.ELECTRONICS_FURNITURE}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.APPROXIMATE_WEIGHT}</label>
                      <input
                        type="text"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        placeholder={STRINGS.WEIGHT_EXAMPLE}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.DIMENSIONS}</label>
                      <input
                        type="text"
                        name="dimensions"
                        value={formData.dimensions}
                        onChange={handleChange}
                        placeholder={STRINGS.DIMENSIONS_EXAMPLE}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #d1d5db',
                          borderRadius: '0.5rem',
                          fontSize: '1rem'
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.URGENCY_LEVEL}</label>
                    <select
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    >
                      <option value="">{STRINGS.SELECT_URGENCY}</option>
                      <option value="standard">Standard (3-5 days)</option>
                      <option value="express">Express (1-2 days)</option>
                      <option value="urgent">Urgent (Same day/Next day)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.ADDITIONAL_INFORMATION}</label>
                    <textarea
                      name="additionalInfo"
                      value={formData.additionalInfo}
                      onChange={handleChange}
                      rows="4"
                      placeholder={STRINGS.ADDITIONAL_INFO_PLACEHOLDER}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <button type="submit" className="btn btn-primary" style={{ 
                  fontSize: '1.1rem', 
                  padding: '1rem 3rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <FaShippingFast />
                  {STRINGS.GET_MY_QUOTE}
                </button>
                <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>
                  * We'll contact you within 2 hours with a detailed quotation
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Why Choose Us for Quotes */}
      <section className="section" style={{ backgroundColor: 'var(--light-gray)' }}>
        <div className="container">
          <h2 className="section-title">Why Get a Quote from JMT?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '2rem', 
                color: 'var(--primary-blue)', 
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                2 Hours
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Quick Response</h3>
              <p style={{ color: 'var(--text-light)' }}>Get detailed quotes within 2 hours</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '2rem', 
                color: 'var(--secondary-orange)', 
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                Free
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No Hidden Costs</h3>
              <p style={{ color: 'var(--text-light)' }}>Transparent pricing with no surprises</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '2rem', 
                color: 'var(--primary-blue)', 
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                Custom
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Tailored Solutions</h3>
              <p style={{ color: 'var(--text-light)' }}>Quotes customized to your specific needs</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}