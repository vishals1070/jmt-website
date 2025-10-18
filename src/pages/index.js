import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import Services from '../components/Services'
import { FaUsers, FaTruck, FaMapMarkerAlt, FaStar, FaIndustry, FaLeaf, FaShieldAlt, FaBoxes, FaCog } from 'react-icons/fa'

const stats = [
  { icon: FaUsers, number: "500+", label: "Happy Clients" },
  { icon: FaTruck, number: "30+", label: "Fleet Vehicles" },
  { icon: FaMapMarkerAlt, number: "25+", label: "Cities Covered" },
  { icon: FaStar, number: "99%", label: "On-Time Delivery" }
]

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "ABC Manufacturing",
    text: "JMT has been our trusted logistics partner for over 3 years. Their reliability and professionalism are unmatched."
  },
  {
    name: "Priya Sharma",
    company: "XYZ Pharmaceuticals",
    text: "Excellent service for our temperature-sensitive shipments. Always on time and goods arrive in perfect condition."
  },
  {
    name: "Amit Patel",
    company: "Global Exports Ltd",
    text: "Their container transport service has streamlined our export operations. Highly recommended!"
  }
]

const industries = [
  { icon: FaIndustry, title: "Manufacturing", description: "Raw materials and finished goods transport" },
  { icon: FaLeaf, title: "Agriculture", description: "Fresh produce and agricultural products" },
  { icon: FaShieldAlt, title: "Pharmaceuticals", description: "Temperature-sensitive medical supplies" },
  { icon: FaBoxes, title: "FMCG", description: "Fast-moving consumer goods distribution" },
  { icon: FaTruck, title: "Automotive", description: "Auto parts and vehicle transportation" },
  { icon: FaCog, title: "Industrial", description: "Heavy machinery and equipment" }
]

const processSteps = [
  {
    number: "1",
    title: "Book Your Shipment",
    description: "Contact us via phone, email, or online form to book your transport service."
  },
  {
    number: "2", 
    title: "Pickup Scheduling",
    description: "We schedule pickup at your convenience and assign the appropriate vehicle."
  },
  {
    number: "3",
    title: "Safe Transit", 
    description: "Your goods are transported safely with real-time tracking and regular updates."
  },
  {
    number: "4",
    title: "Timely Delivery",
    description: "On-time delivery with proof of delivery and customer satisfaction confirmation."
  }
]

