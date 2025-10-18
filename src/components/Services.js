import Link from 'next/link'
import { Truck, Container, Package, Warehouse, MapPin, Settings } from 'lucide-react'

const services = [
  {
    icon: Truck,
    title: "Road Transport",
    description: "Pan-India coverage with dedicated fleets for fast delivery."
  },
  {
    icon: Container,
    title: "Container Transport",
    description: "Secure cargo handling for bulk and critical shipments."
  },
  {
    icon: Package,
    title: "Specialized Goods",
    description: "Perishable, fragile & hazardous — handled with specialized care."
  },
  {
    icon: Warehouse,
    title: "Warehousing & Packaging",
    description: "Reliable short & long-term storage and safe packaging solutions."
  },
  {
    icon: MapPin,
    title: "Real-time Tracking",
    description: "Advanced GPS tracking system for real-time shipment monitoring and updates."
  },
  {
    icon: Settings,
    title: "Custom Solutions",
    description: "Tailored logistics solutions for specific industry requirements and special projects."
  }
]

export default function Services() {
  return (
    <section style={{ padding: 'clamp(2rem, 5vw, 4rem) 0', background: 'linear-gradient(135deg, #f9fafb 0%, #ffffff 100%)' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 clamp(1rem, 3vw, 2rem)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(1.5rem, 4vw, 3rem)' }}>
          <p style={{
            fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: '#f97316',
            marginBottom: '0.5rem'
          }}>
            Our Expertise
          </p>
          <h2 style={{
            fontSize: 'clamp(2rem, 6vw, 2.5rem)',
            fontWeight: '800',
            color: '#111827',
            marginTop: '0.5rem'
          }}>
            Integrated Logistics Solutions
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(1rem, 3vw, 2rem)', marginBottom: 'clamp(1.5rem, 4vw, 3rem)' }}>
          {services.map((service, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: 'clamp(1rem, 3vw, 2rem)',
              borderRadius: 'clamp(0.5rem, 2vw, 1rem)',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              transition: 'all 0.3s ease',
              borderTop: '4px solid transparent',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)'
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
              e.currentTarget.style.borderTopColor = '#f97316'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              e.currentTarget.style.borderTopColor = 'transparent'
            }}>
              <service.icon size={36} style={{ color: '#f97316', marginBottom: '1rem', transition: 'transform 0.3s ease' }} />
              <h3 style={{ 
                fontSize: 'clamp(1.125rem, 3.5vw, 1.25rem)', 
                fontWeight: '700', 
                marginBottom: '0.5rem',
                color: '#111827'
              }}>
                {service.title}
              </h3>
              <p style={{ 
                color: '#6b7280', 
                lineHeight: '1.6',
                marginBottom: '1rem',
                flexGrow: 1
              }}>
                {service.description}
              </p>
              <Link href={`/services#${service.title.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`} style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: 'clamp(0.75rem, 2vw, 0.875rem)',
                fontWeight: '600',
                color: '#ea580c',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                marginTop: 'auto'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#c2410c'
                e.currentTarget.style.transform = 'translateX(4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#ea580c'
                e.currentTarget.style.transform = 'translateX(0)'
              }}>
                Learn More
                <svg style={{ width: '1rem', height: '1rem', marginLeft: '0.25rem', transition: 'transform 0.2s ease' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 'clamp(1.5rem, 4vw, 3rem)' }}>
          <Link href="/services" style={{
            display: 'inline-block',
            padding: 'clamp(0.5rem, 2vw, 0.75rem) clamp(1.5rem, 4vw, 2rem)',
            fontSize: 'clamp(1rem, 3vw, 1.125rem)',
            fontWeight: '700',
            borderRadius: '9999px',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            backgroundColor: '#1E3A8A',
            color: 'white',
            textDecoration: 'none',
            minHeight: '48px',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}>
            View All Services
          </Link>
        </div>
      </div>
      
      <style jsx>{`
        @media (max-width: 640px) {
          div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
            gap: clamp(0.5rem, 2vw, 1rem) !important;
          }
        }
        @media (min-width: 1200px) {
          div[style*="grid-template-columns"] {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  )
}