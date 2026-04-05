import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onJoinNow }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <Dumbbell className="logo-icon" />
          <span>GYM<span className="accent-cyan">ELITE</span></span>
        </div>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <a href="#hero" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#path" onClick={() => setIsOpen(false)}>Path</a>
          <a href="#experience" onClick={() => setIsOpen(false)}>Experience</a>
          <a href="#trainers" onClick={() => setIsOpen(false)}>Trainers</a>
          <a href="#membership" onClick={() => setIsOpen(false)}>Pricing</a>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => {
              onJoinNow();
              setIsOpen(false);
            }}
          >
            JOIN NOW
          </button>
        </div>

        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
