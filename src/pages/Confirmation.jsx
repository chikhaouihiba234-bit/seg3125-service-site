import { useLocation, Link } from 'react-router-dom'
import { FaCheckCircle, FaCalendarAlt, FaClock, FaUser, FaEnvelope } from 'react-icons/fa'

export default function Confirmation() {
  const location = useLocation()
  const form = location.state?.form

  if (!form) {
    return (
      <section className="confirmation-section">
        <div className="container">
          <div className="confirmation-card">
            <h2 style={{ marginBottom: '1rem' }}>No booking found</h2>
            <Link to="/booking" className="btn-green">Go to Booking</Link>
          </div>
        </div>
      </section>
    )
  }

  const details = [
    { icon: <FaUser />, label: 'Name', value: `${form.firstName} ${form.lastName}` },
    { icon: <FaEnvelope />, label: 'Email', value: form.email },
    { icon: <FaCalendarAlt />, label: 'Class', value: form.className },
    { icon: <FaCalendarAlt />, label: 'Date', value: new Date(form.date + 'T12:00:00').toLocaleDateString('en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) },
    { icon: <FaClock />, label: 'Time', value: form.time },
  ]

  return (
    <section className="confirmation-section">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirm-icon">
            <FaCheckCircle />
          </div>
          <h2 style={{ marginBottom: '0.5rem', fontSize: '1.8rem' }}>You're booked!</h2>
          <p style={{ color: 'var(--gray)', fontSize: '0.92rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            A confirmation has been sent to <strong>{form.email}</strong>. See you on the floor.
          </p>

          <div style={{ background: 'var(--cream)', borderRadius: 12, padding: '1rem 1.5rem', marginBottom: '2rem', textAlign: 'left' }}>
            {details.map((d, i) => (
              <div className="confirm-detail" key={i}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: 'var(--green)', fontSize: '0.85rem' }}>{d.icon}</span>
                  {d.label}
                </span>
                <span>{d.value}</span>
              </div>
            ))}
          </div>

          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/schedule" className="btn-green">View Schedule</Link>
            <Link to="/" className="btn-outline">Back to Home</Link>
          </div>

          {form.isNew === 'yes' && (
            <div style={{ marginTop: '1.5rem', background: 'var(--green-light)', borderRadius: 10, padding: '1rem', fontSize: '0.88rem', color: 'var(--green)', fontWeight: 500, lineHeight: 1.6 }}>
              First time here? Arrive 10 minutes early. Wear comfortable clothes and bring water. A coach will greet you at the door.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
