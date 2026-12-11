import { useEffect, useState } from "react";

export default function Preloader() {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsDone(true), 850);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader${isDone ? " is-done" : ""}`} aria-hidden="true">
      <div className="preloader__inner">
        <span className="preloader__word font-display">SOMA</span>
        <div className="preloader__orb">
          <img src="/assets/intro-studio.jpg" alt="" />
        </div>
        <span className="preloader__word font-display">CLUB</span>
      </div>
    </div>
  );
}
