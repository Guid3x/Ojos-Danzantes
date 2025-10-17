import React, { useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3 } from 'three';

interface CameraAnimatorProps {
  onAnimationFinish: () => void;
}

const CameraAnimator: React.FC<CameraAnimatorProps> = ({ onAnimationFinish }) => {
  const { camera } = useThree();
  const [isAnimating, setIsAnimating] = useState(true);

  const finalPosition = new Vector3(0, 0, 5);
  const animationDuration = 5; // en segundos

  useFrame((state) => {
    if (!isAnimating) return;

    const elapsedTime = state.clock.getElapsedTime();

    if (elapsedTime >= animationDuration) {
      camera.position.copy(finalPosition);
      camera.lookAt(0, 0, 0);
      setIsAnimating(false);
      onAnimationFinish(); // Notificar que la animación ha terminado
      return;
    }

    const progress = elapsedTime / animationDuration;

    // La cámara hace un círculo completo
    const angle = progress * Math.PI * 2;
    // La cámara se acerca de 8 a 5 unidades de distancia
    const radius = 8 - 3 * progress;
    // La cámara se eleva y desciende en un arco suave
    const y = Math.sin(progress * Math.PI) * 3;

    camera.position.set(
      Math.sin(angle) * radius,
      y,
      Math.cos(angle) * radius
    );

    // Siempre mira hacia el centro del cilindro
    camera.lookAt(0, 0, 0);
  });

  return null; // Este componente no renderiza nada visible
};

export default CameraAnimator;