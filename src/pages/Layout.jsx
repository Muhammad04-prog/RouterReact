import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="layout">
        <Header/>
        <main className="page-content container">
          <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default Layout