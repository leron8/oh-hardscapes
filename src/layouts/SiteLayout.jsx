import { Outlet } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { COMPANY } from '../lib/constants.js'
import { Footer } from '../components/Footer.jsx'
import { Header } from '../components/Header.jsx'
import { FloatingCallButton } from '../components/FloatingCallButton.jsx'

export function SiteLayout() {
  return (
    <div className="min-h-dvh bg-stone-900">
      <Helmet>
        <title>
          Hardscaping & Patio Builders in Northeast Ohio | Ohio Hardscapes
        </title>
        <meta
          name="description"
          content="Ohio Hardscapes LLC builds custom paver patios, retaining walls, and outdoor living spaces across Northeast Ohio. Call (440) 867-1685 for a free estimate."
        />
        <link rel="canonical" href="/" />
        <meta name="theme-color" content="#171a21" />
        <meta property="og:site_name" content={COMPANY.name} />
      </Helmet>

      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />

      <FloatingCallButton />
    </div>
  )
}

