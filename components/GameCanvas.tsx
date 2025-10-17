import React, { Suspense, useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Preload } from '@react-three/drei';
import * as THREE from 'three';
import Cylinder from './Cylinder';
import CameraAnimator from './CameraAnimator';
import Stage from './Stage';
import HumanFigure from './HumanFigure';
import CursorPoint from './CursorPoint';

// --- Game Configuration ---
const CYLINDER_RADIUS = 2;
const CYLINDER_HEIGHT = 4;
const Y_SEGMENTS = 10;
const RADIAL_SEGMENTS = 24;
// --------------------------


// A simple loading fallback component to show while the 3D assets are loading.
const Loader = () => {
    return (
        <div className="w-full h-full flex justify-center items-center">
            <div className="w-20 h-20 border-4 border-dashed rounded-full animate-spin border-cyan-500"></div>
            <span className="sr-only">Cargando...</span>
        </div>
    );
};

// This component rotates the world to keep the cursor in front of the camera.
// It now reads the cursor's continuous angle from a shared ref.
const WorldRotator = ({ groupRef, cursorAngleRef }) => {
  useFrame(() => {
    if (groupRef.current) {
      const targetRotation = -cursorAngleRef.current;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation,
        0.1 // Interpolation speed
      );
    }
  });

  return null;
};


const GameCanvas = () => {
  const [controlsEnabled, setControlsEnabled] = useState(false);
  // State to track the current movement direction based on key presses.
  const [moveDirection, setMoveDirection] = useState({ x: 0, y: 0 }); 
  const [verticalGridLines, setVerticalGridLines] = useState<number[]>([]);
  const groupRef = useRef<THREE.Group>(null!);
  const cursorAngleRef = useRef(0); // Shared ref for the cursor's angle.

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
        switch (event.key) {
            case 'ArrowUp':
                setMoveDirection({ x: 0, y: 1 });
                break;
            case 'ArrowDown':
                setMoveDirection({ x: 0, y: -1 });
                break;
            case 'ArrowLeft':
                setMoveDirection({ x: -1, y: 0 });
                break;
            case 'ArrowRight':
                setMoveDirection({ x: 1, y: 0 });
                break;
        }
    };
    
    const handleKeyUp = (event: KeyboardEvent) => {
        // Stop movement only if the released key matches the current direction.
        // This allows for smoother transitions when changing direction.
        setMoveDirection(prev => {
            if (event.key === 'ArrowUp' && prev.y === 1) return { x: 0, y: 0 };
            if (event.key === 'ArrowDown' && prev.y === -1) return { x: 0, y: 0 };
            if (event.key === 'ArrowLeft' && prev.x === -1) return { x: 0, y: 0 };
            if (event.key === 'ArrowRight' && prev.x === 1) return { x: 0, y: 0 };
            return prev; // Otherwise, keep moving
        });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return (
    <Suspense fallback={<Loader />}>
        <Canvas shadows camera={{ position: [0, 0, 8], fov: 75 }}>
            <ambientLight intensity={0.5} />
            <directionalLight 
                position={[10, 10, 5]} 
                intensity={1} 
                castShadow 
                shadow-mapSize-x={1024}
                shadow-mapSize-y={1024}
            />
            <spotLight 
              position={[0, 3.5, 0]} 
              angle={0.6} 
              penumbra={0.5} 
              intensity={8} 
              color="white" 
              castShadow 
            />
            <pointLight position={[0, -3, 0]} intensity={6} color="magenta" />
            
            <group ref={groupRef}>
              <Stage />
              <Cylinder 
                radius={CYLINDER_RADIUS}
                height={CYLINDER_HEIGHT}
                ySegments={Y_SEGMENTS}
                radialSegments={RADIAL_SEGMENTS}
                onGridReady={setVerticalGridLines}
              />
              <HumanFigure />
              <CursorPoint 
                moveDirection={moveDirection}
                cursorAngleRef={cursorAngleRef}
                radius={CYLINDER_RADIUS}
                height={CYLINDER_HEIGHT}
                ySegments={Y_SEGMENTS}
                verticalGridLines={verticalGridLines}
              />
            </group>
            
            <WorldRotator
              groupRef={groupRef}
              cursorAngleRef={cursorAngleRef}
            />

            <CameraAnimator onAnimationFinish={() => setControlsEnabled(true)} />
            <OrbitControls enabled={controlsEnabled} enableRotate={false} />
             
             <Preload all />
        </Canvas>
    </Suspense>
  );
};

export default GameCanvas;