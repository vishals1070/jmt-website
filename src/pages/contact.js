import { useState } from 'react'
import Layout from '../components/Layout'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import { STRINGS } from '../constants/strings'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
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
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <Layout title="Contact Us - Jai Malhar Transport">
      {/* Hero Section */}
      <section style={{ backgroundColor: '#111827', color: 'var(--white)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Contact Us</h1>
          <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>
            Get in touch for all your transport and logistics needs
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
            {/* Contact Information */}
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-dark)' }}>Get In Touch</h2>
              
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <FaPhone style={{ fontSize: '1.5rem', color: 'var(--primary-blue)', marginRight: '1rem' }} />
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Phone</h3>
                    <p style={{ color: 'var(--text-light)' }}>+91 98765 43210</p>
                    <p style={{ color: 'var(--text-light)' }}>+91 87654 32109</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <FaEnvelope style={{ fontSize: '1.5rem', color: 'var(--primary-blue)', marginRight: '1rem' }} />
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Email</h3>
                    <p style={{ color: 'var(--text-light)' }}>info@jmttransport.com</p>
                    <p style={{ color: 'var(--text-light)' }}>quotes@jmttransport.com</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <FaMapMarkerAlt style={{ fontSize: '1.5rem', color: 'var(--primary-blue)', marginRight: '1rem', marginTop: '0.25rem' }} />
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Head Office</h3>
                    <p style={{ color: 'var(--text-light)' }}>
                      123 Transport Hub, Andheri East<br />
                      Mumbai, Maharashtra 400069<br />
                      India
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <FaClock style={{ fontSize: '1.5rem', color: 'var(--primary-blue)', marginRight: '1rem' }} />
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Business Hours</h3>
                    <p style={{ color: 'var(--text-light)' }}>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p style={{ color: 'var(--text-light)' }}>Sunday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Branch Offices */}
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Branch Offices</h3>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div style={{ padding: '1rem', backgroundColor: 'var(--light-gray)', borderRadius: '0.5rem' }}>
                    <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Delhi Branch</h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                      456 Logistics Park, Gurgaon, Haryana 122001<br />
                      Phone: +91 98765 43211
                    </p>
                  </div>
                  <div style={{ padding: '1rem', backgroundColor: 'var(--light-gray)', borderRadius: '0.5rem' }}>
                    <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Bangalore Branch</h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                      789 Tech Hub, Electronic City, Bangalore 560100<br />
                      Phone: +91 98765 43212
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-dark)' }}>Send us a Message</h2>
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.NAME} {STRINGS.REQUIRED}</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid var(--light-gray)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.PHONE} {STRINGS.REQUIRED}</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid var(--light-gray)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.EMAIL} {STRINGS.REQUIRED}</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid var(--light-gray)',
                      borderRadius: '0.5rem',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.SUBJECT}</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid var(--light-gray)',
                      borderRadius: '0.5rem',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{STRINGS.MESSAGE} {STRINGS.REQUIRED}</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid var(--light-gray)',
                      borderRadius: '0.5rem',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
                  {STRINGS.SEND_MESSAGE}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ backgroundColor: 'var(--light-gray)', padding: '3rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-dark)' }}>Find Us</h2>
          <div style={{
            width: '100%',
            height: '400px',
            backgroundColor: '#e5e7eb',
            borderRadius: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-light)'
          }}>
            <p>Interactive Map will be embedded here<br />
            (Google Maps integration for Head Office location)</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}