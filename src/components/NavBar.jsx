import { Link, useLocation } from 'react-router-dom'

export default function NavBar() {
  const location = useLocation()

  return (
    <nav className="site-nav">
      <div className="container d-flex align-items-center justify-content-between">
        <Link to="/" className="brand">Iron North CrossFit</Link>
        <div className="d-flex align-items-center gap-1">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'fw-bold' : ''}`}>Home</Link>
          <Link to="/classes" className={`nav-link ${location.pathname === '/classes' ? 'fw-bold' : ''}`}>Classes</Link>
          <Link to="/schedule" className={`nav-link ${location.pathname === '/schedule' ? 'fw-bold' : ''}`}>Schedule</Link>
          <Link to="/booking" className="nav-link nav-cta ms-2">Book a Class</Link>
        </div>
      </div>
    </nav>
  )
}
