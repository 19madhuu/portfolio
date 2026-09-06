import React from "react";
import resumePdf from "../assets/45_MadhuRajput.pdf";

function Hero() {
  return (
    <section id="hero">
      <h1>Hi, I'm Madhu Rajput</h1>
      <h2>Full Stack Developer | Python Developer</h2>
      <p>I build Web Applications using MongoDB, Express, React and Node.js.</p>

      <a href={resumePdf} download="MadhuRajput_Resume.pdf" className="download-btn">
        Download Resume
      </a>
    </section>
  );
}

export default Hero;