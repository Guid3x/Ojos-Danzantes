import React from 'react';

const HumanFigure = () => {
  const material = <meshStandardMaterial color="#e5e7eb" roughness={0.5} metalness={0.2} />;

  return (
    // El grupo permite mover y escalar toda la figura a la vez
    <group position={[0, -0.2, 0]} scale={0.8}>
      {/* Cabeza */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <sphereGeometry args={[0.3, 32, 32]} />
        {material}
      </mesh>
      
      {/* Torso */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[0.8, 1.2, 0.5]} />
        {material}
      </mesh>

      {/* Brazos */}
      <mesh position={[-0.55, 0.5, 0]} castShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        {material}
      </mesh>
      <mesh position={[0.55, 0.5, 0]} castShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        {material}
      </mesh>

      {/* Piernas */}
      <mesh position={[-0.2, -0.7, 0]} castShadow>
        <boxGeometry args={[0.35, 1.2, 0.4]} />
        {material}
      </mesh>
      <mesh position={[0.2, -0.7, 0]} castShadow>
        <boxGeometry args={[0.35, 1.2, 0.4]} />
        {material}
      </mesh>
    </group>
  );
};

export default HumanFigure;