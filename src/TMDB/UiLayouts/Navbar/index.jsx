import React, { useState } from 'react';
import './index.scss';

const Navbar = ({search,setSearch}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        🎬 MovieHub
      </div>

      <ul className={`navbar__links ${isOpen ? 'active' : ''}`}>
        <li><a href="/">Home</a></li>
        <li><a href="/">Popular</a></li>
        <li><a href="/">Top Rated</a></li>
        <li><a href="/">Upcoming</a></li>
        <li><a href="/">Favorites</a></li>
        <li><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search Movie Here'/></li>
      </ul>

      <div
        className="navbar__toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Navbar;