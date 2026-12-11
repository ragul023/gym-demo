import { useEffect, useState } from "react";
import { MACHINES, MEMBERSHIPS, TIMETABLE, TIME_SLOTS } from "../data/clubData.js";

const SCHEDULE_DAYS = ["Today", "Tomorrow", "Weekend"];

export default function ClubModal({ modalState, onClose, onSwitchToBooking }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [focus, setFocus] = useState(MACHINES[0].title);
  const [day, setDay] = useState("Tomorrow");
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [submittedGuest, setSubmittedGuest] = useState(null);
  const [scheduleDay, setScheduleDay] = useState("Today");

  useEffect(() => {
    if (!modalState) return;
    setSubmittedGuest(null);
    if (modalState.type === "booking") {
      const preselected = modalState.preselected || MACHINES[0].title;
      const matched =
        MACHINES.find((m) => m.title === preselected || preselected.includes(m.title.split("·")[1]?.trim() || ""))
          ?.title ||
        (preselected === "Private Club Tour + Equipment Orientation"
          ? preselected
          : MACHINES[0].title);
      setFocus(matched);
      setSelectedSlot(TIME_SLOTS[0]);
    }
    if (modalState.type === "schedule") {
      setScheduleDay("Today");
    }
  }, [modalState]);

  if (!modalState) {
    return (
      <div className="modal-backdrop" aria-hidden="true">
        <div className="modal-panel" />
      </div>
    );
  }

  let badgeNum = "1";
  let badgeLabel = "Trial & Tour";
  let title = "Book Your Trial";

  if (modalState.type === "machine") {
    badgeNum = modalState.machine.num;
    badgeLabel = modalState.machine.tag;
    title = modalState.machine.title;
  } else if (modalState.type === "schedule") {
    badgeNum = "6";
    badgeLabel = "Live Schedule";
    title = "Weekly Timetable";
  } else if (modalState.type === "membership") {
    badgeNum = "3";
    badgeLabel = "Club Access";
    title = "Memberships";
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setSubmittedGuest({
      name: name.trim() || "Guest",
      focus,
      day,
      slot: selectedSlot,
    });
  };

  return (
    <div
      className="modal-backdrop is-open"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal-header">
          <div className="badge-pair badge-pair--light">
            <span className="badge-num">{badgeNum}</span>
            <span className="badge-pill">{badgeLabel}</span>
          </div>
          <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
            ✕
          </button>
        </div>

        <h2 className="modal-title" id="modalTitle">
          {title}
        </h2>

        <div className="modal-body">
          {modalState.type === "machine" && (
            <>
              <div className="modal-space-hero">
                <img src={modalState.machine.image} alt={modalState.machine.title} />
              </div>
              <p style={{ fontSize: "1rem", lineHeight: 1.55, opacity: 0.85 }}>
                {modalState.machine.description}
              </p>
              <div className="modal-specs">
                {modalState.machine.specs.map((spec) => (
                  <span key={spec} className="modal-spec-pill">
                    {spec}
                  </span>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  flexWrap: "wrap",
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(14,18,1,0.1)",
                }}
              >
                <span style={{ fontSize: "0.875rem", opacity: 0.72 }}>
                  Floor status: <strong>{modalState.machine.availability}</strong>
                </span>
                <button
                  type="button"
                  className="btn-cta btn-cta--dark"
                  onClick={() => onSwitchToBooking(modalState.machine.title)}
                >
                  <span>Book Trial on Machine</span>
                  <span className="btn-cta__arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            </>
          )}

          {modalState.type === "booking" && !submittedGuest && (
            <form className="modal-grid" onSubmit={handleBookingSubmit}>
              <div className="modal-row-2">
                <div className="modal-field">
                  <label htmlFor="bookName">Full Name</label>
                  <input
                    className="modal-input"
                    id="bookName"
                    type="text"
                    placeholder="Alex Novak"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="modal-field">
                  <label htmlFor="bookEmail">Email Address</label>
                  <input
                    className="modal-input"
                    id="bookEmail"
                    type="email"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="modal-row-2">
                <div className="modal-field">
                  <label htmlFor="bookFocus">Preferred Machine / Session</label>
                  <select
                    className="modal-select"
                    id="bookFocus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                  >
                    {MACHINES.map((m) => (
                      <option key={m.id} value={m.title}>
                        {m.title}
                      </option>
                    ))}
                    <option value="Private Club Tour + Equipment Orientation">
                      Private Club Tour + Equipment Orientation
                    </option>
                  </select>
                </div>
                <div className="modal-field">
                  <label htmlFor="bookDay">Preferred Day</label>
                  <select
                    className="modal-select"
                    id="bookDay"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                  >
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="This Friday">This Friday</option>
                    <option value="Saturday Morning">Saturday Morning</option>
                    <option value="Next Monday">Next Monday</option>
                  </select>
                </div>
              </div>

              <div className="modal-field">
                <label>Time Window</label>
                <div className="slot-pills">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`slot-pill${selectedSlot === slot ? " is-selected" : ""}`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-cta btn-cta--dark btn-cta--full"
                style={{ marginTop: "8px" }}
              >
                <span>Confirm Trial Pass</span>
                <span className="btn-cta__arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            </form>
          )}

          {modalState.type === "booking" && submittedGuest && (
            <div className="booking-success">
              <strong style={{ fontSize: "1.15rem", fontWeight: 500 }}>
                Reserved for {submittedGuest.name}
              </strong>
              <p style={{ opacity: 0.9, lineHeight: 1.5 }}>
                Your complimentary trial pass for <strong>{submittedGuest.focus}</strong> is held
                for <strong>{submittedGuest.day} ({submittedGuest.slot})</strong> at Herrengasse 14.
                Fresh linen towels and locker key are waiting at reception.
              </p>
              <button
                type="button"
                className="btn-cta btn-cta--cream"
                style={{ justifySelf: "start", marginTop: "6px" }}
                onClick={onClose}
              >
                Done
              </button>
            </div>
          )}

          {modalState.type === "schedule" && (
            <>
              <div className="slot-pills" style={{ marginBottom: "18px" }}>
                {SCHEDULE_DAYS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`slot-pill${scheduleDay === d ? " is-selected" : ""}`}
                    onClick={() => setScheduleDay(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="timetable-list">
                {TIMETABLE.filter((item) => item.day === scheduleDay).map((c) => (
                  <div key={`${c.day}-${c.time}-${c.name}`} className="timetable-item">
                    <div>
                      <div className="timetable-item__time">
                        {c.time} · {c.spots}
                      </div>
                      <div className="timetable-item__name">{c.name}</div>
                      <div className="timetable-item__meta">{c.space}</div>
                    </div>
                    <button
                      type="button"
                      className="btn-cta btn-cta--dark"
                      onClick={() => onSwitchToBooking(c.name)}
                    >
                      <span>Reserve</span>
                      <span className="btn-cta__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {modalState.type === "membership" && (
            <div className="tier-list">
              {MEMBERSHIPS.map((tier) => (
                <div key={tier.name} className="tier-card">
                  <div>
                    <div style={{ fontSize: "1.08rem", fontWeight: 500, marginBottom: "4px" }}>
                      {tier.name}
                    </div>
                    <div style={{ fontSize: "0.875rem", opacity: 0.72, maxWidth: "410px" }}>
                      {tier.desc}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div className="tier-card__price">{tier.price}</div>
                    <button
                      type="button"
                      className="btn-cta btn-cta--dark"
                      style={{ marginTop: "8px", padding: "8px 14px", fontSize: "0.8125rem" }}
                      onClick={() => onSwitchToBooking(tier.name)}
                    >
                      <span>Inquire</span>
                      <span className="btn-cta__arrow">↗</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
