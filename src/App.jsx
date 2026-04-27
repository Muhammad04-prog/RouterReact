import React from 'react'
import Layout from './pages/Layout'
import About from './pages/About'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Home from './pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const App = () => {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "about",
          element: <About />
        },
        {
          path: "blog",
          element: <Blog />
        },
        {
          path: "contact",
          element: <Contact />
        },
      ]
    }
  ])
  return <RouterProvider router={route} />
}

export default App