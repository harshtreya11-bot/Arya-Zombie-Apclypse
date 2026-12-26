import { useEffect, useRef } from 'react';
import { CapsuleCollider, RigidBody } from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import Soldier from './Soldier.jsx';
import { useGameStore } from '../store/gameStore.js';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export default function Player({ mode, modeStartedAt, poseRef, onPause }) {
  const body = useRef();
  const visual = useRef();
  const movement = useRef({ moving: false, sprinting: false });
  const keys = useRef(new Set());
  const verticalVelocity = useRef(0);
  const grounded = useRef(true);
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (mode !== 'playing') return undefined;

    function onKeyDown(event) {
      const key = event.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'shift', ' ', 'arrowup'].includes(key)) event.preventDefault();
      keys.current.add(key);
      if (key === 'escape') {
        onPause();
        if (document.pointerLockElement) document.exitPointerLock();
      }
    }

    function onKeyUp(event) {
      keys.current.delete(event.key.toLowerCase());
    }

    function onPointerDown(event) {
      if (
        event.target.closest?.('.mobile-controls')
        || event.button !== 0
        || document.pointerLockElement
      ) return;
      dragging.current = true;
      lastPointer.current = { x: event.clientX, y: event.clientY };
    }

    function onPointerUp() {
      dragging.current = false;
    }

    function onPointerMove(event) {
      let dx = 0;
      let dy = 0;
      if (document.pointerLockElement) {
        dx = event.movementX;
        dy = event.movementY;
      } else if (dragging.current) {
        dx = event.clientX - lastPointer.current.x;
        dy = event.clientY - lastPointer.current.y;
        lastPointer.current = { x: event.clientX, y: event.clientY };
      }
      if (dx !== 0 || dy !== 0) {
        poseRef.current.yaw -= dx * 0.0022;
        poseRef.current.pitch = clamp(poseRef.current.pitch - dy * 0.0018, -0.3, 0.32);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
      dragging.current = false;
      keys.current.clear();
    };
  }, [mode, onPause, poseRef]);

  useFrame((state, delta) => {
    if (!body.current) return;
    const current = body.current.translation();
    let x = current.x;
    let y = current.y;
    let z = current.z;
    const dt = Math.min(delta, 0.05);

    if (mode === 'playing') {
      const pressed = keys.current;
      const mobileMove = useGameStore.getState().mobileMove;
      const forwardInput = Number(pressed.has('w')) - Number(pressed.has('s')) + mobileMove.y;
      const rightInput = Number(pressed.has('d')) - Number(pressed.has('a')) + mobileMove.x;
      movement.current.moving = forwardInput !== 0 || rightInput !== 0;
      const sprinting = pressed.has('shift') || useGameStore.getState().mobileSprint;
      movement.current.sprinting = sprinting;
      const inputLength = Math.hypot(forwardInput, rightInput) || 1;
      const forwardX = Math.sin(poseRef.current.yaw);
      const forwardZ = Math.cos(poseRef.current.yaw);
      const rightX = Math.cos(poseRef.current.yaw);
      const rightZ = -Math.sin(poseRef.current.yaw);
      const speed = sprinting ? 7 : 4.3;

      x += ((forwardX * forwardInput + rightX * rightInput) / inputLength) * speed * dt;
      z += ((forwardZ * forwardInput + rightZ * rightInput) / inputLength) * speed * dt;

      const touchJump = useGameStore.getState().consumeJumpRequest();
      if ((pressed.has(' ') || touchJump) && grounded.current) {
        verticalVelocity.current = 5.2;
        grounded.current = false;
        pressed.delete(' ');
      }
      verticalVelocity.current -= 9.8 * dt;
      y += verticalVelocity.current * dt;
      if (y <= 0) {
        y = 0;
        verticalVelocity.current = 0;
        grounded.current = true;
      }
      poseRef.current.recoil = (poseRef.current.recoil ?? 0) * Math.exp(-6 * dt);
    } else {
      movement.current.moving = false;
      movement.current.sprinting = false;
    }

    x = clamp(x, -25.8, 25.8);
    z = clamp(z, -30, 30);
    body.current.setNextKinematicTranslation({ x, y, z });
    poseRef.current.position.set(x, y, z);
    if (visual.current) visual.current.rotation.y = poseRef.current.yaw;
  });

  return (
    <RigidBody
      ref={body}
      type="kinematicPosition"
      colliders={false}
      position={[0, 0, 8.9]}
      enabledRotations={[false, false, false]}
      linearDamping={0}
    >
      <CapsuleCollider args={[0.52, 0.28]} position={[0, 1, 0]} />
      <group ref={visual}>
        <Soldier
          mode={mode === 'playing' ? 'playing' : 'entering'}
          modeStartedAt={modeStartedAt}
          basePosition={[0, 0, 0]}
          walkDuringIntro={false}
          movementRef={movement}
        />
        <MuzzleFlash />
      </group>
    </RigidBody>
  );
}

function MuzzleFlash() {
  const flash = useRef();
  const light = useRef();

  useFrame(() => {
    const active = performance.now() - useGameStore.getState().lastShotAt < 65;
    if (flash.current) flash.current.visible = active;
    if (light.current) light.current.intensity = active ? 3.5 : 0;
  });

  return (
    <group ref={flash} position={[0.08, 1.62, 1.48]} visible={false}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.11, 0.45, 6]} />
        <meshBasicMaterial color="#ffd277" />
      </mesh>
      <pointLight ref={light} color="#ffb34d" intensity={0} distance={3} />
    </group>
  );
}
