export default function CoachSection({ onOpenMembership, onOpenSchedule }) {
  return (
    <section className="coach-section" id="about" data-section-theme="dark">
      <div className="container">
        <div className="coach-split">
          <div className="coach-split__content">
            <div className="badge-pair badge-pair--mb">
              <span className="badge-num">1</span>
              <span className="badge-pill">Head Coach &amp; Founder</span>
            </div>
            <h2 className="section-title section-title--coach">Hi, I’m Lukas</h2>
            <div className="coach-split__copy">
              <p>
                After a decade coaching track athletes and rehabilitation clients across Vienna and
                Graz, I wanted to build a training space that felt nothing like a commercial neon
                warehouse.
              </p>
              <p>
                At SOMA CLUB, morning sunlight replaces harsh LEDs, oak and calibrated steel
                replace plastic machines, and capped small-group coaching ensures every rep has
                intention.
              </p>
            </div>
            <div className="coach-split__actions">
              <button type="button" className="btn-cta btn-cta--cream" onClick={onOpenMembership}>
                <span>Memberships</span>
                <span className="btn-cta__arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
              <button type="button" className="btn-ghost" onClick={onOpenSchedule}>
                Weekly Timetable
              </button>
            </div>
          </div>

          <div className="coach-split__media">
            <div className="coach-portrait-frame">
              <img
                src="/assets/coach-portrait.jpg"
                alt="Lukas, Head Coach and Founder of SOMA CLUB"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
