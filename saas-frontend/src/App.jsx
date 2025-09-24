import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App(){
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">ComplianceOps Prototype</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/auth">Sign up / Login</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">Prototype — built to test ideas. © {new Date().getFullYear()}</footer>
    </div>
  )
}
