import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SPHERE_RADIUS = 0.08;
const VERTICAL_SPEED = 1; // Unidades por segundo (velocidad reducida)

interface CursorPointProps {
  moveDirection: { x: number; y: number };
  cursorAngleRef: React.MutableRefObject<number>;
  radius: number;
  height: number;
  ySegments: number;
  verticalGridLines: number[];
}

const CursorPoint: React.FC<CursorPointProps> = ({
  moveDirection,
  cursorAngleRef,
  radius,
  height,
  ySegments,
  verticalGridLines,
}) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const prevMoveDirection = useRef({ x: 0, y: 0 });
  const cylindricalPosition = useRef({ angle: 0, y: 0 });

  useEffect(() => {
    const { angle, y } = cylindricalPosition.current;
    const initialPosition = new THREE.Vector3(
      radius * 1.002 * Math.sin(angle),
      y,
      radius * 1.002 * Math.cos(angle)
    );
    meshRef.current.position.copy(initialPosition);
  }, [radius]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const isMoving = moveDirection.x !== 0 || moveDirection.y !== 0;
    const wasMoving = prevMoveDirection.current.x !== 0 || prevMoveDirection.current.y !== 0;
    
    const isMovingHorizontally = moveDirection.x !== 0;
    const isMovingVertically = moveDirection.y !== 0;
    const wasMovingHorizontally = prevMoveDirection.current.x !== 0;
    const wasMovingVertically = prevMoveDirection.current.y !== 0;

    const needsSnap = isMoving && (!wasMoving || (isMovingHorizontally && wasMovingVertically) || (isMovingVertically && wasMovingHorizontally));

    if (needsSnap) {
      if (isMovingHorizontally) { // Snap Y for horizontal movement
        const segmentHeight = height / ySegments;
        const currentY = cylindricalPosition.current.y;
        const yZero = -height / 2;
        const yNormalized = currentY - yZero;
        const closestSegment = Math.round(yNormalized / segmentHeight);
        const snappedY = closestSegment * segmentHeight + yZero;
        cylindricalPosition.current.y = THREE.MathUtils.clamp(snappedY, -height / 2, height / 2);
      } else if (isMovingVertically) { // Snap Angle for vertical movement
        if (verticalGridLines && verticalGridLines.length > 0) {
            const twoPi = Math.PI * 2;
            const currentAngleRaw = cylindricalPosition.current.angle;
            // Normalize angle to [0, 2*PI) before comparing to prevent floating point issues.
            const currentAngle = ((currentAngleRaw % twoPi) + twoPi) % twoPi;
            
            let closestAngle = verticalGridLines[0];
            let minDiff = Infinity;
    
            for (const lineAngle of verticalGridLines) {
                let diff = Math.abs(currentAngle - lineAngle);
                // Check the distance when wrapping around the circle
                if (diff > Math.PI) {
                    diff = twoPi - diff;
                }
    
                if (diff < minDiff) {
                    minDiff = diff;
                    closestAngle = lineAngle;
                }
            }
            cylindricalPosition.current.angle = closestAngle;
        }
      }
    }

    if (isMoving) {
      const { angle, y } = cylindricalPosition.current;
      let newAngle = angle;
      let newY = y;

      if (moveDirection.y !== 0) {
        newY += moveDirection.y * VERTICAL_SPEED * delta;
        newY = THREE.MathUtils.clamp(newY, -height / 2, height / 2);
      }
      
      if (moveDirection.x !== 0) {
        const angularSpeed = VERTICAL_SPEED / radius;
        newAngle += moveDirection.x * angularSpeed * delta;
      }
      
      // Normalize angle to be within [0, 2*PI) to keep it manageable
      const twoPi = Math.PI * 2;
      newAngle = ((newAngle % twoPi) + twoPi) % twoPi;

      cylindricalPosition.current = { angle: newAngle, y: newY };
      cursorAngleRef.current = newAngle;

      const pointRadius = radius * 1.002;
      const targetVector = new THREE.Vector3(
        pointRadius * Math.sin(newAngle),
        newY,
        pointRadius * Math.cos(newAngle)
      );
      
      const deltaMovement = new THREE.Vector3().subVectors(targetVector, meshRef.current.position);
      const distanceMoved = deltaMovement.length();

      if (distanceMoved > 0.0001) {
        const upVector = new THREE.Vector3(0, 1, 0);
        const tangent = new THREE.Vector3(Math.cos(newAngle), 0, -Math.sin(newAngle)); // Correct horizontal tangent
        const normal = new THREE.Vector3(Math.sin(newAngle), 0, Math.cos(newAngle)); // Outward normal

        let moveDirectionVector: THREE.Vector3;
        if(isMovingHorizontally) moveDirectionVector = tangent.clone().multiplyScalar(moveDirection.x);
        else moveDirectionVector = upVector.clone().multiplyScalar(moveDirection.y);
        
        const rotationAxis = new THREE.Vector3().crossVectors(moveDirectionVector, normal).normalize();
        const rotationAngle = distanceMoved / SPHERE_RADIUS;
        const rotationQuaternion = new THREE.Quaternion().setFromAxisAngle(rotationAxis, rotationAngle);
        meshRef.current.quaternion.premultiply(rotationQuaternion);
      }
      meshRef.current.position.copy(targetVector);
    }

    prevMoveDirection.current = moveDirection;
  });

  return (
    <mesh ref={meshRef} castShadow>
      <sphereGeometry args={[SPHERE_RADIUS, 16, 16]} />
      <meshStandardMaterial
        color="#ff00ff"
        emissive="#ff00ff"
        emissiveIntensity={4}
        toneMapped={false}
        metalness={0.2}
        roughness={0.1}
      />
    </mesh>
  );
};

export default CursorPoint;