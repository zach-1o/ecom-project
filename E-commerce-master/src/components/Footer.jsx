import React from 'react';

const Footer = () => {
  return (
    <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '40px 0', marginTop: '60px', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container flex flex-col items-center justify-center gap-4 text-text-secondary text-sm">
        <div className="flex gap-6">
          <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
          <span style={{ cursor: 'pointer' }}>Terms of Service</span>
          <span style={{ cursor: 'pointer' }}>Contact Us</span>
        </div>
        <p>© {new Date().getFullYear()} Aura Shop. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
