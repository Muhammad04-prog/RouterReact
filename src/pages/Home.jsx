import React from 'react'

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to DevFlow</h1>
        <p>A modern, high-performance React application designed for the future of web development.</p>
        <button className="btn">Get Started</button>
      </section>

      <div className="grid">
        <div className="card">
          <h3>Fast Performance</h3>
          <p>Built on top of Vite for the fastest development experience and optimized production builds.</p>
        </div>
        <div className="card">
          <h3>Modern Routing</h3>
          <p>Utilizing React Router v7 for seamless navigation and powerful data loading capabilities.</p>
        </div>
        <div className="card">
          <h3>Clean Design</h3>
          <p>A carefully crafted UI that balances aesthetics with usability and accessibility.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
