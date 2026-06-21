import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-logo">
          <span>⚽</span>
          <span>كورة<span className="footer-accent">لايف</span></span>
        </div>
        <nav className="footer-links">
          <Link to="/">الرئيسية</Link>
          <Link to="/live">مباشر</Link>
          <Link to="/schedule">الجدول</Link>
          <Link to="/results">النتائج</Link>
          <Link to="/leagues">البطولات</Link>
        </nav>
        <p className="footer-copy">
          © {new Date().getFullYear()} كورة لايف · جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
