const STATEMENT_WORDS =
  "Between deliberate strength and quiet recovery a sanctuary emerges where you can train, breathe, and rebuild.".split(
    " "
  );

export default function StatementShowcase({ textRef, litWordsCount, frameScale }) {
  return (
    <section className="statement-section" id="statement" data-section-theme="dark">
      <div className="container">
        <div className="statement__wrap">
          <p className="statement__text" ref={textRef}>
            {STATEMENT_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className={`reveal-word${idx < litWordsCount ? " is-lit" : ""}`}
              >
                {word}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className="statement__media-frame">
          <img
            src="/assets/intro-studio.jpg"
            alt="Minimalist sunlit movement studio with wooden stall bars and gymnastic rings"
            className="statement__media-img"
            style={{ transform: `scale(${frameScale})` }}
          />
        </div>
      </div>
    </section>
  );
}
