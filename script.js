(() => {
  const MACHINES = {
    "power-rack": {
      num: "01",
      tag: "Free-Weight Station",
      title: "Machine N°1 · Power Rack",
      image: "./assets/space-strength.jpg",
      specs: ["450 kg Rated", "20 kg Eleiko Bar", "Spotter Arms", "2 Stations Available"],
      description:
        "Heavy-gauge matte-charcoal power rack anchored on a shock-absorbing oak lifting platform with calibrated competition steel and micro-plates.",
      availability: "Available Now · 2 of 2 Open",
    },
    reformer: {
      num: "02",
      tag: "Core & Mobility",
      title: "Machine N°2 · Oak Reformer",
      image: "./assets/space-pilates.jpg",
      specs: ["5 Tension Springs", "Solid White Oak", "Padded Footbar", "6 Stations Available"],
      description:
        "Handcrafted solid oak Pilates reformers engineered with silent carriage rails and variable spring tension for core control and joint mobility.",
      availability: "Available for Small Group & 1:1",
    },
    waterrower: {
      num: "03",
      tag: "Aerobic Engine",
      title: "Machine N°3 · WaterRower & Turf",
      image: "./assets/space-conditioning.jpg",
      specs: ["Ash Wood Frame", "Water Flywheel", "20m Sprint Turf", "4 Stations Available"],
      description:
        "Self-regulating water-resistance rowing ergometers paired with a weighted push/pull sled lane and matte cast-iron kettlebell line.",
      availability: "Available Now · 3 of 4 Open",
    },
    "cable-tower": {
      num: "04",
      tag: "Functional Pulley",
      title: "Machine N°4 · Dual Cable Tower",
      image: "./assets/machine-cable.jpg",
      specs: ["2× 95 kg Stacks", "2:1 Pulley Ratio", "Walnut Cladding", "2 Stations Available"],
      description:
        "Precision dual-stack functional trainer with brass selector pins, smooth aluminum pulleys, and multi-grip chin bar for unilateral strength.",
      availability: "Available Now · 2 of 2 Open",
    },
    "leg-press": {
      num: "05",
      tag: "Lower Body Drive",
      title: "Machine N°5 · 45° Leg Press",
      image: "./assets/machine-legpress.jpg",
      specs: ["Plate-Loaded", "Linear Bearings", "45° Sled Angle", "1 Station Available"],
      description:
        "Ultra-smooth linear-bearing 45-degree leg press finished in matte olive-charcoal steel with oversized knurled footplate and safety stops.",
      availability: "Available Now · Open Floor",
    },
    "erg-bay": {
      num: "06",
      tag: "Metabolic & Free Weight",
      title: "Machine N°6 · SkiErg & Air Bike",
      image: "./assets/machine-erg.jpg",
      specs: ["Damper 1–10", "Fan Resistance", "2–40 kg Dumbbells", "3 Stations Available"],
      description:
        "Wall-mounted SkiErg and heavy-duty fan Air Bike positioned right beside our custom oak-and-iron dumbbell wall and stitched leather bench.",
      availability: "Available Now · 3 of 3 Open",
    },
  };

  const TIMETABLE = [
    { time: "07:00", name: "Foundational Barbell", space: "Studio N°1 · Lukas", spots: "2 spots left", day: "Today" },
    { time: "08:30", name: "Athletic Reformer Flow", space: "Studio N°2 · Elena", spots: "3 spots left", day: "Today" },
    { time: "12:15", name: "Engine 45 · Turf & Row", space: "Studio N°3 · Marco", spots: "4 spots left", day: "Today" },
    { time: "17:30", name: "Lower Body Strength", space: "Studio N°1 · Lukas", spots: "1 spot left", day: "Today" },
    { time: "19:30", name: "Sauna & Breath Reset", space: "Studio N°4 · Elena", spots: "5 spots left", day: "Today" },
    { time: "07:30", name: "Morning Mobility & Rings", space: "Studio N°6 · Elena", spots: "4 spots left", day: "Tomorrow" },
    { time: "09:00", name: "Full-Body Kettlebell", space: "Studio N°3 · Marco", spots: "3 spots left", day: "Tomorrow" },
    { time: "18:00", name: "Olympic Tempo Lift", space: "Studio N°1 · Lukas", spots: "2 spots left", day: "Tomorrow" },
    { time: "09:30", name: "Saturday Long Engine", space: "Studio N°3 · Marco", spots: "4 spots left", day: "Weekend" },
    { time: "11:00", name: "Reformer & Contrast", space: "Studio N°2 + N°4 · Elena", spots: "2 spots left", day: "Weekend" },
  ];

  const MEMBERSHIPS = [
    {
      name: "Atelier Essential",
      price: "€115 / mo",
      desc: "Full open barbell access (06:00–22:00), Nordic sauna & cold plunge, and 2 coach-led sessions per month.",
    },
    {
      name: "Full Sanctuary",
      price: "€165 / mo",
      desc: "Unlimited small-group Strength, Conditioning, Reformer & Mobility classes plus unlimited contrast recovery.",
    },
    {
      name: "Private Coaching",
      price: "€390 / mo",
      desc: "Weekly 1-on-1 strength & movement coaching with Lukas or Elena, custom programming, and full club access.",
    },
  ];

  const REVIEWS = [
    {
      stars: 5,
      score: "5.00 / 5",
      quote:
        "“No neon mirrors, no blaring speakers, and never waiting for a squat rack. Training at 7am with morning light pouring onto the oak floor changed my entire week.”",
      initials: "MK",
      name: "Maja K.",
      role: "Full Sanctuary · 14 months",
    },
    {
      stars: 5,
      score: "5.00 / 5",
      quote:
        "“Lukas rebuilt my deadlift mechanics after years of lower-back tightness. Ending Friday training in the 90°C cedar sauna and cold plunge is unmatched.”",
      initials: "TH",
      name: "Thomas H.",
      role: "Private Coaching · 9 months",
    },
    {
      stars: 5,
      score: "5.00 / 5",
      quote:
        "“The Reformer Loft feels like an architectural gallery rather than a studio. Six reformers maximum means Elena adjusts every single alignment cue.”",
      initials: "SL",
      name: "Sofia L.",
      role: "Full Sanctuary · 11 months",
    },
    {
      stars: 5,
      score: "5.00 / 5",
      quote:
        "“Every piece of equipment has its place and feels solid—from Eleiko steel to the water rowers. It’s the calmest hour of my day.”",
      initials: "DB",
      name: "David B.",
      role: "Atelier Essential · 7 months",
    },
    {
      stars: 5,
      score: "5.00 / 5",
      quote:
        "“I used to dread gyms. SOMA feels like a quiet design hotel where people happen to lift seriously and take care of their longevity.”",
      initials: "NW",
      name: "Nina W.",
      role: "Full Sanctuary · 18 months",
    },
    {
      stars: 5,
      score: "5.00 / 5",
      quote:
        "“Conditioning classes actually follow a structured progression instead of random exhaustion. My 10K pace dropped by four minutes in one block.”",
      initials: "JR",
      name: "Jonas R.",
      role: "Full Sanctuary · 10 months",
    },
  ];

  /* --------------------------------
     1. Preloader Dismiss
  -------------------------------- */
  const preloader = document.getElementById("preloader");
  const dismissPreloader = () => {
    if (preloader && !preloader.classList.contains("is-done")) {
      preloader.classList.add("is-done");
    }
  };
  window.addEventListener("load", () => {
    setTimeout(dismissPreloader, 750);
  });
  setTimeout(dismissPreloader, 1600);

  /* --------------------------------
     2. Populate Infinite Reviews Marquee
  -------------------------------- */
  const reviewsTrack = document.getElementById("reviewsTrack");
  if (reviewsTrack) {
    const cardsMarkup = REVIEWS.map(
      (r) => `
      <article class="review-card">
        <div>
          <div class="review-card__top">
            <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <span class="review-score">${r.score}</span>
          </div>
          <p class="review-quote" style="margin-top: 18px;">${r.quote}</p>
        </div>
        <div class="review-author">
          <div class="review-avatar">${r.initials}</div>
          <div>
            <div class="review-author__name">${r.name}</div>
            <div class="review-author__role">${r.role}</div>
          </div>
        </div>
      </article>
    `
    ).join("");
    reviewsTrack.innerHTML = cardsMarkup + cardsMarkup;
  }

  /* --------------------------------
     3. Word-by-Word Scroll Reveal Setup
  -------------------------------- */
  const revealEl = document.getElementById("scrollRevealText");
  let revealWords = [];
  if (revealEl) {
    const words = revealEl.textContent.trim().split(/\s+/);
    revealEl.innerHTML = words
      .map((w) => `<span class="reveal-word">${w} </span>`)
      .join("");
    revealWords = Array.from(revealEl.querySelectorAll(".reveal-word"));
  }

  /* --------------------------------
     4. Scroll Handlers (Header Polarity, Reveal, Parallax)
  -------------------------------- */
  const header = document.getElementById("siteHeader");
  const themedSections = Array.from(document.querySelectorAll("[data-section-theme]"));
  const introFrameImg = document.querySelector("#introParallaxFrame img");
  const parallaxFloaters = Array.from(document.querySelectorAll("[data-parallax-speed]"));

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const vh = window.innerHeight;

      // Adaptive header polarity based on section behind header center (y = 42px)
      if (header && themedSections.length) {
        header.classList.toggle("is-scrolled", window.scrollY > 40);
        const probeY = 42;
        let activeTheme = "dark";
        for (const sec of themedSections) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom >= probeY) {
            activeTheme = sec.dataset.sectionTheme;
            break;
          }
        }
        // Over light cream or burnt sienna footer, match Casa Momo's dark-ink header polarity
        const polarity = activeTheme === "light" || activeTheme === "sienna" ? "light" : "dark";
        if (header.dataset.polarity !== polarity) {
          header.dataset.polarity = polarity;
        }
        if (header.dataset.scrim !== activeTheme) {
          header.dataset.scrim = activeTheme;
        }
      }

      // Word-by-word opacity reveal
      if (revealEl && revealWords.length) {
        const rect = revealEl.getBoundingClientRect();
        const start = vh * 0.88;
        const end = vh * 0.25;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const litCount = Math.round(progress * revealWords.length);
        revealWords.forEach((span, idx) => {
          span.classList.toggle("is-lit", idx < litCount);
        });
      }

      // Intro rounded frame subtle zoom
      if (introFrameImg) {
        const frameRect = introFrameImg.parentElement.getBoundingClientRect();
        const centerOffset = (frameRect.top + frameRect.height / 2 - vh / 2) / vh;
        const scale = 1.07 - Math.min(0.06, Math.abs(centerOffset) * 0.04);
        introFrameImg.style.transform = `scale(${scale.toFixed(3)})`;
      }

      // Parallax collage floaters
      for (const floater of parallaxFloaters) {
        const speed = parseFloat(floater.dataset.parallaxSpeed || "0");
        const rect = floater.parentElement.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        floater.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }

      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* --------------------------------
     5. Mobile Navigation Drawer
  -------------------------------- */
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  const setDrawerOpen = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn?.setAttribute("aria-expanded", String(open));
  };

  mobileMenuBtn?.addEventListener("click", () => setDrawerOpen(true));
  mobileMenuClose?.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawer?.querySelectorAll("a, button[data-open-booking], button[data-open-schedule]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  /* --------------------------------
     6. Interactive Modal System
  -------------------------------- */
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBadgeNum = document.getElementById("modalBadgeNum");
  const modalBadgeLabel = document.getElementById("modalBadgeLabel");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const openModal = (badgeNum, badgeLabel, title, html) => {
    modalBadgeNum.textContent = badgeNum;
    modalBadgeLabel.textContent = badgeLabel;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  modalCloseBtn?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      setDrawerOpen(false);
    }
  });

  // Booking Modal Renderer
  const showBookingModal = (preselectedItem = "Machine N°1 · Power Rack") => {
    const slots = ["07:30 Morning", "12:15 Midday", "17:30 Evening", "19:00 Recovery"];
    openModal(
      "1",
      "Trial & Tour",
      "Book Your Trial",
      `
      <form class="modal-grid" id="bookingForm">
        <div class="modal-row-2">
          <div class="modal-field">
            <label for="bookName">Full Name</label>
            <input class="modal-input" id="bookName" type="text" placeholder="Alex Novak" required />
          </div>
          <div class="modal-field">
            <label for="bookEmail">Email Address</label>
            <input class="modal-input" id="bookEmail" type="email" placeholder="alex@example.com" required />
          </div>
        </div>
        <div class="modal-row-2">
          <div class="modal-field">
            <label for="bookFocus">Preferred Machine / Session</label>
            <select class="modal-select" id="bookFocus">
              <option ${preselectedItem.includes("Power Rack") ? "selected" : ""}>Machine N°1 · Power Rack</option>
              <option ${preselectedItem.includes("Reformer") ? "selected" : ""}>Machine N°2 · Oak Reformer</option>
              <option ${preselectedItem.includes("WaterRower") ? "selected" : ""}>Machine N°3 · WaterRower & Turf</option>
              <option ${preselectedItem.includes("Cable") ? "selected" : ""}>Machine N°4 · Dual Cable Tower</option>
              <option ${preselectedItem.includes("Leg Press") ? "selected" : ""}>Machine N°5 · 45° Leg Press</option>
              <option ${preselectedItem.includes("SkiErg") ? "selected" : ""}>Machine N°6 · SkiErg & Air Bike</option>
              <option>Private Club Tour + Equipment Orientation</option>
            </select>
          </div>
          <div class="modal-field">
            <label for="bookDay">Preferred Day</label>
            <select class="modal-select" id="bookDay">
              <option>Tomorrow</option>
              <option>This Friday</option>
              <option>Saturday Morning</option>
              <option>Next Monday</option>
            </select>
          </div>
        </div>
        <div class="modal-field">
          <label>Time Window</label>
          <div class="slot-pills" id="slotPills">
            ${slots
              .map(
                (s, i) =>
                  `<button type="button" class="slot-pill ${i === 0 ? "is-selected" : ""}" data-slot="${s}">${s}</button>`
              )
              .join("")}
          </div>
        </div>
        <button type="submit" class="btn-cta btn-cta--dark btn-cta--full" style="margin-top: 8px;">
          <span>Confirm Trial Pass</span>
          <span class="btn-cta__arrow" aria-hidden="true">↗</span>
        </button>
      </form>
      `
    );

    const pillBtns = modalBody.querySelectorAll(".slot-pill");
    pillBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        pillBtns.forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
      });
    });

    const form = document.getElementById("bookingForm");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bookName").value.trim() || "Guest";
      const focus = document.getElementById("bookFocus").value;
      const day = document.getElementById("bookDay").value;
      const slot = modalBody.querySelector(".slot-pill.is-selected")?.dataset.slot || "07:30 Morning";
      modalBody.innerHTML = `
        <div class="booking-success">
          <strong style="font-size: 1.15rem; font-weight: 500;">Reserved for ${name}</strong>
          <p style="opacity: 0.9; line-height: 1.5;">
            Your complimentary trial pass for <strong>${focus}</strong> is held for <strong>${day} (${slot})</strong> at Herrengasse 14. Fresh linen towels and locker key are waiting at reception.
          </p>
          <button type="button" class="btn-cta btn-cta--cream" id="doneBookingBtn" style="justify-self: start; margin-top: 6px;">
            Done
          </button>
        </div>
      `;
      document.getElementById("doneBookingBtn")?.addEventListener("click", closeModal);
    });
  };

  // Timetable Modal Renderer
  const showScheduleModal = (activeDay = "Today") => {
    const days = ["Today", "Tomorrow", "Weekend"];
    const filtered = TIMETABLE.filter((item) => item.day === activeDay);
    openModal(
      "6",
      "Live Schedule",
      "Weekly Timetable",
      `
      <div class="slot-pills" style="margin-bottom: 18px;">
        ${days
          .map(
            (d) =>
              `<button type="button" class="slot-pill ${d === activeDay ? "is-selected" : ""}" data-day-tab="${d}">${d}</button>`
          )
          .join("")}
      </div>
      <div class="timetable-list">
        ${filtered
          .map(
            (c) => `
          <div class="timetable-item">
            <div>
              <div class="timetable-item__time">${c.time} · ${c.spots}</div>
              <div class="timetable-item__name">${c.name}</div>
              <div class="timetable-item__meta">${c.space}</div>
            </div>
            <button type="button" class="btn-cta btn-cta--dark" data-reserve-class="${c.name}">
              <span>Reserve</span>
              <span class="btn-cta__arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        `
          )
          .join("")}
      </div>
      `
    );

    modalBody.querySelectorAll("[data-day-tab]").forEach((btn) => {
      btn.addEventListener("click", () => showScheduleModal(btn.dataset.dayTab));
    });
    modalBody.querySelectorAll("[data-reserve-class]").forEach((btn) => {
      btn.addEventListener("click", () => showBookingModal(btn.dataset.reserveClass));
    });
  };

  // Membership Modal Renderer
  const showMembershipModal = () => {
    openModal(
      "3",
      "Club Access",
      "Memberships",
      `
      <div class="tier-list">
        ${MEMBERSHIPS.map(
          (t) => `
          <div class="tier-card">
            <div>
              <div style="font-size: 1.08rem; font-weight: 500; margin-bottom: 4px;">${t.name}</div>
              <div style="font-size: 0.875rem; opacity: 0.72; max-width: 410px;">${t.desc}</div>
            </div>
            <div style="text-align: right; flex-shrink: 0;">
              <div class="tier-card__price">${t.price}</div>
              <button type="button" class="btn-cta btn-cta--dark" style="margin-top: 8px; padding: 8px 14px; font-size: 0.8125rem;" data-apply-tier="${t.name}">
                <span>Inquire</span>
                <span class="btn-cta__arrow">↗</span>
              </button>
            </div>
          </div>
        `
        ).join("")}
      </div>
      `
    );

    modalBody.querySelectorAll("[data-apply-tier]").forEach((btn) => {
      btn.addEventListener("click", () => showBookingModal(btn.dataset.applyTier));
    });
  };

  // Machine Card Detail Modal
  document.querySelectorAll(".machine-card").forEach((card) => {
    card.addEventListener("click", () => {
      const machine = MACHINES[card.dataset.machineId];
      if (!machine) return;
      openModal(
        machine.num,
        machine.tag,
        machine.title,
        `
        <div class="modal-space-hero">
          <img src="${machine.image}" alt="${machine.title}" />
        </div>
        <p style="font-size: 1rem; line-height: 1.55; opacity: 0.85;">${machine.description}</p>
        <div class="modal-specs">
          ${machine.specs.map((s) => `<span class="modal-spec-pill">${s}</span>`).join("")}
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-top: 12px; border-top: 1px solid rgba(14,18,1,0.1);">
          <span style="font-size: 0.875rem; opacity: 0.72;">Floor status: <strong>${machine.availability}</strong></span>
          <button type="button" class="btn-cta btn-cta--dark" id="bookThisMachineBtn">
            <span>Book Trial on Machine</span>
            <span class="btn-cta__arrow" aria-hidden="true">↗</span>
          </button>
        </div>
        `
      );
      document.getElementById("bookThisMachineBtn")?.addEventListener("click", () => {
        showBookingModal(machine.title);
      });
    });
  });

  // Trigger bindings
  document.querySelectorAll("[data-open-booking]").forEach((el) => {
    el.addEventListener("click", () => showBookingModal());
  });
  document.querySelectorAll("[data-open-schedule]").forEach((el) => {
    el.addEventListener("click", () => showScheduleModal("Today"));
  });
  document.querySelectorAll("[data-open-membership]").forEach((el) => {
    el.addEventListener("click", () => showMembershipModal());
  });
})();
