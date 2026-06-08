import { useNavigate } from 'react-router-dom'

const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

const schedule = {
  MON: [
    { name: 'CrossFit WOD', time: '6:00 AM', coach: 'Marc' },
    { name: 'Foundations', time: '9:00 AM', coach: 'Sarah' },
    { name: 'CrossFit WOD', time: '12:00 PM', coach: 'Marc' },
    { name: 'CrossFit WOD', time: '5:30 PM', coach: 'Alex' },
  ],
  TUE: [
    { name: 'CrossFit WOD', time: '6:00 AM', coach: 'Alex' },
    { name: 'CrossFit WOD', time: '12:00 PM', coach: 'Sarah' },
    { name: 'CrossFit WOD', time: '5:30 PM', coach: 'Marc' },
    { name: 'Olympic Lifting', time: '7:00 PM', coach: 'Jordan' },
  ],
  WED: [
    { name: 'CrossFit WOD', time: '6:00 AM', coach: 'Sarah' },
    { name: 'Foundations', time: '9:00 AM', coach: 'Sarah' },
    { name: 'CrossFit WOD', time: '12:00 PM', coach: 'Alex' },
    { name: 'CrossFit WOD', time: '5:30 PM', coach: 'Jordan' },
  ],
  THU: [
    { name: 'CrossFit WOD', time: '6:00 AM', coach: 'Marc' },
    { name: 'CrossFit WOD', time: '12:00 PM', coach: 'Jordan' },
    { name: 'CrossFit WOD', time: '5:30 PM', coach: 'Alex' },
    { name: 'Olympic Lifting', time: '7:00 PM', coach: 'Jordan' },
  ],
  FRI: [
    { name: 'CrossFit WOD', time: '6:00 AM', coach: 'Alex' },
    { name: 'Foundations', time: '9:00 AM', coach: 'Sarah' },
    { name: 'CrossFit WOD', time: '12:00 PM', coach: 'Marc' },
    { name: 'CrossFit WOD', time: '5:30 PM', coach: 'Sarah' },
  ],
  SAT: [
    { name: 'CrossFit WOD', time: '8:00 AM', coach: 'Jordan' },
    { name: 'Kids CrossFit', time: '9:00 AM', coach: 'Sarah' },
    { name: 'Open Gym', time: '10:00 AM', coach: 'Marc' },
  ],
}

export default function Schedule() {
  const navigate = useNavigate()

  const handleBook = (cls, day) => {
    navigate('/booking', { state: { className: cls.name, day, time: cls.time, coach: cls.coach } })
  }

  return (
    <>
      <section style={{ background: 'var(--cream-dark)', padding: '4rem 0 3rem' }}>
        <div className="container">
          <span className="badge-pill">Weekly Schedule</span>
          <h1 className="section-heading" style={{ display: 'block', fontSize: '2.4rem' }}>Class Schedule</h1>
          <p style={{ color: 'var(--gray)', marginTop: '1rem', maxWidth: 520, fontSize: '0.95rem', lineHeight: 1.7 }}>
            Click any class to book your spot. Classes fill up fast — especially the 6 AM and 5:30 PM slots.
          </p>
        </div>
      </section>

      <section className="schedule-section">
        <div className="container">
          <div className="schedule-grid">
            {days.map(day => (
              <div className="schedule-day" key={day}>
                <div className="schedule-day-header">{day}</div>
                {schedule[day].map((cls, i) => (
                  <div className="schedule-class" key={i} onClick={() => handleBook(cls, day)} style={{ cursor: 'pointer' }}>
                    <div className="schedule-class-name">{cls.name}</div>
                    <div className="schedule-class-time">{cls.time} · {cls.coach}</div>
                    <button className="schedule-book-btn">Book →</button>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <p style={{ marginTop: '2rem', fontSize: '0.85rem', color: 'var(--gray)', textAlign: 'center' }}>
            New to CrossFit? <a href="/booking?type=intro" style={{ color: 'var(--green)', fontWeight: 600 }}>Book a free Foundations intro</a> before joining a WOD class.
          </p>
        </div>
      </section>
    </>
  )
}
