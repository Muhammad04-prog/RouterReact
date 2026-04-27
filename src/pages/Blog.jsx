import React from 'react'

const Blog = () => {
  const posts = [
    { id: 1, title: "Getting Started with React Router 7", excerpt: "Learn the latest features of React Router and how to implement them in your projects." },
    { id: 2, title: "Modern CSS Techniques", excerpt: "Explore CSS Grid, Flexbox, and Custom Properties for building responsive layouts." },
    { id: 3, title: "Vite: The Future of Build Tools", excerpt: "Why Vite is replacing Webpack as the go-to build tool for modern web apps." }
  ]

  return (
    <div className="blog">
      <h1>Latest Insights</h1>
      <div className="grid">
        {posts.map(post => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <a href="#" style={{ display: 'block', marginTop: '1.5rem', color: 'var(--primary)', fontWeight: '600' }}>Read More &rarr;</a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Blog
