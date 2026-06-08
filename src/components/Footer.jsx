import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebook } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4 mb-md-0">
            <div className="footer-brand">Iron North CrossFit</div>
            <div className="footer-tagline">Train hard. Show up. Get stronger.</div>
            <div className="d-flex gap-3 mt-3">
              <a href="#" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem' }}><FaInstagram /></a>
              <a href="#" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem' }}><FaFacebook /></a>
            </div>
          </div>
          <div className="col-md-2 mb-4 mb-md-0">
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Navigate</div>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/classes">Classes</Link></li>
              <li><Link to="/schedule">Schedule</Link></li>
              <li><Link to="/booking">Book a Class</Link></li>
            </ul>
          </div>
          <div className="col-md-3 mb-4 mb-md-0">
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Hours</div>
            <ul className="footer-links">
              <li><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem' }}>Mon – Fri: 5:30 AM – 8 PM</span></li>
              <li><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem' }}>Saturday: 8 AM – 12 PM</span></li>
              <li><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem' }}>Sunday: Closed</span></li>
            </ul>
          </div>
          <div className="col-md-3">
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Contact</div>
            <ul className="footer-links">
              <li><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem' }}>145 Sparks St, Ottawa, ON</span></li>
              <li><a href="tel:6135550182">(613) 555-0182</a></li>
              <li><a href="mailto:info@ironnorthcrossfit.ca">info@ironnorthcrossfit.ca</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom d-flex justify-content-between flex-wrap gap-2">
          <span>© 2026 Iron North CrossFit. All rights reserved.</span>
          <span>Designed by Hiba Chikhaoui — SEG3125, University of Ottawa</span>
        </div>
      </div>
    </footer>
  )
}
