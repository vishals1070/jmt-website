import Layout from '../components/Layout'
import { FaTruck, FaBoxes, FaShippingFast, FaWarehouse, FaMapMarkedAlt, FaCog, FaIndustry, FaLeaf, FaShieldAlt } from 'react-icons/fa'

const services = [
  {
    icon: FaTruck,
    title: "Road Transport",
    description: "Comprehensive road transport solutions across India with our modern fleet of trucks and experienced drivers.",
    features: [
      "Full Truck Load (FTL) and Less Than Truck Load (LTL)",
      "Inter-state and intra-state transport",
      "24/7 customer support and tracking",
      "Insurance coverage for all shipments"
    ]
  },
  {
    icon: FaBoxes,
    title: "Container Transport",
    description: "Secure container transportation for import/export and domestic cargo movement with specialized handling.",
    features: [
      "20ft and 40ft container handling",
      "Port to door and door to port services",
      "Custom clearance assistance",
      "Temperature-controlled containers available"
    ]
  },
  {
    icon: FaShippingFast,
    title: "Specialized Goods Transport",
    description: "Expert handling of perishable, fragile, and hazardous materials with specialized equipment and trained staff.",
    features: [
      "Temperature-controlled transport for perishables",
      "Fragile goods handling with extra care",
      "Hazardous materials transport (certified)",
      "Oversized cargo transportation"
    ]
  },
  {
    icon: FaWarehouse,
    title: "Warehousing & Storage",
    description: "Modern warehousing facilities with comprehensive storage, packaging, and inventory management services.",
    features: [
      "Climate-controlled storage facilities",
      "Inventory management systems",
      "Pick and pack services",
      "Cross-docking facilities"
    ]
  },
  {
    icon: FaMapMarkedAlt,
    title: "Real-time Tracking",
    description: "Advanced GPS tracking system providing real-time shipment monitoring and regular updates to customers.",
    features: [
      "Live GPS tracking of vehicles",
      "SMS and email notifications",
      "Online tracking portal",
      "Delivery confirmation with POD"
    ]
  },
  {
    icon: FaCog,
    title: "Custom Logistics Solutions",
    description: "Tailored logistics solutions designed to meet specific industry requirements and unique business needs.",
    features: [
      "Supply chain consulting",
      "Route optimization",
      "Dedicated fleet services",
      "Project cargo handling"
    ]
  }
]

const industries = [
  { icon: FaIndustry, name: "Manufacturing", description: "Raw materials and finished goods transport" },
  { icon: FaLeaf, name: "Agriculture", description: "Fresh produce and agricultural products" },
  { icon: FaShieldAlt, name: "Pharmaceuticals", description: "Temperature-sensitive medical supplies" },
  { icon: FaBoxes, name: "FMCG", description: "Fast-moving consumer goods distribution" },
  { icon: FaTruck, name: "Automotive", description: "Auto parts and vehicle transportation" },
  { icon: FaCog, name: "Industrial", description: "Heavy machinery and equipment" }
]

const process = [
  {
    step: "1",
    title: "Book Your Shipment",
    description: "Contact us via phone, email, or online form to book your transport service."
  },
  {
    step: "2",
    title: "Pickup Scheduling",
    description: "We schedule pickup at your convenience and assign the appropriate vehicle."
  },
  {
    step: "3",
    title: "Safe Transit",
    description: "Your goods are transported safely with real-time tracking and regular updates."
  },
  {
    step: "4",
    title: "Timely Delivery",
    description: "On-time delivery with proof of delivery and customer satisfaction confirmation."
  }
]

export default function Services() {
  return (
    <Layout title="Our Services - Jai Malhar Transport">
      {/* Hero Section */}
      <section style={{ backgroundColor: '#111827', color: 'var(--white)', padding: '4rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem' }}>Our Services</h1>
          <p style={{ fontSize: '1.25rem', opacity: '0.9' }}>
            Comprehensive transport and logistics solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">What We Offer</h2>
          <div style={{ display: 'grid', gap: '3rem' }}>
            {services.map((service, index) => (
              <div key={index} id={service.title.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')} style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem',
                alignItems: 'center',
                backgroundColor: index % 2 === 0 ? 'var(--white)' : 'var(--light-gray)',
                padding: '3rem 2rem',
                borderRadius: '1rem',
                scrollMarginTop: '200px'
              }}>
                <style jsx>{`
                  :global(html) {
                    scroll-behavior: auto !important;
                  }
                `}</style>
                <div>
                  <service.icon style={{ 
                    fontSize: '3rem', 
                    color: 'var(--primary-blue)', 
                    marginBottom: '1.5rem' 
                  }} />
                  <h3 style={{ 
                    fontSize: '2rem', 
                    fontWeight: '600', 
                    marginBottom: '1rem',
                    color: 'var(--text-dark)'
                  }}>
                    {service.title}
                  </h3>
                  <p style={{ 
                    fontSize: '1.1rem',
                    color: 'var(--text-light)', 
                    lineHeight: '1.6',
                    marginBottom: '1.5rem'
                  }}>
                    {service.description}
                  </p>
                </div>
                <div>
                  <h4 style={{ 
                    fontSize: '1.25rem', 
                    fontWeight: '600', 
                    marginBottom: '1rem',
                    color: 'var(--text-dark)'
                  }}>
                    Key Features:
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {service.features.map((feature, idx) => (
                      <li key={idx} style={{ 
                        marginBottom: '0.75rem',
                        paddingLeft: '1.5rem',
                        position: 'relative',
                        color: 'var(--text-light)'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: 0,
                          color: 'var(--secondary-orange)',
                          fontWeight: 'bold'
                        }}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ backgroundColor: 'var(--primary-blue)', color: 'var(--white)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Need a Custom Solution?</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: '0.9' }}>
            Contact us to discuss your specific transport and logistics requirements
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/quote" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Get Custom Quote
            </a>
            <a href="/contact" className="btn" style={{ 
              backgroundColor: 'transparent', 
              border: '2px solid var(--white)', 
              color: 'var(--white)',
              fontSize: '1.1rem', 
              padding: '1rem 2rem'
            }}>
              Discuss Requirements
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}