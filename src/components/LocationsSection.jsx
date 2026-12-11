export default function LocationsSection({ onOpenBooking }) {
  return (
    <section className="locations-section" id="locations" data-section-theme="light">
      <div className="container">
        <h2 className="locations-title">Locations</h2>

        <div className="locations-split">
          <div className="locations-split__content">
            <p className="locations-split__copy">
              SOMA CLUB sits inside two restored heritage buildings in the city center—flooded
              with morning daylight, quiet courtyards, and oak-lined locker suites steps from the
              riverfront.
            </p>
            <div className="locations-details">
              <div>
                <span className="locations-details__label">Flagship Club</span>
                <span className="locations-details__val">Herrengasse 14, Courtyard Wing</span>
              </div>
              <div>
                <span className="locations-details__label">Reformer &amp; Recovery</span>
                <span className="locations-details__val">Mariahilferplatz 8, Ground Loft</span>
              </div>
              <div>
                <span className="locations-details__label">Opening Hours</span>
                <span className="locations-details__val">Daily · 06:00 – 22:00</span>
              </div>
            </div>
            <button
              type="button"
              className="btn-cta btn-cta--dark"
              onClick={() => onOpenBooking("Private Club Tour + Equipment Orientation")}
            >
              <span>Book a Club Tour</span>
              <span className="btn-cta__arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </div>

          <div className="locations-split__media">
            <img
              src="/assets/location-facade.jpg"
              alt="Historic sunlit stone and ochre building facade of SOMA CLUB"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
