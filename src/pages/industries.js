import Layout from '../components/Layout'
import { FaIndustry, FaLeaf, FaShieldAlt, FaBoxes, FaTruck, FaCog } from 'react-icons/fa'

const industries = [
  {
    icon: FaIndustry,
    title: 'Manufacturing',
    description: 'Handling large components and critical supply chain logistics.'
  },
  {
    icon: FaShieldAlt,
    title: 'Pharmaceuticals',
    description: 'Temperature-controlled and time-critical delivery compliance.'
  },
  {
    icon: FaTruck,
    title: 'Automotive',
    description: 'Just-in-Time (JIT) parts delivery and finished vehicle transport.'
  },
  {
    icon: FaBoxes,
    title: 'FMCG & Retail',
    description: 'Fast-moving, high-volume shipments for regional distribution.'
  }
]

export default function Industries() {
  return (
    <Layout title="Industries We Serve - Jai Malhar Transport">
      <section style={{ backgroundColor: '#111827', color: 'var(--white)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Industries We Serve</h1>
          <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>
            Industry-specific logistics expertise for your business needs
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {industries.map((industry, index) => (
              <div key={index} style={{
                backgroundColor: 'var(--white)',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                <industry.icon style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-dark)' }}>
                  {industry.title}
                </h3>
                <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}