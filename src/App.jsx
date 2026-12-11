import { useCallback, useEffect, useRef, useState } from "react";
import Preloader from "./components/Preloader.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import StatementShowcase from "./components/StatementShowcase.jsx";
import MachinesSection from "./components/MachinesSection.jsx";
import CoachSection from "./components/CoachSection.jsx";
import ParallaxCollage from "./components/ParallaxCollage.jsx";
import PhilosophySection from "./components/PhilosophySection.jsx";
import ReviewsSection from "./components/ReviewsSection.jsx";
import LocationsSection from "./components/LocationsSection.jsx";
import Footer from "./components/Footer.jsx";
import ClubModal from "./components/ClubModal.jsx";

const STATEMENT_WORD_COUNT = 16;

export default function App() {
  const [modalState, setModalState] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [headerState, setHeaderState] = useState({
    polarity: "dark",
    scrim: "dark",
    isScrolled: false,
  });
  const [litWordsCount, setLitWordsCount] = useState(0);
  const [frameScale, setFrameScale] = useState(1.06);
  const [collageOffsets, setCollageOffsets] = useState({ top: 0, right: 0, left: 0 });

  const mainRef = useRef(null);
  const statementTextRef = useRef(null);
  const collageSectionRef = useRef(null);

  const openBooking = useCallback((preselected) => {
    setModalState({ type: "booking", preselected });
  }, []);

  const openSchedule = useCallback(() => {
    setModalState({ type: "schedule" });
  }, []);

  const openMembership = useCallback(() => {
    setModalState({ type: "membership" });
  }, []);

  const openMachine = useCallback((machine) => {
    setModalState({ type: "machine", machine });
  }, []);

  const closeModal = useCallback(() => {
    setModalState(null);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalState ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalState]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setModalState(null);
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateScrollEffects = () => {
      const vh = window.innerHeight;
      const isScrolled = window.scrollY > 40;

      // Adaptive header polarity & scrim
      const themedSections = document.querySelectorAll("[data-section-theme]");
      let activeTheme = "dark";
      for (const sec of themedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 42 && rect.bottom >= 42) {
          activeTheme = sec.dataset.sectionTheme || "dark";
          break;
        }
      }
      const polarity = activeTheme === "light" || activeTheme === "sienna" ? "light" : "dark";
      setHeaderState((prev) =>
        prev.polarity === polarity && prev.scrim === activeTheme && prev.isScrolled === isScrolled
          ? prev
          : { polarity, scrim: activeTheme, isScrolled }
      );

      // Word-by-word scroll reveal + 64px frame zoom
      if (statementTextRef.current) {
        const rect = statementTextRef.current.getBoundingClientRect();
        const start = vh * 0.88;
        const end = vh * 0.25;
        const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        setLitWordsCount(Math.round(progress * STATEMENT_WORD_COUNT));

        const frame = statementTextRef.current.closest("section")?.querySelector(".statement__media-frame");
        if (frame) {
          const fRect = frame.getBoundingClientRect();
          const centerOffset = (fRect.top + fRect.height / 2 - vh / 2) / vh;
          setFrameScale(Number((1.07 - Math.min(0.06, Math.abs(centerOffset) * 0.04)).toFixed(3)));
        }
      }

      // Parallax collage floaters
      if (collageSectionRef.current) {
        const sticky = collageSectionRef.current.querySelector(".collage-sticky");
        if (sticky) {
          const rect = sticky.getBoundingClientRect();
          const delta = rect.top + rect.height / 2 - vh / 2;
          setCollageOffsets({
            top: Number((delta * -0.16).toFixed(1)),
            right: Number((delta * 0.18).toFixed(1)),
            left: Number((delta * 0.12).toFixed(1)),
          });
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollEffects();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Preloader />

      <Header
        polarity={headerState.polarity}
        scrim={headerState.scrim}
        isScrolled={headerState.isScrolled}
        isDrawerOpen={isDrawerOpen}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onCloseDrawer={() => setIsDrawerOpen(false)}
        onOpenBooking={openBooking}
        onOpenSchedule={openSchedule}
      />

      <main ref={mainRef}>
        <Hero onOpenBooking={openBooking} onOpenSchedule={openSchedule} />
        <StatementShowcase
          textRef={statementTextRef}
          litWordsCount={litWordsCount}
          frameScale={frameScale}
        />
        <MachinesSection onSelectMachine={openMachine} />
        <CoachSection onOpenMembership={openMembership} onOpenSchedule={openSchedule} />
        <ParallaxCollage sectionRef={collageSectionRef} offsets={collageOffsets} />
        <PhilosophySection />
        <ReviewsSection />
        <LocationsSection onOpenBooking={openBooking} />
      </main>

      <Footer onOpenSchedule={openSchedule} onOpenMembership={openMembership} />

      <ClubModal
        modalState={modalState}
        onClose={closeModal}
        onSwitchToBooking={openBooking}
      />
    </>
  );
}
