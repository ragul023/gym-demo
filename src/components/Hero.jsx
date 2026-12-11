export default function Hero({ onOpenBooking, onOpenSchedule }) {
  return (
    <section className="hero" id="hero" data-section-theme="dark">
      <div className="hero__media">
        <img
          src="/assets/hero-gym.jpg"
          alt="Sunlit architectural strength hall inside SOMA CLUB"
          className="hero__img"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__content">
        <h1 className="hero__word hero__word--top font-display" aria-label="SOMA CLUB">
          SOMA
        </h1>

        <div className="hero__bottom-row">
          <div className="hero__intro">
            <p className="hero__tagline">
              Architectural Strength &amp; Recovery Club
              <br />
              in the Heart of the City
            </p>
            <div className="hero__actions">
              <button
                type="button"
                className="btn-cta btn-cta--cream"
                onClick={() => onOpenBooking()}
              >
                <span>Book Your Trial</span>
                <span className="btn-cta__arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
              <button type="button" className="btn-ghost" onClick={onOpenSchedule}>
                Timetable
              </button>
            </div>
          </div>

          <div className="hero__word hero__word--bottom font-display" aria-hidden="true">
            CLUB
          </div>
        </div>
      </div>
    </section>
  );
}
