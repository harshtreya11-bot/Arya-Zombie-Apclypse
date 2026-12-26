export default function Dialog({
  type,
  onClose,
  reducedMotion,
  setReducedMotion,
  quality,
  setQuality,
  onReturnToMenu,
}) {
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
        className="dialog"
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
          <div className="dialog-copy">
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
