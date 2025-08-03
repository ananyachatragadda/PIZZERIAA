import React from 'react';

const Footer = () => (
  <footer className="bg-dark text-white py-4 mt-5">
    <div className="container text-center">
      <p className="mb-2" style={{ fontSize: '1.1rem' }}>
        🍕 Made with love at <strong>Pizzeria</strong>
      </p>
      <p className="mb-0" style={{ fontSize: '0.95rem' }}>
        &copy; {new Date().getFullYear()} Pizzeria. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
