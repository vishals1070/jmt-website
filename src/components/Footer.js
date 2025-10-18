import Link from 'next/link'
import { FaTruck, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa'

const quickLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
  { href: '/quote', label: 'Get Quote' }
]

const services = [
  'Road Transport',
  'Container Transport', 
  'Warehousing',
  'Specialized Goods'
]

const socialLinks = [
  { icon: FaFacebook, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' }
]

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="brand-logo">
                <FaTruck className="brand-icon" />
                <span className="brand-name">Jai Malhar Transport</span>
              </div>
              <p className="brand-description">
                Reliable, timely, and safe transport solutions across India. Your trusted logistics partner.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.href} 
                    className="social-link"
                    aria-label={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-links">
              <h3 className="footer-title">Quick Links</h3>
              <div className="links-list">
                {quickLinks.map((link, index) => (
                  <Link key={index} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="footer-services">
              <h3 className="footer-title">Services</h3>
              <div className="links-list">
                {services.map((service, index) => (
                  <span key={index} className="service-item">
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div className="footer-contact">
              <h3 className="footer-title">Contact Info</h3>
              <div className="contact-list">
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <span className="contact-text">+91 98765 43210</span>
                </div>
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span className="contact-text">info@jmttransport.com</span>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span className="contact-text">Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright">
              © 2024 Jai Malhar Transport. All rights reserved.
            </p>
            <div className="legal-links">
              <Link href="/privacy" className="legal-link">Privacy Policy</Link>
              <Link href="/terms" className="legal-link">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
          color: white;
          padding: var(--section-padding) 0 1rem;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--gap-lg);
          margin-bottom: var(--gap-md);
        }
        
        .footer-brand {
          max-width: 350px;
        }
        
        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        
        .brand-icon {
          font-size: 1.5rem;
          color: var(--secondary-orange);
        }
        
        .brand-name {
          font-size: var(--text-xl);
          font-weight: 700;
        }
        
        .brand-description {
          color: #d1d5db;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
        }
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: #d1d5db;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .social-link:hover {
          background: var(--secondary-orange);
          color: white;
          transform: translateY(-2px);
        }
        
        .footer-title {
          font-size: var(--text-lg);
          font-weight: 600;
          color: var(--secondary-orange);
          margin-bottom: 1rem;
        }
        
        .links-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        
        .footer-link {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.2s ease;
          font-size: var(--text-sm);
        }
        
        .footer-link:hover {
          color: var(--secondary-orange);
        }
        
        .service-item {
          color: #d1d5db;
          font-size: var(--text-sm);
        }
        
        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }
        
        .contact-icon {
          color: var(--secondary-orange);
          margin-top: 0.125rem;
          flex-shrink: 0;
        }
        
        .contact-text {
          color: #d1d5db;
          font-size: var(--text-sm);
        }
        
        .footer-bottom {
          border-top: 1px solid #374151;
          padding-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
          text-align: center;
        }
        
        .copyright {
          color: #9ca3af;
          font-size: var(--text-sm);
        }
        
        .legal-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
        }
        
        .legal-link {
          color: #d1d5db;
          text-decoration: none;
          font-size: var(--text-sm);
          transition: color 0.2s ease;
        }
        
        .legal-link:hover {
          color: var(--secondary-orange);
        }
        
        @media (min-width: 640px) {
          .footer-content {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
        }
        
        @media (min-width: 768px) {
          .footer-content {
            grid-template-columns: 2fr 1fr 1fr 1.5fr;
          }
        }
        
        @media (min-width: 1024px) {
          .footer-content {
            gap: var(--gap-lg);
          }
        }
      `}</style>
    </>
  )
}