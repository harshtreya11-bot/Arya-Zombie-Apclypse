import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore.js';

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remainder = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
}

export function GameHUD() {
  const health = useGameStore((state) => state.health);
  const weapons = useGameStore((state) => state.weapons);
  const activeWeaponId = useGameStore((state) => state.activeWeaponId);
  const lastWeaponSwitchAt = useGameStore((state) => state.lastWeaponSwitchAt);
  const score = useGameStore((state) => state.score);
  const kills = useGameStore((state) => state.kills);
  const headshots = useGameStore((state) => state.headshots);
  const combo = useGameStore((state) => state.combo);
  const survivalTime = useGameStore((state) => state.survivalTime);
  const lastHitAt = useGameStore((state) => state.lastHitAt);
  const reloadingUntil = useGameStore((state) => state.reloadingUntil);
  const damagePulse = useGameStore((state) => state.damagePulse);
  const activeWeapon = weapons.find((weapon) => weapon.id === activeWeaponId) ?? weapons[0];

  return (
    <section className="game-hud" aria-label="Gameplay status">
      <div className="mission-card">
        <span className="eyebrow">MISSION 01 / PERIMETER</span>
        <b>SECURE THE ENTRANCE</b>
        <small>ELIMINATE HOSTILES &amp; HOLD THE GATE</small>
      </div>
      <div className="score-card">
        <div><span>SCORE</span><b key={score}>{score.toLocaleString()}</b></div>
        <div><span>ELIMINATED</span><b key={kills}>{kills.toString().padStart(2, '0')}</b></div>
        <div><span>HEADSHOTS</span><b key={headshots}>{headshots.toString().padStart(2, '0')}</b></div>
        <div><span>SURVIVED</span><b key={survivalTime}>{formatTime(survivalTime)}</b></div>
      </div>
      <div className="crosshair" aria-hidden="true"><i /><i /><i /><i /><b /></div>
      {performance.now() - lastHitAt < 450 && (
        <div className="hit-confirmation" aria-live="polite">
          {combo > 2 ? `COMBO ×${Math.min(4, 1 + Math.floor((combo - 1) / 3))}` : 'TARGET HIT'}
        </div>
      )}
      {damagePulse > 0 && <div key={damagePulse} className="damage-flash" aria-hidden="true" />}
      <div className="player-status">
        <div className={`health-widget${health <= 30 ? ' health-widget--critical' : ''}`}>
          <div className="health-heading"><span>VITALS</span><b>{Math.ceil(health)}%</b></div>
          <div className="health-track"><span style={{ width: `${health}%` }} /></div>
        </div>
        <div className="ammo-widget">
          <span className="ammo-label">{activeWeapon.label}</span>
          <b key={`${activeWeaponId}-${activeWeapon.magazine}`}>
            {activeWeapon.magazine}<i> / {activeWeapon.reserve}</i>
          </b>
          {performance.now() - lastWeaponSwitchAt < 800 && (
            <small className="weapon-switch-notice">WEAPON AUTO-SWITCHED</small>
          )}
          {performance.now() < reloadingUntil
            ? <small>RELOADING</small>
            : activeWeapon.magazine <= 5 && <small>RELOAD [R]</small>}
        </div>
      </div>
      <div className="control-hint">WASD MOVE&nbsp; · &nbsp;MOUSE AIM&nbsp; · &nbsp;↑ FIRE&nbsp; · &nbsp;SHIFT SPRINT&nbsp; · &nbsp;SPACE JUMP&nbsp; · &nbsp;ESC PAUSE</div>
    </section>
  );
}

export function PauseMenu({ onResume, onMainMenu }) {
  return (
    <section className="game-modal" role="dialog" aria-modal="true">
      <span className="eyebrow">FIELD STATUS / PAUSED</span>
      <h2>HOLD POSITION</h2>
      <p>Hostiles are halted while you are paused.</p>
      <button className="play-button" onClick={onResume}>RESUME</button>
      <button className="menu-return-button" onClick={onMainMenu}>RETURN TO MAIN MENU</button>
    </section>
  );
}

