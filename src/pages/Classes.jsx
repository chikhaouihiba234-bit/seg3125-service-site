import { Link } from 'react-router-dom'
import { FaDumbbell, FaBolt, FaUsers, FaCalendarAlt, FaChild, FaDoorOpen } from 'react-icons/fa'
import { GiWeightLiftingUp } from 'react-icons/gi'

const classes = [
  {
    icon: <FaDumbbell />,
    title: 'CrossFit WOD',
    desc: 'The signature class. Every day brings a new workout: a mix of gymnastics, weightlifting, and cardio designed to build well-rounded fitness. All movements are scaled to your current level.',
    duration: '60 min',
    level: 'All levels',
    times: 'Mon–Fri: 6 AM, 12 PM, 5:30 PM',
  },
  {
    icon: <FaBolt />,
    title: 'Foundations',
    desc: 'New to CrossFit? This is where you start. Foundations covers the core movements safely and progressively before you join group WOD classes. Capped at 6 athletes.',
    duration: '45 min',
    level: 'Beginner',
    times: 'Mon, Wed, Fri: 9 AM',
  },
  {
    icon: <GiWeightLiftingUp />,
    title: 'Olympic Lifting',
    desc: 'Dedicated technique work on the snatch and clean and jerk. Includes accessory strength work. Ideal for members who want to improve their barbell mechanics.',
    duration: '60 min',
    level: 'Intermediate',
    times: 'Tue, Thu: 7 PM',
  },
  {
    icon: <FaDoorOpen />,
    title: 'Open Gym',
    desc: 'Members-only open floor time. Come in to work on skills, recover with light movement, or tackle a program of your own. Coaches available but not leading a class.',
    duration: '60 min',
    level: 'Members only',
    times: 'Sat: 10 AM',
  },
  {
    icon: <FaChild />,
    title: 'Kids CrossFit',
    desc: 'Ages 7 to 14. A fun, age-appropriate introduction to movement, coordination, and teamwork. No prior experience needed. All sessions are coach-led in a safe, encouraging environment.',
    duration: '45 min',
    level: 'Ages 7–14',
    times: 'Sat: 9 AM',
  },
]

export default function Classes() {
  return (
    <>
      <section style={{ background: 'var(--cream-dark)', padding: '4rem 0 3rem' }}>
        <div className="container">
          <span className="badge-pill">Our Programming</span>
          <h1 className="section-heading" style={{ display: 'block', fontSize: '2.4rem' }}>Classes</h1>
          <p style={{ color: 'var(--gray)', marginTop: '1rem', maxWidth: 520, fontSize: '0.95rem', lineHeight: 1.7 }}>
            Every class is coached, every session is scalable. Whether you are brand new or training for competition, there is a class that fits where you are right now.
          </p>
        </div>
      </section>

      <section className="classes-section">
        <div className="container">
          <div className="row g-4">
            {classes.map((c, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <div className="class-card">
                  <div className="class-icon">{c.icon}</div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                  <div className="class-meta mb-3">
                    <span><FaCalendarAlt /> {c.duration}</span>
                    <span><FaUsers /> {c.level}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--green)', fontWeight: 600 }}>{c.times}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--green)', borderRadius: 16, padding: '2.5rem', marginTop: '3rem', textAlign: 'center' }}>
            <h3 style={{ color: 'white', marginBottom: '0.75rem', fontSize: '1.6rem' }}>Not sure where to start?</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Book a free intro session and a coach will walk you through everything.</p>
            <Link to="/booking?type=intro" className="btn-white">Book Your Free Intro</Link>
          </div>
        </div>
      </section>
    </>
  )
}
