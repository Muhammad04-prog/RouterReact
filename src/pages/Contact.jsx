import React from 'react'

const Contact = () => {
  return (
    <div className="contact">
      <h1>Get in Touch</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
        Have a question or want to work together? Send us a message!
      </p>

      <div style={{ maxWidth: '600px' }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Name</label>
            <input type="text" style={inputStyle} placeholder="Your Name" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Email</label>
            <input type="email" style={inputStyle} placeholder="Your Email" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Message</label>
            <textarea style={{ ...inputStyle, minHeight: '150px', resize: 'vertical' }} placeholder="Your Message"></textarea>
          </div>
          <button type="submit" className="btn" style={{ border: 'none', cursor: 'pointer' }}>Send Message</button>
        </form>
      </div>
    </div>
  )
}

const inputStyle = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  padding: '1rem',
  borderRadius: '8px',
  color: 'var(--text-main)',
  fontFamily: 'inherit',
  fontSize: '1rem',
  outline: 'none',
  transition: 'border-color 0.3s ease'
}

export default Contact
