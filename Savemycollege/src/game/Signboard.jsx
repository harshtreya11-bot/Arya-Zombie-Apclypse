import { useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

export default function Signboard({
  text,
  width,
  height,
  background = '#eadfc8',
  foreground = '#8d2925',
  fontSize = 56,
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 160;
    const context = canvas.getContext('2d');
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = '#a34838';
    context.lineWidth = 9;
    context.strokeRect(7, 7, canvas.width - 14, canvas.height - 14);
    context.fillStyle = foreground;
    context.font = `800 ${fontSize}px Arial, sans-serif`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, canvas.width / 2, canvas.height / 2 + 2, 900);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, [background, fontSize, foreground, text]);

  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial map={texture} roughness={0.76} />
    </mesh>
  );
}
