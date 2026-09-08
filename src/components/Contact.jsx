import { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("madhurajput396@gmail.com");
    setCopied(true);
    
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section id="contact">
      <h2 class="contact-heading">Contact</h2>
      <p>If you have any questions or would like to collaborate, feel free to reach out!</p>
      
      <div className="contact-info">
        {/* Email with hover title and click-to-copy text change */}
        <p 
          className="cursor-pointer hover:text-blue-400 transition-colors mb-4"
          onClick={handleCopyEmail}
          title="Click to copy email"
        >
          ✉️ Email: {copied ? "Copied!" : "madhurajput396@gmail.com"}
        </p>

        <p className="flex items-center gap-2 mb-4">
          📞 9924629874
        </p>
        
        <p className="flex items-center gap-2 mb-4">
          📍 Location: Vadodara, Gujarat
        </p>
      </div>

      <div className="social-links">
        <a href="https://www.linkedin.com/in/madhu-rajput19" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/19madhuu" target="_blank" rel="noreferrer">
          Github
        </a>
      </div>
    </section>
  );
}