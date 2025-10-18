import Head from 'next/head'
import Header from './Header'
import Footer from './Footer'

export default function Layout({ children, title = "Jai Malhar Transport - Reliable Transport Solutions Across India" }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="JMT provides reliable, timely, and safe transport solutions across India. Road transport, container transport, warehousing, and specialized goods handling." />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="keywords" content="transport, logistics, road transport, container transport, warehousing, India" />
        <meta name="theme-color" content="#1E3A8A" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </Head>
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
      
      <style jsx>{`
        .main-content {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        :global(body) {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }
        
        :global(*) {
          -webkit-tap-highlight-color: transparent;
        }
        
        :global(img) {
          max-width: 100%;
          height: auto;
        }
      `}</style>
    </>
  )
}