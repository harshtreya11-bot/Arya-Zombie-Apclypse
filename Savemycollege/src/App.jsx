import { useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import IntroScene from './scenes/IntroScene.jsx';
import MainMenu from './components/MainMenu.jsx';
import Dialog from './components/Dialog.jsx';
import {
  GameHUD,
  GameMobileControls,
  GameOver,
  OrientationPrompt,
  PauseMenu,
} from './components/GameplayUI.jsx';
import { useGameStore } from './store/gameStore.js';

function requestMouseCapture() {
  const touchDevice = navigator.maxTouchPoints > 0
    || window.matchMedia('(pointer: coarse)').matches;
  if (touchDevice) return;

  const canvas = document.querySelector('.game-shell canvas');
  try {
    const request = canvas?.requestPointerLock?.();
    if (request && typeof request.catch === 'function') {
      request.catch((error) => {
        console.warn('Pointer lock unavailable; click and drag to aim instead.', error);
      });
    }
  } catch (error) {
    console.warn('Pointer lock unavailable; click and drag to aim instead.', error);
  }
}

export default function App() {
  const [mode, setMode] = useState('menu');
  const [modeStartedAt, setModeStartedAt] = useState(0);
  const [dialog, setDialog] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [quality, setQuality] = useState('high');
  const [portraitTouch, setPortraitTouch] = useState(false);
  const health = useGameStore((state) => state.health);
  const startPlaying = useCallback(() => setMode('playing'), []);
  const pauseGame = useCallback(() => setMode('paused'), []);

  useEffect(() => {
    function updateOrientation() {
      const touchDevice = navigator.maxTouchPoints > 0
        || window.matchMedia('(pointer: coarse)').matches;
      setPortraitTouch(touchDevice && window.innerHeight > window.innerWidth);
    }
    updateOrientation();
    window.addEventListener('resize', updateOrientation);
    window.addEventListener('orientationchange', updateOrientation);
    return () => {
      window.removeEventListener('resize', updateOrientation);
      window.removeEventListener('orientationchange', updateOrientation);
    };
  }, []);

  useEffect(() => {
    if (mode !== 'playing') return undefined;
    const baseTime = useGameStore.getState().survivalTime;
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      useGameStore.getState().setSurvivalTime(
        baseTime + Math.floor((Date.now() - startedAt) / 1000),
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode]);

  useEffect(() => {
    if (mode !== 'playing' || health > 0) return;
    setMode('gameover');
    if (document.pointerLockElement) document.exitPointerLock();
  }, [health, mode]);

  function startEntry() {
    useGameStore.getState().resetRun();
    setModeStartedAt(performance.now() / 1000);
    setMode('entering');
    requestMouseCapture();
  }

  function returnToMenu() {
    if (document.pointerLockElement) document.exitPointerLock();
    useGameStore.getState().resetRun();
    setMode('menu');
    setModeStartedAt(0);
  }

  function resumeGame() {
    requestMouseCapture();
    setMode('playing');
  }

  return (
    <main className="game-shell">
      <Canvas
        shadows={quality === 'high'}
        dpr={quality === 'high' ? [1, 1.5] : [1, 1]}
        camera={{ position: [0, 12, 30], fov: 46, near: 0.1, far: 180 }}
        gl={{ antialias: quality === 'high', powerPreference: 'high-performance' }}
      >
        <IntroScene
          mode={mode}
          modeStartedAt={modeStartedAt}
          reducedMotion={reducedMotion}
          onReady={startPlaying}
          onPause={pauseGame}
        />
      </Canvas>

      <div className="vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <header className="top-bar">
        <div className="brand-mark">
          <span className="brand-mark__icon">A</span>
          <span className="brand-mark__text">ARYA COLLEGE <b>///</b> JAIPUR</span>
        </div>
        <div className="build-label">
          <span className="status-dot" />
          <span>PRE-ALPHA <i>·</i> MILESTONE 02</span>
        </div>
      </header>

      {mode === 'menu' && (
        <MainMenu
          onPlay={startEntry}
          onSettings={() => setDialog('settings')}
          onAbout={() => setDialog('about')}
          onExit={() => setDialog('exit')}
        />
      )}

      {mode === 'entering' && (
        <div className="entry-caption" role="status">
          <span className="eyebrow">PERIMETER BREACHED</span>
          <span className="entry-caption__title">THE CAMPUS IS LOST.</span>
        </div>
      )}

      {(mode === 'playing' || mode === 'paused') && (
        <GameHUD />
      )}
      {mode === 'playing' && !portraitTouch && <GameMobileControls />}

      {mode === 'paused' && (
        <PauseMenu onResume={resumeGame} onMainMenu={returnToMenu} />
      )}

      {mode === 'gameover' && (
        <GameOver onRetry={startEntry} onMainMenu={returnToMenu} />
      )}
      {portraitTouch && <OrientationPrompt />}

      {dialog && (
        <Dialog
          type={dialog}
          onClose={() => setDialog(null)}
          reducedMotion={reducedMotion}
          setReducedMotion={setReducedMotion}
          quality={quality}
          setQuality={setQuality}
          onReturnToMenu={() => {
            setDialog(null);
            returnToMenu();
          }}
        />
      )}

      <footer className="screen-footer">
        <span>REFERENCE-INSPIRED PROCEDURAL CAMPUS</span>
        <span className="footer-divider" />
        <span>JAIPUR, RAJASTHAN</span>
      </footer>
    </main>
  );
}
