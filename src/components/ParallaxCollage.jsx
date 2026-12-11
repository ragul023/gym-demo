export default function ParallaxCollage({ sectionRef, offsets }) {
  return (
    <section className="collage-section" id="collage" data-section-theme="dark" ref={sectionRef}>
      <div className="collage-hairlines" aria-hidden="true">
        <div className="collage-hairline collage-hairline--left" />
        <div className="collage-hairline collage-hairline--right" />
      </div>

      <div className="collage-sticky">
        <div
          className="collage-floater collage-floater--top"
          style={{ transform: `translate3d(0, ${offsets.top}px, 0)` }}
        >
          <img src="/assets/collage-equipment.jpg" alt="Kettlebell and leather jump rope still life" />
        </div>

        <h2 className="collage-headline">
          Train with Clarity.
          <br />
          Daily.
        </h2>

        <div
          className="collage-floater collage-floater--right"
          style={{ transform: `translate3d(0, ${offsets.right}px, 0)` }}
        >
          <img src="/assets/space-recovery.jpg" alt="Nordic cedar sauna and cold plunge" />
        </div>

        <div
          className="collage-floater collage-floater--left"
          style={{ transform: `translate3d(0, ${offsets.left}px, 0)` }}
        >
          <img src="/assets/space-strength.jpg" alt="Calibrated barbell bay" />
        </div>
      </div>
    </section>
  );
}
