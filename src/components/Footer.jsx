import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer site-footer">
      <div className="container">
        <p>@{new Date().getFullYear},India<span className="footer-mark">Eshwar.</span></p>
        <p></p>
      </div>
    </footer>
  );
}
