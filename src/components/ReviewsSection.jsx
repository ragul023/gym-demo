import { REVIEWS } from "../data/clubData.js";

const LOOPED_REVIEWS = [...REVIEWS, ...REVIEWS];

export default function ReviewsSection() {
  return (
    <section className="reviews-section" id="reviews" data-section-theme="light">
      <div className="reviews-marquee-heading" aria-hidden="true">
        <div className="marquee-track marquee-track--slow">
          <span>
            Member Reviews <sup>6</sup>
          </span>
          <span>
            Member Reviews <sup>6</sup>
          </span>
          <span>
            Member Reviews <sup>6</sup>
          </span>
          <span>
            Member Reviews <sup>6</sup>
          </span>
        </div>
      </div>

      <div className="reviews-carousel">
        <div className="reviews-track">
          {LOOPED_REVIEWS.map((review, index) => (
            <article key={`${review.name}-${index}`} className="review-card">
              <div>
                <div className="review-card__top">
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <span className="review-score">{review.score}</span>
                </div>
                <p className="review-quote" style={{ marginTop: "18px" }}>
                  {review.quote}
                </p>
              </div>
              <div className="review-author">
                <div className="review-avatar">{review.initials}</div>
                <div>
                  <div className="review-author__name">{review.name}</div>
                  <div className="review-author__role">{review.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="club-metrics">
          <div className="metric-item">
            <div className="metric-item__value">480+</div>
            <div className="metric-item__label">Active Club Members</div>
          </div>
          <div className="metric-item">
            <div className="metric-item__value">
              4.96 <span className="metric-star">★</span>
            </div>
            <div className="metric-item__label">Google Verified Rating</div>
          </div>
          <div className="metric-item">
            <div className="metric-item__value">12 : 1</div>
            <div className="metric-item__label">Coach Ratio Cap</div>
          </div>
        </div>
      </div>
    </section>
  );
}
