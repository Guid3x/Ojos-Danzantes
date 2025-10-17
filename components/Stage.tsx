import React from 'react';

const Stage = () => {
  return (
    <group position={[0, -2.1, 0]}>
      {/* Plataforma principal del helipuerto */}
      <mesh receiveShadow>
        <cylinderGeometry args={[5, 5, 0.2, 64]} />
        <meshStandardMaterial color="#374151" roughness={0.5} />
      </mesh>

      {/* Círculo amarillo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <ringGeometry args={[4, 4.2, 64]} />
        <meshStandardMaterial 
            color="#facc15" 
            emissive="#facc15" 
            emissiveIntensity={0.2} 
            side={2} // THREE.DoubleSide
        />
      </mesh>

      {/* Letra 'H' amarilla */}
      <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <mesh position={[-1.2, 0, 0]}>
            <boxGeometry args={[0.4, 2.5, 0.1]} />
            <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[1.2, 0, 0]}>
            <boxGeometry args={[0.4, 2.5, 0.1]} />
            <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.2} />
        </mesh>
        <mesh>
            <boxGeometry args={[2.8, 0.4, 0.1]} />
            <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.2} />
        </mesh>
      </group>
    </group>
  );
};

export default Stage;