export default function Home() {
  const [currentStat, setCurrentStat] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])
  
  return (
    <>
      <Layout>
        <Hero />
        <Services />
        
        {/* Stats Section */}
        <section className="stats-section">
          <div className="container">
            <div className="stats-content">
              <div className="stats-text">
                <p className="section-subtitle jmt-advantage">The JMT Advantage</p>
                <h2 className="stats-title">Why Businesses Choose Jai Malhar Transport</h2>
                <p className="stats-description">
                  With a proven track record, advanced tracking technology, and a dedicated nationwide network, JMT is the name businesses trust for reliable logistics.
                </p>
              </div>
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-card">
                    <div className="stat-icon">
                      <stat.icon />
                    </div>
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="stats-carousel">
                <div className="stat-card">
                  <div className="stat-icon">
                    {React.createElement(stats[currentStat].icon)}
                  </div>
                  <div className="stat-number">{stats[currentStat].number}</div>
                  <div className="stat-label">{stats[currentStat].label}</div>
                </div>
                <div className="carousel-dots">
                  {stats.map((_, index) => (
                    <button
                      key={index}
                      className={`dot ${index === currentStat ? 'active' : ''}`}
                      onClick={() => setCurrentStat(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="process-section">
          <div className="container">
            <div className="section-header">
              <p className="section-subtitle">Our Process</p>
              <h2 className="section-title">Simple Steps to Reliable Delivery</h2>
            </div>
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <div key={index} className="process-step">
                  <div className="step-number">{step.number}</div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="industries-section">
          <div className="container">
            <div className="section-header">
              <p className="section-subtitle">Sectors We Serve</p>
              <h2 className="section-title">Industry-Specific Logistics Expertise</h2>
              <p className="section-description">
                Whatever your industry, JMT has the network, expertise and capacity to deliver your goods securely and efficiently.
              </p>
            </div>
            <div className="industries-grid">
              {industries.map((industry, index) => (
                <div key={index} className="industry-card">
                  <div className="industry-icon">
                    <industry.icon />
                  </div>
                  <h3 className="industry-title">{industry.title}</h3>
                  <p className="industry-description">{industry.description}</p>
                </div>
              ))}
            </div>
            <div className="industries-cta">
              <h3 className="cta-title">Need a Custom Solution?</h3>
              <p className="cta-text">
                If your sector isn't listed, <Link href="/contact" className="cta-link">contact us</Link> to discuss tailor-made logistics plans.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <div className="container">
            <div className="section-header">
              <p className="section-subtitle">Trusted Voices</p>
              <h2 className="section-title">What Our Clients Say</h2>
            </div>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-card">
                  <div className="testimonial-quote">
                    <svg className="quote-icon" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-company">{testimonial.company}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Ship with Confidence?</h2>
              <p className="cta-description">
                Get a free quote today and experience reliable transport solutions
              </p>
              <div className="cta-actions">
                <Link href="/quote" className="btn btn-secondary btn-lg">
                  Get Free Quote
                </Link>
                <Link href="/contact" className="btn btn-outline btn-lg cta-btn-outline">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Layout>

      <style jsx>{`
        /* Stats Section */
        .stats-section {
          padding: var(--section-padding) 0;
          background: white;
        }
        
        .stats-content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: var(--gap-lg);
          align-items: center;
        }
        
        .stats-text {
          text-align: left;
        }
        
        .stats-title {
          font-size: var(--text-3xl);
          font-weight: 800;
          color: var(--text-dark);
          margin-bottom: 1rem;
          line-height: 1.2;
        }
        
        .stats-description {
          font-size: var(--text-lg);
          color: var(--text-light);
          max-width: 600px;
          margin: 0 auto;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--gap-md);
          padding: var(--gap-md);
          background: linear-gradient(135deg, var(--primary-blue) 0%, #1d4ed8 100%);
          border-radius: clamp(0.75rem, 2vw, 1rem);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        
        .stat-card {
          text-align: center;
          color: white;
          padding: var(--gap-sm);
        }
        
        .stat-icon {
          font-size: var(--text-3xl);
          color: var(--secondary-orange);
          margin-bottom: 0.5rem;
        }
        
        .stat-number {
          font-size: clamp(2rem, 4vw, 2.5rem);
          font-weight: 800;
          margin-bottom: 0.25rem;
        }
        
        .stat-label {
          font-size: var(--text-xs);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #d1d5db;
        }
        
        /* Process Section */
        .process-section {
          padding: var(--section-padding) 0;
          background: var(--light-gray);
        }
        
        .section-header {
          text-align: center;
          margin-bottom: var(--gap-lg);
        }
        
        .section-description {
          font-size: var(--text-lg);
          color: var(--text-light);
          margin-top: 1rem;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .process-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--gap-md);
        }
        
        .process-step {
          text-align: center;
          padding: var(--gap-md);
        }
        
        .step-number {
          width: clamp(60px, 8vw, 80px);
          height: clamp(60px, 8vw, 80px);
          border-radius: 50%;
          background: var(--primary-blue);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--text-2xl);
          font-weight: bold;
          margin: 0 auto 1.5rem;
          box-shadow: 0 10px 25px rgba(30, 58, 138, 0.3);
        }
        
        .step-title {
          font-size: var(--text-xl);
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--text-dark);
        }
        
        .step-description {
          color: var(--text-light);
          line-height: 1.6;
        }
        
        /* Industries Section */
        .industries-section {
          padding: var(--section-padding) 0;
          background: white;
        }
        
        .industries-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--gap-md);
          margin-bottom: var(--gap-lg);
        }
        
        .industry-card {
          background: white;
          padding: var(--gap-md);
          border-radius: clamp(0.75rem, 2vw, 1rem);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          text-align: center;
          border-top: 4px solid transparent;
          transition: all 0.3s ease;
        }
        
        .industry-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          border-top-color: var(--secondary-orange);
        }
        
        .industry-icon {
          font-size: var(--text-4xl);
          color: var(--secondary-orange);
          margin-bottom: 1rem;
        }
        
        .industry-title {
          font-size: var(--text-xl);
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--text-dark);
        }
        
        .industry-description {
          color: var(--text-light);
        }
        
        .industries-cta {
          text-align: center;
          padding: var(--gap-md);
          background: #dbeafe;
          border-radius: clamp(0.5rem, 2vw, 0.75rem);
          border-left: 4px solid #3b82f6;
        }
        
        .cta-title {
          font-size: var(--text-xl);
          font-weight: 700;
          color: var(--text-dark);
          margin-bottom: 0.5rem;
        }
        
        .cta-text {
          font-size: var(--text-lg);
          color: #374151;
        }
        
        .cta-link {
          color: var(--secondary-orange);
          text-decoration: none;
          font-weight: 600;
        }
        
        .cta-link:hover {
          text-decoration: underline;
        }
        
        /* Testimonials Section */
        .testimonials-section {
          padding: var(--section-padding) 0;
          background: var(--light-gray);
        }
        
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--gap-md);
        }
        
        .testimonial-card {
          padding: var(--gap-md);
          background: #f9fafb;
          border-radius: clamp(0.5rem, 2vw, 0.75rem);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          border-top: 4px solid transparent;
          transition: all 0.3s ease;
        }
        
        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          border-top-color: var(--secondary-orange);
        }
        
        .testimonial-quote {
          margin-bottom: 1rem;
        }
        
        .quote-icon {
          width: 2.25rem;
          height: 2.25rem;
          color: var(--secondary-orange);
        }
        
        .testimonial-text {
          font-size: var(--text-lg);
          color: #374151;
          font-style: italic;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        
        .testimonial-author {
          border-top: 1px solid #e5e7eb;
          padding-top: 0.75rem;
        }
        
        .author-name {
          font-weight: 600;
          color: var(--text-dark);
        }
        
        .author-company {
          color: var(--text-light);
          font-size: var(--text-sm);
        }
        
        /* CTA Section */
        .cta-section {
          padding: var(--section-padding) 0;
          background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
          color: white;
        }
        
        .cta-content {
          text-align: center;
        }
        
        .cta-section .cta-title {
          font-size: var(--text-4xl);
          font-weight: 800;
          margin-bottom: 1rem;
          color: white;
        }
        
        .cta-description {
          font-size: var(--text-lg);
          margin-bottom: var(--gap-md);
          opacity: 0.9;
        }
        
        .cta-actions {
          display: flex;
          flex-direction: column;
          gap: var(--gap-sm);
          align-items: center;
        }
        
        .cta-btn-outline {
          background-color: transparent;
          border: 2px solid white;
          color: white;
        }
        
        .cta-btn-outline:hover {
          background-color: white;
          color: var(--text-dark);
        }
        
        @media (min-width: 640px) {
          .cta-actions {
            flex-direction: row;
            justify-content: center;
          }
        }
        
        .jmt-advantage {
          text-align: left;
        }
        
        .stats-carousel {
          display: none;
        }
        
        @media (max-width: 767px) {
          .stats-content {
            grid-template-columns: 1fr !important;
            text-align: center !important;
          }
          
          .stats-text {
            text-align: center !important;
          }
          
          .jmt-advantage {
            text-align: center !important;
          }
          
          .stats-grid {
            display: none !important;
          }
          
          .stats-carousel {
            display: block !important;
            padding: var(--gap-md);
            background: linear-gradient(135deg, var(--primary-blue) 0%, #1d4ed8 100%);
            border-radius: clamp(0.75rem, 2vw, 1rem);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          }
          
          .carousel-dots {
            display: flex;
            justify-content: center;
            gap: 0.5rem;
            margin-top: 1rem;
          }
          
          .dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            border: none;
            background: rgba(255, 255, 255, 0.4);
            cursor: pointer;
            transition: all 0.3s ease;
          }
          
          .dot.active {
            background: var(--secondary-orange);
            transform: scale(1.2);
          }
        }
        
        @media (min-width: 1200px) {
          .industries-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </>
  )
}