import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const classOptions = [
  'CrossFit WOD',
  'Foundations (Free Intro)',
  'Olympic Lifting',
  'Open Gym',
  'Kids CrossFit',
]

const timeSlots = {
  'CrossFit WOD': ['6:00 AM', '12:00 PM', '5:30 PM'],
  'Foundations (Free Intro)': ['9:00 AM'],
  'Olympic Lifting': ['7:00 PM'],
  'Open Gym': ['10:00 AM'],
  'Kids CrossFit': ['9:00 AM'],
}

export default function Booking() {
  const navigate = useNavigate()
  const location = useLocation()
  const prefill = location.state || {}

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    className: prefill.className || '',
    date: '',
    time: prefill.time || '',
    isNew: '',
    notes: '',
  })

  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'Valid email required'
    if (!form.className) e.className = 'Please select a class'
    if (!form.date) e.date = 'Please select a date'
    if (!form.time) e.time = 'Please select a time'
    if (!form.isNew) e.isNew = 'Please select one'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    navigate('/confirmation', { state: { form } })
  }

  const availableTimes = form.className ? (timeSlots[form.className] || []) : []

  return (
    <section className="booking-section">
      <div className="container">
        <div className="text-center mb-4">
          <span className="badge-pill">Reserve Your Spot</span>
          <h1 className="section-heading" style={{ display: 'block', fontSize: '2.2rem' }}>Book a Class</h1>
        </div>

        <div className="booking-card">
          {prefill.className && (
            <div style={{ background: 'var(--green-light)', border: '1px solid var(--green)', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1.5rem', fontSize: '0.88rem', color: 'var(--green)', fontWeight: 600 }}>
              Pre-selected: {prefill.className} — {prefill.day} at {prefill.time} with {prefill.coach}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-0">
              <div className="col-6 pe-2">
                <label className="form-label">First Name</label>
                <input className="form-control" value={form.firstName} onChange={e => update('firstName', e.target.value)} placeholder="Sara" />
                {errors.firstName && <div style={{ color: 'red', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '1rem' }}>{errors.firstName}</div>}
              </div>
              <div className="col-6 ps-2">
                <label className="form-label">Last Name</label>
                <input className="form-control" value={form.lastName} onChange={e => update('lastName', e.target.value)} placeholder="Tremblay" />
                {errors.lastName && <div style={{ color: 'red', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '1rem' }}>{errors.lastName}</div>}
              </div>
            </div>

            <label className="form-label">Email</label>
            <input className="form-control" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="sara@email.com" />
            {errors.email && <div style={{ color: 'red', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '1rem' }}>{errors.email}</div>}

            <label className="form-label">Phone (optional)</label>
            <input className="form-control" type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="(613) 555-0000" />

            <label className="form-label">Class</label>
            <select className="form-select" value={form.className} onChange={e => { update('className', e.target.value); update('time', '') }}>
              <option value="">Select a class...</option>
              {classOptions.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.className && <div style={{ color: 'red', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '1rem' }}>{errors.className}</div>}

            <label className="form-label">Date</label>
            <input className="form-control" type="date" value={form.date} onChange={e => update('date', e.target.value)} min={new Date().toISOString().split('T')[0]} />
            {errors.date && <div style={{ color: 'red', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '1rem' }}>{errors.date}</div>}

            <label className="form-label">Time</label>
            <select className="form-select" value={form.time} onChange={e => update('time', e.target.value)} disabled={!form.className}>
              <option value="">{form.className ? 'Select a time...' : 'Select a class first'}</option>
              {availableTimes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.time && <div style={{ color: 'red', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '1rem' }}>{errors.time}</div>}

            <label className="form-label">Are you new to Iron North CrossFit?</label>
            <select className="form-select" value={form.isNew} onChange={e => update('isNew', e.target.value)}>
              <option value="">Select...</option>
              <option value="yes">Yes, this is my first time</option>
              <option value="no">No, I am an existing member</option>
            </select>
            {errors.isNew && <div style={{ color: 'red', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '1rem' }}>{errors.isNew}</div>}

            <label className="form-label">Any notes for the coach? (optional)</label>
            <textarea className="form-control" rows={3} value={form.notes} onChange={e => update('notes', e.target.value)} placeholder="Injuries, goals, questions..." style={{ resize: 'none' }} />

            <button type="submit" className="btn-green w-100 mt-3" style={{ justifyContent: 'center', display: 'block', textAlign: 'center' }}>
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
