import React from "react";

function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* Left Side */}
      <div className="footer-brand">

        <div className="footer-logo">
          MR
        </div>

        <span>Madhu Rajput · v1.0.0</span>

        <span className="online-status">
          <span className="status-dot"></span>
          Online
        </span>

      </div>


      {/* Social Icons */}
      <div className="footer-socials">

        <a
          href="https://github.com/19madhuu"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <i className="fa-brands fa-github"></i>
        </a>

        <a
          href="https://www.linkedin.com/in/madhu-rajput19"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <i className="fa-brands fa-linkedin"></i>
        </a>

        <a
          href="mailto:madhurajput396@gmail.com"
          aria-label="Email"
        >
          <i className="fa-regular fa-envelope"></i>
        </a>

      </div>


      {/* Right Information */}
      <div className="footer-info">

        <p>© 2026 Madhu Rajput</p>

        <p>
          <span className="footer-arrow">›</span>
          Built with React + CSS
        </p>

      </div>


      {/* Back To Top */}
      <button
        className="back-to-top"
        onClick={scrollToTop}
        aria-label="Back to Top"
        title="Back to Top"
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>

    </footer>
  );
}

export default Footer;