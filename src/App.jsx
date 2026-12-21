import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Enquiry from './components/Enquiry'
import Home from './pages/Home'

export default function App() {
  const [enquiry, setEnquiry] = useState(null)

  useEffect(() => {
    // Keep existing links to the former services section and contact route working.
    const base = import.meta.env.BASE_URL
    if (window.location.pathname === base + 'contact') history.replaceState(null, '', base + '#contact')
    if (window.location.hash === '#services') history.replaceState(null, '', '#expertise')
    const section = document.getElementById(window.location.hash.slice(1))
    section?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <Navbar />
      <Home onEnquire={setEnquiry} />
      {enquiry && <Enquiry {...enquiry} onClose={() => setEnquiry(null)} />}
    </>
  )
}
