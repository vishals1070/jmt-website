import Layout from '../components/Layout'
import { FaEye, FaBullseye, FaHeart, FaCertificate } from 'react-icons/fa'

const values = [
  {
    icon: FaBullseye,
    title: "Reliability",
    description: "We deliver on our promises with consistent, dependable service that our clients can count on."
  },
  {
    icon: FaHeart,
    title: "Customer Focus",
    description: "Our clients' success is our priority. We tailor solutions to meet specific business needs."
  },
  {
    icon: FaCertificate,
    title: "Quality",
    description: "We maintain the highest standards in all aspects of our operations and service delivery."
  }
]

const team = [
  {
    name: "Malhar Jadhav",
    position: "Founder & CEO",
    description: "20+ years in logistics industry, leading JMT's vision and strategic growth."
  },
  {
    name: "Rajesh Patil",
    position: "Operations Director",
    description: "Expert in fleet management and operational excellence with 15+ years experience."
  },
  {
    name: "Sunita Sharma",
    position: "Customer Relations Head",
    description: "Ensuring exceptional customer service and building lasting client relationships."
  }
]

export default function About() {
  return (
    <Layout title="About Us - Jai Malhar Transport">
      {/* Hero Section */}
      <section style={{ backgroundColor: '#111827', color: 'var(--white)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>About JMT</h1>
          <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>
            Your trusted logistics partner since 2010
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', maxWidth: '800px', margin: '0 auto' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-dark)' }}>Our Story</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '1.5rem' }}>
                Founded in 2010 by Malhar Jadhav, Jai Malhar Transport began as a small family business with a single truck and a big dream. 
                Starting from Mumbai, we recognized the growing need for reliable, professional transport services across India.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '1.5rem' }}>
                Over the years, we've grown from a local transport service to a pan-India logistics solution provider. 
                Our commitment to timely delivery, cargo safety, and customer satisfaction has earned us the trust of over 500 businesses.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-light)' }}>
                Today, JMT operates a modern fleet of 50+ vehicles, serves 25+ cities, and continues to expand our services 
                to meet the evolving needs of Indian businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ backgroundColor: 'var(--light-gray)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' }}>
            <div style={{ textAlign: 'center' }}>
              <FaEye style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Our Vision</h3>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-light)' }}>
                To be India's most trusted and innovative logistics partner, connecting businesses 
                across the nation with reliable, efficient, and sustainable transport solutions.
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <FaBullseye style={{ fontSize: '3rem', color: 'var(--secondary-orange)', marginBottom: '1.5rem' }} />
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Our Mission</h3>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-light)' }}>
                To provide exceptional transport and logistics services that exceed customer expectations 
                through innovation, reliability, and unwavering commitment to safety and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {values.map((value, index) => (
              <div key={index} style={{ textAlign: 'center', padding: '2rem' }}>
                <value.icon style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '1.5rem' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>
                  {value.title}
                </h3>
                <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section" style={{ backgroundColor: 'var(--light-gray)' }}>
        <div className="container">
          <h2 className="section-title">Leadership Team</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {team.map((member, index) => (
              <div key={index} style={{
                backgroundColor: 'var(--white)',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-blue)',
                  margin: '0 auto 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  color: 'var(--white)',
                  fontWeight: 'bold'
                }}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-dark)' }}>
                  {member.name}
                </h3>
                <p style={{ color: 'var(--secondary-orange)', fontWeight: '600', marginBottom: '1rem' }}>
                  {member.position}
                </p>
                <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Certifications & Compliance</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div>
              <FaCertificate style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>ISO 9001:2015</h3>
              <p style={{ color: 'var(--text-light)' }}>Quality Management System</p>
            </div>
            <div>
              <FaCertificate style={{ fontSize: '3rem', color: 'var(--secondary-orange)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Transport License</h3>
              <p style={{ color: 'var(--text-light)' }}>All India Goods Carrier Permit</p>
            </div>
            <div>
              <FaCertificate style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Safety Certified</h3>
              <p style={{ color: 'var(--text-light)' }}>Road Safety & Environmental Compliance</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}