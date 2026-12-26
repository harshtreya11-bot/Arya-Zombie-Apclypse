import { useEffect, useRef } from "react";

export default function Dialog({
  type,
  onClose,
  reducedMotion,
  setReducedMotion,
  quality,
  setQuality,
  onReturnToMenu,
}) {
  const aboutScrollRef = useRef(null);

  useEffect(() => {
    if (type !== "about") return undefined;
    const scroller = aboutScrollRef.current;
    if (!scroller) return undefined;

    const mobileQuery = window.matchMedia(
      "(max-width: 700px), (max-height: 900px)",
    );
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    const supportsViewTimeline = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)",
    );
    const supportsScrollState = CSS.supports("container-type", "scroll-state");
    const supportsScrollTimeline = CSS.supports(
      "animation-timeline",
      "scroll()",
    );

    let revealObserver = null;
    let shadowObserver = null;
    const sentinels = [];

    if (mobileQuery.matches && motionQuery.matches && !supportsViewTimeline) {
      const paragraphs = Array.from(scroller.querySelectorAll("p"));
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const ratio = entry.intersectionRatio;
            const translateY = (1 - ratio) * 14;
            const scale = 0.97 + ratio * 0.03;
            entry.target.style.opacity = String(0.25 + ratio * 0.75);
            entry.target.style.transform = `translateY(${translateY.toFixed(2)}px) scale(${scale.toFixed(4)})`;
          }
        },
        {
          root: scroller,
          threshold: Array.from({ length: 21 }, (_, i) => i / 20),
        },
      );
      paragraphs.forEach((p) => revealObserver.observe(p));
    }

    if (
      mobileQuery.matches &&
      !supportsScrollState &&
      !supportsScrollTimeline
    ) {
      const start = document.createElement("span");
      const end = document.createElement("span");
      start.setAttribute("aria-hidden", "true");
      end.setAttribute("aria-hidden", "true");
      start.style.cssText =
        "display:block;min-height:100px;pointer-events:none;";
      end.style.cssText = "display:block;min-height:100px;pointer-events:none;";
      scroller.prepend(start);
      scroller.append(end);
      sentinels.push(start, end);

      shadowObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            scroller.classList.toggle(
              entry.target === start ? "more-start" : "more-end",
              !entry.isIntersecting,
            );
          }
        },
        { root: scroller },
      );
      shadowObserver.observe(start);
      shadowObserver.observe(end);
    }

    return () => {
      revealObserver?.disconnect();
      shadowObserver?.disconnect();
      sentinels.forEach((el) => el.remove());
      scroller.classList.remove("more-start", "more-end");
    };
  }, [type]);

  const titles = {
    settings: "FIELD SETTINGS",
    about: "THE OUTBREAK",
    exit: "LEAVING THE FIELD?",
  };

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`dialog dialog--${type}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <button
          className="dialog__close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          ×
        </button>
        <span className="eyebrow">ARYA / SURVIVAL PROTOCOL</span>
        <h2 id="dialog-title">{titles[type]}</h2>

        {type === "settings" && (
          <div className="settings-list">
            <label className="setting-row">
              <span>
                <b>REDUCE CAMERA MOTION</b>
                <small>Skip the opening aerial orbit.</small>
              </span>
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(event) => setReducedMotion(event.target.checked)}
              />
            </label>
            <label className="setting-row">
              <span>
                <b>RENDER QUALITY</b>
                <small>
                  Lower the pixel ratio and disable shadows for performance.
                </small>
              </span>
              <select
                value={quality}
                onChange={(event) => setQuality(event.target.value)}
              >
                <option value="high">CINEMATIC</option>
                <option value="performance">PERFORMANCE</option>
              </select>
            </label>
          </div>
        )}

        {type === "about" && (
          <div className="dialog-copy" ref={aboutScrollRef}>
            <p>
              An early cinematic prototype for <b>ARYA: ZOMBIE APOCALYPSE</b>,
              set at Arya College of Engineering, Jaipur.
            </p>
            <p>
              We all have a dream in our childhood to save our School or college
              from an Terrioust Attack or Zombie Apoclypse, but we never thought
              that our dream will come true one day. This is a story of you who
              decided to fight against the zombies and save their college. and
              This game is created by <b>Harsh Atreya</b>
            </p>
          </div>
        )}

        {type === "exit" && (
          <div className="dialog-copy">
            <p>Close this browser tab to exit the prototype.</p>
            <button className="dialog__action" onClick={onReturnToMenu}>
              RETURN TO TITLE
            </button>
          </div>
        )}

        {type !== "exit" && (
          <button className="dialog__action" onClick={onClose}>
            CONFIRM
          </button>
        )}
      </section>
    </div>
  );
}
