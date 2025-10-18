import Link from 'next/link'

export default function Hero() {
  return (
    <section style={{ 
      position: 'relative',
      padding: 'clamp(4rem, 10vw, 8rem) 0 clamp(5rem, 12vw, 10rem)',
      backgroundColor: '#111827',
      overflow: 'hidden',
      backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: 'clamp(500px, 80vh, 700px)',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#111827',
        opacity: 0.7
      }}></div>
      <div className="hero-content" style={{ position: 'relative', maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', textAlign: 'center', zIndex: 2 }}>
        <p style={{
          color: '#fb923c',
          fontWeight: '600',
          marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontSize: 'clamp(0.875rem, 2.5vw, 1rem)',
          display: 'inline-block',
          padding: '0.5rem 1rem',
          border: '1px solid rgba(251, 146, 60, 0.3)',
          borderRadius: '50px',
          background: 'rgba(251, 146, 60, 0.3)',
          backdropFilter: 'blur(10px)'
        }}>
          Jai Malhar Transport
        </p>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
          fontWeight: '800',
          color: 'white',
          lineHeight: '1.1',
          marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
          textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
        }}>
          Reliable Transport. Timely Delivery. Trusted Nationwide.
        </h1>
        <p style={{
          fontSize: 'clamp(1.125rem, 3.5vw, 1.25rem)',
          color: '#d1d5db',
          marginBottom: 'clamp(3.5rem, 7.5vw, 5rem)',
          maxWidth: '600px',
          margin: '0 auto',
          marginBottom: 'clamp(3.5rem, 7.5vw, 5rem)',
          lineHeight: '1.6'
        }}>
          Jai Malhar Transport (JMT) provides secure and efficient logistics solutions for businesses across India.
        </p>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(1rem, 3vw, 2rem)',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/quote" style={{
              padding: 'clamp(0.75rem, 2.5vw, 1rem) clamp(1.5rem, 4vw, 2rem)',
              fontSize: 'clamp(1rem, 3vw, 1.125rem)',
              fontWeight: '700',
              color: 'white',
              backgroundColor: '#f97316',
              textDecoration: 'none',
              borderRadius: '9999px',
              transition: 'all 0.3s ease',
              transform: 'scale(1)',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
              minWidth: '200px',
              textAlign: 'center',
              minHeight: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)'
            }}>
              Get a Quote
            </Link>
            <Link href="/contact" style={{
              padding: 'clamp(0.75rem, 2.5vw, 1rem) clamp(1.5rem, 4vw, 2rem)',
              fontSize: 'clamp(1rem, 3vw, 1.125rem)',
              fontWeight: '700',
              color: 'white',
              backgroundColor: 'transparent',
              textDecoration: 'none',
              borderRadius: '9999px',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              transition: 'all 0.3s ease',
              transform: 'scale(1)',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
              minWidth: '200px',
              textAlign: 'center',
              minHeight: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)'
            }}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .hero-content {
          opacity: 0;
          animation: fadeInUp 1s ease-out 0.3s forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (min-width: 640px) {
          div[style*="flex-direction: column"] {
            flex-direction: row !important;
          }
        }
        @media (max-width: 480px) {
          a[style*="min-width: 200px"] {
            min-width: 180px !important;
          }
        }
      `}</style>
    </section>
  )
}