export function GameOver({ onRetry, onMainMenu }) {
  const score = useGameStore((state) => state.score);
  const kills = useGameStore((state) => state.kills);
  const headshots = useGameStore((state) => state.headshots);
  const survivalTime = useGameStore((state) => state.survivalTime);

  return (
    <section className="game-modal game-modal--over" role="dialog" aria-modal="true">
      <span className="eyebrow">MISSION FAILED / PERIMETER LOST</span>
      <h2>YOU FAILED TO SAVE ARYA COLLEGE</h2>
      <p>The zombies have taken over your campus.</p>
      <div className="final-stats">
        <span><b>{score.toLocaleString()}</b>SCORE</span>
        <span><b>{kills}</b>ELIMINATED</span>
        <span><b>{headshots}</b>HEADSHOTS</span>
        <span><b>{formatTime(survivalTime)}</b>SURVIVED</span>
      </div>
      <button className="play-button" onClick={onRetry}>RETRY</button>
      <button className="menu-return-button" onClick={onMainMenu}>MAIN MENU</button>
    </section>
  );
}

export function GameMobileControls() {
  const pad = useRef();
  const knob = useRef();
  const activePointer = useRef(null);
  const origin = useRef({ x: 0, y: 0 });
  const setMobileMove = useGameStore((state) => state.setMobileMove);
  const setMobileFire = useGameStore((state) => state.setMobileFire);
  const setMobileSprint = useGameStore((state) => state.setMobileSprint);

  useEffect(() => () => {
    setMobileMove({ x: 0, y: 0 });
    setMobileFire(false);
    setMobileSprint(false);
  }, [setMobileFire, setMobileMove, setMobileSprint]);

  function updateStick(event) {
    if (activePointer.current !== event.pointerId || !pad.current) return;
    const radius = pad.current.clientWidth * 0.36;
    const x = Math.max(-1, Math.min(1, (event.clientX - origin.current.x) / radius));
    const y = Math.max(-1, Math.min(1, (origin.current.y - event.clientY) / radius));
    setMobileMove({ x, y });
    if (knob.current) {
      knob.current.style.transform = `translate(${x * 39}px, ${-y * 39}px)`;
    }
  }

  function startStick(event) {
    if (event.pointerType === 'mouse') return;
    event.preventDefault();
    const bounds = pad.current.getBoundingClientRect();
    origin.current = {
      x: bounds.left + bounds.width / 2,
      y: bounds.top + bounds.height / 2,
    };
    activePointer.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateStick(event);
  }

  function stopStick(event) {
    if (activePointer.current !== event.pointerId) return;
    activePointer.current = null;
    setMobileMove({ x: 0, y: 0 });
    if (knob.current) knob.current.style.transform = 'translate(0, 0)';
  }

  function holdControl(setter, value) {
    return {
      onPointerDown: (event) => {
        if (event.pointerType === 'mouse') return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        setter(value);
      },
      onPointerUp: () => setter(!value),
      onPointerCancel: () => setter(!value),
      onLostPointerCapture: () => setter(!value),
    };
  }

  return (
    <div className="mobile-controls" role="group" aria-label="Touch controls">
      <div
        ref={pad}
        className="mobile-stick"
        aria-label="Movement joystick"
        onPointerDown={startStick}
        onPointerMove={updateStick}
        onPointerUp={stopStick}
        onPointerCancel={stopStick}
        onLostPointerCapture={stopStick}
      >
        <span className="mobile-stick__ring" />
        <span ref={knob} className="mobile-stick__knob" />
        <span className="mobile-stick__label">MOVE</span>
      </div>
      <div className="mobile-actions">
        <button
          className="mobile-action mobile-action--fire"
          aria-label="Fire"
          {...holdControl(setMobileFire, true)}
        >
          <span>↑</span> FIRE
        </button>
        <div className="mobile-actions__row">
          <button
            className="mobile-action"
            aria-label="Jump"
            onPointerDown={(event) => {
              if (event.pointerType !== 'mouse') {
                event.preventDefault();
                useGameStore.getState().requestJump();
              }
            }}
          >
            JUMP
          </button>
          <button
            className="mobile-action"
            aria-label="Reload"
            onPointerDown={(event) => {
              event.preventDefault();
              useGameStore.getState().requestReload();
            }}
          >
            RELOAD
          </button>
        </div>
        <button
          className="mobile-action mobile-action--sprint"
          aria-label="Sprint"
          {...holdControl(setMobileSprint, true)}
        >
          SPRINT
        </button>
      </div>
    </div>
  );
}

export function OrientationPrompt() {
  return (
    <div className="orientation-overlay" role="status">
      <span className="orientation-icon" aria-hidden="true">
        <i />
      </span>
      <b>ROTATE YOUR DEVICE</b>
      <span>ARYA is best played in landscape orientation.</span>
    </div>
  );
}
