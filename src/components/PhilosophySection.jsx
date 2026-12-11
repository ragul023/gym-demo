export default function PhilosophySection() {
  return (
    <section className="philosophy-section" id="philosophy" data-section-theme="light">
      <div className="container">
        <div className="section-header-split section-header-split--light">
          <div className="badge-pair badge-pair--light">
            <span className="badge-num">3</span>
            <span className="badge-pill">Pillars</span>
          </div>
          <h2 className="section-title section-title--dark">Our Philosophy</h2>
        </div>

        <div className="philosophy-grid">
          <article className="pillar-card pillar-card--olive">
            <div className="pillar-card__top">
              <div className="pillar-card__art" aria-hidden="true">
                <svg viewBox="0 0 180 180" fill="none" stroke="currentColor" strokeWidth="1.35">
                  <circle cx="90" cy="90" r="68" />
                  <circle cx="72" cy="108" r="50" />
                  <circle cx="58" cy="122" r="34" />
                  <circle cx="48" cy="132" r="20" />
                </svg>
              </div>
              <span className="pillar-card__num">1</span>
            </div>
            <div className="pillar-card__body">
              <h3 className="pillar-card__title">Strength</h3>
              <p className="pillar-card__desc">
                Progressive barbell mechanics, unilateral control, and patient load progression
                guided by coaches who watch every set.
              </p>
            </div>
          </article>

          <article className="pillar-card pillar-card--tan">
            <div className="pillar-card__top">
              <div className="pillar-card__art" aria-hidden="true">
                <svg viewBox="0 0 180 180" fill="none" stroke="currentColor" strokeWidth="1.35">
                  <circle cx="90" cy="90" r="24" />
                  <g strokeLinecap="round">
                    <line x1="90" y1="18" x2="90" y2="54" />
                    <line x1="90" y1="126" x2="90" y2="162" />
                    <line x1="18" y1="90" x2="54" y2="90" />
                    <line x1="126" y1="90" x2="162" y2="90" />
                    <line x1="39" y1="39" x2="64.5" y2="64.5" />
                    <line x1="115.5" y1="115.5" x2="141" y2="141" />
                    <line x1="141" y1="39" x2="115.5" y2="64.5" />
                    <line x1="64.5" y1="115.5" x2="39" y2="141" />
                    <line x1="62" y1="23.5" x2="76" y2="57" />
                    <line x1="104" y1="123" x2="118" y2="156.5" />
                    <line x1="23.5" y1="118" x2="57" y2="104" />
                    <line x1="123" y1="76" x2="156.5" y2="62" />
                    <line x1="118" y1="23.5" x2="104" y2="57" />
                    <line x1="76" y1="123" x2="62" y2="156.5" />
                    <line x1="23.5" y1="62" x2="57" y2="76" />
                    <line x1="123" y1="104" x2="156.5" y2="118" />
                  </g>
                </svg>
              </div>
              <span className="pillar-card__num">2</span>
            </div>
            <div className="pillar-card__body">
              <h3 className="pillar-card__title">Conditioning</h3>
              <p className="pillar-card__desc">
                Zone-2 aerobic base building paired with crisp athletic intervals on turf, rowers,
                and ski ergs—never random burnout.
              </p>
            </div>
          </article>

          <article className="pillar-card pillar-card--cream">
            <div className="pillar-card__top">
              <div className="pillar-card__art" aria-hidden="true">
                <svg viewBox="0 0 180 180" fill="none" stroke="currentColor" strokeWidth="1.35">
                  <path d="M36 144 V82 A54 54 0 0 1 144 82 V144 Z" />
                  <path d="M52 144 V86 A38 38 0 0 1 128 86 V144" />
                  <line x1="90" y1="28" x2="90" y2="144" />
                  <line x1="52" y1="86" x2="128" y2="86" />
                  <line x1="28" y1="144" x2="152" y2="144" />
                </svg>
              </div>
              <span className="pillar-card__num">3</span>
            </div>
            <div className="pillar-card__body">
              <h3 className="pillar-card__title">Recovery</h3>
              <p className="pillar-card__desc">
                Cedar sauna heat, 6°C basalt plunge pools, and reformer mobility sessions woven
                directly into your weekly rhythm.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
