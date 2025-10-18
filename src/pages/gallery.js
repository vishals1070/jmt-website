import Layout from '../components/Layout'
import { FaImage } from 'react-icons/fa'

const galleryItems = [
  'Fleet Photo 1', 'Warehouse Interior', 'Loading Bay', 'Trucks at Night',
  'Container Yard', 'Team Photo', 'Road Transport', 'Packaging Process'
]

export default function Gallery() {
  return (
    <Layout title="Gallery - Jai Malhar Transport">
      <section style={{ backgroundColor: '#111827', color: 'var(--white)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Gallery</h1>
          <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>
            See our fleet, warehouse facilities, and commitment to safe logistics in action
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {galleryItems.map((item, index) => (
              <div key={index} style={{
                aspectRatio: '1',
                backgroundColor: '#e5e7eb',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                color: '#6b7280',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                <FaImage style={{ fontSize: '3rem', marginBottom: '1rem' }} />
                <span style={{ fontWeight: '600', textAlign: 'center' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}