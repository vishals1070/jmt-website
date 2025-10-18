import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Truck, Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()
  
  const isActive = (path) => router.pathname === path

  return (
    <header style={{ 
      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
      backdropFilter: 'blur(8px)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
      position: 'sticky', 
      top: 0, 
      zIndex: 50,
      borderBottom: '1px solid #f3f4f6'
    }}>
      <div className="container" style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', cursor: 'pointer' }}>
            <Truck size={32} style={{ color: '#1E3A8A' }} />
            <span style={{ 
              fontSize: '2rem', 
              fontWeight: '800', 
              color: '#111827',
              letterSpacing: '-0.025em'
            }}>
              Jai Malhar <span style={{ color: '#f97316' }}>Transport</span>
            </span>
          </Link>
          
          <div style={{ display: 'none' }} className="desktop-nav">
            <Link href="/" style={{ 
              padding: '0.5rem 1rem', 
              margin: '0 0.125rem',
              textDecoration: 'none', 
              color: isActive('/') ? 'white' : '#374151',
              backgroundColor: isActive('/') ? '#f97316' : 'transparent',
              fontWeight: '600',
              fontSize: '1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s ease'
            }} className="nav-item">Home</Link>
            <Link href="/about" style={{ 
              padding: '0.5rem 1rem', 
              margin: '0 0.125rem',
              textDecoration: 'none', 
              color: isActive('/about') ? 'white' : '#374151',
              backgroundColor: isActive('/about') ? '#f97316' : 'transparent',
              fontWeight: '600',
              fontSize: '1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s ease'
            }} className="nav-item">About Us</Link>
            <Link href="/services" style={{ 
              padding: '0.5rem 1rem', 
              margin: '0 0.125rem',
              textDecoration: 'none', 
              color: isActive('/services') ? 'white' : '#374151',
              backgroundColor: isActive('/services') ? '#f97316' : 'transparent',
              fontWeight: '600',
              fontSize: '1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s ease'
            }} className="nav-item">Services</Link>
            <Link href="/industries" style={{ 
              padding: '0.5rem 1rem', 
              margin: '0 0.125rem',
              textDecoration: 'none', 
              color: isActive('/industries') ? 'white' : '#374151',
              backgroundColor: isActive('/industries') ? '#f97316' : 'transparent',
              fontWeight: '600',
              fontSize: '1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s ease'
            }} className="nav-item">Industries</Link>
            <Link href="/gallery" style={{ 
              padding: '0.5rem 1rem', 
              margin: '0 0.125rem',
              textDecoration: 'none', 
              color: isActive('/gallery') ? 'white' : '#374151',
              backgroundColor: isActive('/gallery') ? '#f97316' : 'transparent',
              fontWeight: '600',
              fontSize: '1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s ease'
            }} className="nav-item">Gallery</Link>
            <Link href="/contact" style={{ 
              padding: '0.5rem 1rem', 
              margin: '0 0.125rem',
              textDecoration: 'none', 
              color: isActive('/contact') ? 'white' : '#374151',
              backgroundColor: isActive('/contact') ? '#f97316' : 'transparent',
              fontWeight: '600',
              fontSize: '1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s ease'
            }} className="nav-item">Contact</Link>
            <Link href="/quote" style={{
              marginLeft: '1rem',
              padding: '0.5rem 1.25rem',
              backgroundColor: '#f97316',
              color: 'white',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '1rem',
              borderRadius: '9999px',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
            }} className="cta-button">Get a Quote</Link>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ 
              display: 'block', 
              background: 'none', 
              border: 'none', 
              color: '#6b7280', 
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '0.5rem'
            }}
            className="mobile-menu-btn"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {isMenuOpen && (
          <div style={{ 
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: 'white',
            borderTop: '1px solid #e5e7eb',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            padding: '0.5rem 0'
          }} className="mobile-nav">
            <Link href="/" style={{ display: 'block', padding: '0.75rem 1.25rem', textDecoration: 'none', color: '#374151', fontWeight: '500' }} onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/about" style={{ display: 'block', padding: '0.75rem 1.25rem', textDecoration: 'none', color: '#374151', fontWeight: '500' }} onClick={() => setIsMenuOpen(false)}>About Us</Link>
            <Link href="/services" style={{ display: 'block', padding: '0.75rem 1.25rem', textDecoration: 'none', color: '#374151', fontWeight: '500' }} onClick={() => setIsMenuOpen(false)}>Services</Link>
            <Link href="/industries" style={{ display: 'block', padding: '0.75rem 1.25rem', textDecoration: 'none', color: '#374151', fontWeight: '500' }} onClick={() => setIsMenuOpen(false)}>Industries</Link>
            <Link href="/gallery" style={{ display: 'block', padding: '0.75rem 1.25rem', textDecoration: 'none', color: '#374151', fontWeight: '500' }} onClick={() => setIsMenuOpen(false)}>Gallery</Link>
            <Link href="/contact" style={{ display: 'block', padding: '0.75rem 1.25rem', textDecoration: 'none', color: '#374151', fontWeight: '500' }} onClick={() => setIsMenuOpen(false)}>Contact</Link>
            <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid #f3f4f6', marginTop: '0.5rem' }}>
              <Link href="/quote" style={{
                display: 'block',
                textAlign: 'center',
                padding: '0.75rem 1.25rem',
                backgroundColor: '#f97316',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '700',
                borderRadius: '9999px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }} onClick={() => setIsMenuOpen(false)}>Get a Quote</Link>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .container {
          padding: 0 1rem;
        }
        @media (min-width: 640px) {
          .container {
            padding: 0 1.5rem;
          }
        }
        @media (min-width: 1024px) {
          .container {
            padding: 0 2rem;
          }
          .desktop-nav {
            display: flex !important;
            align-items: center;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-nav {
            display: none !important;
          }
          .nav-item:hover {
            color: #f97316 !important;
            background-color: #f9fafb;
          }
          .cta-button:hover {
            background-color: #ea580c !important;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) !important;
          }
        }
        @media (max-width: 640px) {
          .container span {
            font-size: 1.5rem !important;
          }
        }
      `}</style>
    </header>
  )
}