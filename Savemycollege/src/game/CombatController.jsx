import { useCallback, useEffect, useRef } from 'react';
import { Raycaster, Vector2 } from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore.js';

export default function CombatController({ mode, poseRef }) {
  const { camera, scene } = useThree();
  const raycaster = useRef(new Raycaster());
  const firing = useRef(false);
  const mouseFiring = useRef(false);
  const keyboardFiring = useRef(false);
  const nextShotAt = useRef(0);

  const shoot = useCallback(() => {
    const now = performance.now();
    if (now < nextShotAt.current) return;
    if (!useGameStore.getState().consumeRound()) {
      if (performance.now() >= useGameStore.getState().reloadingUntil) {
        firing.current = false;
      }
      return;
    }

    nextShotAt.current = now + 135;
    poseRef.current.recoil = Math.min(0.09, (poseRef.current.recoil ?? 0) + 0.018);
    raycaster.current.setFromCamera(new Vector2(0, 0), camera);
    raycaster.current.far = 85;
    const hit = raycaster.current.intersectObjects(scene.children, true)
      .find((intersection) => intersection.object.userData.zombieId);
    if (hit) {
      useGameStore.getState().registerHit(
        hit.object.userData.zombieId,
        hit.object.userData.hitZone,
        hit.point.toArray(),
      );
    }
  }, [camera, poseRef, scene]);

  const reload = useCallback(() => {
    useGameStore.getState().reload();
  }, []);

  useEffect(() => {
    if (mode !== 'playing') return undefined;

    function fireStart(event) {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      mouseFiring.current = true;
      firing.current = true;
      shoot();
    }

    function fireStop(event) {
      if (event.pointerType === 'mouse' && event.button === 0) mouseFiring.current = false;
    }

    function onKeyDown(event) {
      if (event.key.toLowerCase() === 'r') reload();
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        keyboardFiring.current = true;
        firing.current = true;
        if (!event.repeat) shoot();
      }
    }

    function onKeyUp(event) {
      if (event.key === 'ArrowUp') keyboardFiring.current = false;
    }

    window.addEventListener('pointerdown', fireStart);
    window.addEventListener('pointerup', fireStop);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('pointerdown', fireStart);
      window.removeEventListener('pointerup', fireStop);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      firing.current = false;
      mouseFiring.current = false;
      keyboardFiring.current = false;
    };
  }, [mode, reload, shoot]);

  useFrame(() => {
    const state = useGameStore.getState();
    if (state.reloadRequested) {
      state.consumeReloadRequest();
      reload();
    }
    firing.current = mouseFiring.current || keyboardFiring.current || state.mobileFire;
    if (mode === 'playing' && firing.current) shoot();
  });

  return null;
}
