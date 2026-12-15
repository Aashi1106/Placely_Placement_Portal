
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>🚀 Placely</h2>
          <p>
            Dream. Prepare. Get Placed.
          </p>
          <span>
            Your journey to the dream career starts here.
          </span>
        </div>

        
<div className="footer-links">
  <h3>Explore</h3>
  <a href="/#home">Home</a>
  <a href="/#challenges">Challenges</a>
  <a href="/#features">Features</a>
  <a href="/#about">About Us</a>
</div>
<div className="footer-links">
  <h3>Prepare</h3>
  <a href="/aptitude">Aptitude Lab</a>
  <a href="/coding">Coding Arena</a>
  <a href="/boss-battle">Boss Battle</a>
  <a href="/escape-room">Escape Room</a>
</div>


      </div>

      <div className="footer-bottom">
        <p>© 2026 Placely. All rights reserved.</p>
        <p>Made with 💜 for future professionals.</p>
      </div>
    </footer>
  );
}

export default Footer;
