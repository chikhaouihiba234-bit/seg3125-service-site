import { Link } from 'react-router-dom'
import { FaDumbbell, FaBolt, FaUsers, FaCalendarAlt, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa'
import { GiWeightLiftingUp } from 'react-icons/gi'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="hero-badge">Ottawa's Community CrossFit Box</div>
              <h1 className="hero-title">
                Train hard.<br />
                <em>Show up stronger.</em>
              </h1>
              <p className="hero-lead">
                Iron North CrossFit is a community-driven box in the heart of Ottawa. Whether you are walking into your first class or chasing a personal record, there is a place for you here.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/booking" className="btn-green">Book Your Free Intro</Link>
                <Link to="/classes" className="btn-outline">See Our Classes</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="stats-bar">
        <div className="container">
          <div className="row g-4">
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <span className="stat-number">200+</span>
                <span className="stat-label">Active Members</span>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <span className="stat-number">12</span>
                <span className="stat-label">Classes Per Week</span>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <span className="stat-number">6</span>
                <span className="stat-label">Certified Coaches</span>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <span className="stat-number">5</span>
                <span className="stat-label">Years in Ottawa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classes preview */}
      <section className="classes-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge-pill">What We Offer</span>
            <h2 className="section-heading" style={{ display: 'block' }}>Classes for every level</h2>
            <p className="mt-3" style={{ color: 'var(--gray)', maxWidth: 500, margin: '1rem auto 0', fontSize: '0.95rem', lineHeight: 1.7 }}>
              From your first pull-up to your hundredth clean and jerk, our programming meets you where you are.
            </p>
          </div>
          <div className="row g-4">
            {[
              { icon: <FaDumbbell />, title: 'CrossFit WOD', desc: 'The daily workout. Constantly varied, high-intensity functional movements. Scaled for all levels.', duration: '60 min', level: 'All levels' },
              { icon: <FaBolt />, title: 'Foundations', desc: 'The starting point. Learn the core movements safely before joining group classes.', duration: '45 min', level: 'Beginner' },
              { icon: <GiWeightLiftingUp />, title: 'Olympic Lifting', desc: 'Dedicated barbell technique work. Snatch, clean and jerk, and accessory strength.', duration: '60 min', level: 'Intermediate' },
            ].map((c, i) => (
              <div className="col-md-4" key={i}>
                <div className="class-card">
                  <div className="class-icon">{c.icon}</div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                  <div className="class-meta">
                    <span><FaCalendarAlt /> {c.duration}</span>
                    <span><FaUsers /> {c.level}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link to="/classes" className="btn-outline">View all classes</Link>
          </div>
        </div>
      </section>

      {/* Free intro CTA */}
      <section className="intro-section">
        <div className="container">
          <span className="badge-pill" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>New to CrossFit?</span>
          <h2>Your first class is free.</h2>
          <p>No experience needed. No judgment. Just show up and we will take care of the rest.</p>
          <Link to="/booking?type=intro" className="btn-white">Book Your Free Intro Class</Link>
        </div>
      </section>

      {/* Contact / Info */}
      <section className="contact-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 mb-4 mb-lg-0">
              <span className="badge-pill">Find Us</span>
              <h2 className="section-heading" style={{ display: 'block' }}>Come train with us</h2>
              <p className="mt-3 mb-4" style={{ color: 'var(--gray)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                We are located in the heart of Ottawa. Drop in any time during open gym hours or reach out to book an intro session.
              </p>
              <div className="info-item">
                <div className="info-icon"><FaMapMarkerAlt /></div>
                <div className="info-text">
                  <strong>Address</strong>
                  <span>145 Sparks St, Ottawa, ON K1P 5B9</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><FaPhone /></div>
                <div className="info-text">
                  <strong>Phone</strong>
                  <a href="tel:6135550182">(613) 555-0182</a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><FaEnvelope /></div>
                <div className="info-text">
                  <strong>Email</strong>
                  <a href="mailto:info@ironnorthcrossfit.ca">info@ironnorthcrossfit.ca</a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 offset-lg-1">
              <div style={{ background: 'var(--cream-dark)', borderRadius: 16, padding: '2rem', border: '1px solid var(--border)' }}>
                <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Hours</h4>
                {[
                  { day: 'Monday – Friday', hours: '5:30 AM – 8:00 PM' },
                  { day: 'Saturday', hours: '8:00 AM – 12:00 PM' },
                  { day: 'Sunday', hours: 'Closed' },
                ].map((h, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: i < 2 ? '1px solid var(--border)' : 'none', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--gray)', fontWeight: 500 }}>{h.day}</span>
                    <span style={{ color: 'var(--dark)', fontWeight: 600 }}>{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
