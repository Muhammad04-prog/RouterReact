import React from 'react'

const About = () => {
  return (
    <div className="about">
      <h1>About Us</h1>
      <p style={{ marginTop: '2rem', fontSize: '1.2rem' }}>
        We are a team of developers dedicated to building the best possible web experiences. 
        Our focus is on clean code, modern technologies, and user-centric design.
      </p>
      
      <div className="grid" style={{ marginTop: '4rem' }}>
        <div className="card">
          <h3>Our Mission</h3>
          <p>To empower developers with tools and templates that simplify the complex world of web development.</p>
        </div>
        <div className="card">
          <h3>Our Vision</h3>
          <p>A web where every interface is fast, accessible, and beautiful by default.</p>
        </div>
      </div>
    </div>
  )
}

export default About