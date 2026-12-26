const menuItems = [
  { label: 'SETTINGS', action: 'settings' },
  { label: 'ABOUT', action: 'about' },
  { label: 'EXIT', action: 'exit' },
];

export default function MainMenu({ onPlay, onSettings, onAbout, onExit }) {
  const actions = { settings: onSettings, about: onAbout, exit: onExit };

  return (
    <section className="menu-layer" aria-label="Main menu">
      <div className="menu-copy">
        <div className="mission-tag">
          <span className="mission-tag__line" />
          <span>JAIPUR, INDIA&nbsp; / &nbsp;DAY 01</span>
        </div>
        <h1 className="game-title">
          <span>ARYA</span>
          <span className="game-title__sub">ZOMBIE</span>
          <span className="game-title__last">APOCALYPSE</span>
        </h1>
        <p className="menu-intro">
          The last light on campus.
          <br />
          Make it count.
        </p>
        <button className="play-button" onClick={onPlay}>
          <span className="play-button__icon" aria-hidden="true">▶</span>
          <span>PLAY</span>
          <span className="play-button__hint">ENTER THE CAMPUS</span>
        </button>
        <nav className="menu-links" aria-label="Game menu">
          {menuItems.map(({ label, action }) => (
            <button key={action} onClick={actions[action]}>
              {label}
            </button>
          ))}
        </nav>
      </div>
      <div className="scene-note">
        <span className="scene-note__rule" />
        <span>ARYA CAMPUS</span>
        <span className="scene-note__sub">LAST KNOWN SAFE ZONE</span>
      </div>
    </section>
  );
}
