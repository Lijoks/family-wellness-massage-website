import React from 'react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <h1>Family Wellness</h1>
          <p className="tagline">MASSAGE THERAPY</p>
        </div>
        <nav className="nav-menu">
          <ul>
            <li><a href="#home">HOME</a></li>
            <li><a href="#about">ABOUT</a></li>
            <li><a href="#services">SERVICES & </a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">CONTACT</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header