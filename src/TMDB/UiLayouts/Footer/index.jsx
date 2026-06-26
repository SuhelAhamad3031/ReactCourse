import React from 'react';
import './index.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <h2>🎬 MovieHub</h2>
          <p>Your favorite destination for movies and entertainment.</p>
        </div>

        <div className="footer__links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/">Popular</a>
          <a href="/">Top Rated</a>
          <a href="/">Upcoming</a>
        </div>

        <div className="footer__social">
          <h3>Follow Us</h3>
          <a href="/">Facebook</a>
          <a href="/">Instagram</a>
          <a href="/">Twitter</a>
          <a href="/">YouTube</a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2026 MovieHub. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;