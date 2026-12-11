export default function Header({
  polarity,
  scrim,
  isScrolled,
  isDrawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  onOpenBooking,
  onOpenSchedule,
}) {
  return (
    <>
      <header
        className={`site-header${isScrolled ? " is-scrolled" : ""}`}
        data-polarity={polarity}
        data-scrim={scrim}
      >
        <a href="#hero" className="site-header__brand font-display" aria-label="SOMA CLUB Home">
          SOMA CLUB
        </a>

        <div className="site-header__right">
          <nav className="site-header__nav" aria-label="Primary Navigation">
            <a href="#machines" className="site-header__link">
              Machines
            </a>
            <a href="#about" className="site-header__link">
              About
            </a>
            <a href="#locations" className="site-header__link">
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="btn-cta btn-cta--header"
            onClick={() => onOpenBooking()}
          >
            <span>Book Now</span>
            <span className="btn-cta__arrow" aria-hidden="true">
              ↗
            </span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Open menu"
            aria-expanded={isDrawerOpen}
            onClick={onOpenDrawer}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-drawer${isDrawerOpen ? " is-open" : ""}`} aria-hidden={!isDrawerOpen}>
        <div className="mobile-drawer__top">
          <span className="font-display mobile-drawer__brand">SOMA CLUB</span>
          <button
            type="button"
            className="mobile-drawer__close"
            aria-label="Close menu"
            onClick={onCloseDrawer}
          >
            ✕
          </button>
        </div>

        <nav className="mobile-drawer__links">
          <a href="#machines" className="mobile-drawer__link" onClick={onCloseDrawer}>
            Machines
          </a>
          <a href="#about" className="mobile-drawer__link" onClick={onCloseDrawer}>
            About
          </a>
          <a href="#philosophy" className="mobile-drawer__link" onClick={onCloseDrawer}>
            Philosophy
          </a>
          <a href="#reviews" className="mobile-drawer__link" onClick={onCloseDrawer}>
            Reviews
          </a>
          <a href="#locations" className="mobile-drawer__link" onClick={onCloseDrawer}>
            Contact
          </a>
        </nav>

        <div className="mobile-drawer__actions">
          <button
            type="button"
            className="btn-cta btn-cta--cream btn-cta--full"
            onClick={() => {
              onCloseDrawer();
              onOpenBooking();
            }}
          >
            <span>Book Your Trial</span>
            <span className="btn-cta__arrow" aria-hidden="true">
              ↗
            </span>
          </button>
          <button
            type="button"
            className="btn-cta btn-cta--outline-cream btn-cta--full"
            onClick={() => {
              onCloseDrawer();
              onOpenSchedule();
            }}
          >
            <span>View Timetable</span>
            <span className="btn-cta__arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
