export default function Footer({ onOpenSchedule, onOpenMembership }) {
  return (
    <footer className="site-footer" data-section-theme="sienna">
      <div className="container">
        <div className="footer-columns">
          <div className="footer-col">
            <div className="badge-pair badge-pair--footer">
              <span className="badge-num">1</span>
              <span className="badge-pill">Menu</span>
            </div>
            <ul className="footer-links">
              <li>
                <a href="#machines">Machines</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#philosophy">Philosophy</a>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={onOpenSchedule}>
                  Timetable
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={onOpenMembership}>
                  Memberships
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="badge-pair badge-pair--footer">
              <span className="badge-num">2</span>
              <span className="badge-pill">Socials</span>
            </div>
            <ul className="footer-links">
              <li>
                <a href="#reviews">Instagram</a>
              </li>
              <li>
                <a href="#reviews">Strava Run Club</a>
              </li>
              <li>
                <a href="#reviews">Spotify Sessions</a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-col--right">
            <div className="badge-pair badge-pair--footer">
              <span className="badge-num">3</span>
              <span className="badge-pill">Contact</span>
            </div>
            <ul className="footer-links">
              <li>
                <a href="mailto:hello@somaclub.fit">hello@somaclub.fit</a>
              </li>
              <li>
                <a href="tel:+43316842190">+43 316 842 190</a>
              </li>
              <li>
                <span className="footer-address">Herrengasse 14 · 8010 Graz</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee__track font-display">
          <span>SOMA CLUB</span>
          <span>SOMA CLUB</span>
          <span>SOMA CLUB</span>
          <span>SOMA CLUB</span>
        </div>
      </div>

      <div className="container">
        <div className="footer-bottom">
          <span>©2026 SOMA CLUB</span>
          <div className="footer-legal">
            <a href="#hero">Imprint</a>
            <a href="#hero">Terms</a>
            <a href="#hero">Privacy</a>
          </div>
          <span>Architectural Fitness Demo</span>
        </div>
      </div>
    </footer>
  );
}
