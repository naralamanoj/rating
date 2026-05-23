import { Outlet, ScrollRestoration } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="min-h-screen pt-16">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1a1a24',
            color: '#f8f8fc',
            border: '1px solid #2e2e40',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#f5a623', secondary: '#0a0a0f' },
          },
        }}
      />
    </>
  )
}
