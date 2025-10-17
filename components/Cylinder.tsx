import React, { useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { Edges } from '@react-three/drei';

interface CylinderProps {
  radius: number;
  height: number;
  ySegments: number;
  radialSegments: number;
  onGridReady: (verticalLines: number[]) => void;
}

const CylinderPanel = ({ position, geometryArgs, material }) => {
  return (
    <mesh position={position}>
      <cylinderGeometry args={geometryArgs} />
      {material}
      <Edges
        scale={1.001}
        color="#083344"
      />
    </mesh>
  );
};

const Cylinder: React.FC<CylinderProps> = ({ radius, height, ySegments, radialSegments, onGridReady }) => {
  const panelMaterial = (
    <meshStandardMaterial
      color="#06b6d4"
      emissive="#06b6d4"
      emissiveIntensity={2}
      toneMapped={false}
      side={THREE.DoubleSide}
    />
  );

  const { panelsData, verticalLines } = useMemo(() => {
    const data = [];
    const lines = new Set<number>();
    const segmentHeight = height / ySegments;

    for (let y = 0; y < ySegments; y++) {
      let currentAngle = 0;
      while (currentAngle < Math.PI * 2 - 0.001) {
        lines.add(currentAngle);

        const panelWidthRoll = Math.random();
        let panelWidthSegments = 1;
        if (panelWidthRoll > 0.8) {
          panelWidthSegments = 3;
        } else if (panelWidthRoll > 0.5) {
          panelWidthSegments = 2;
        }

        let thetaLength = (Math.PI * 2 / radialSegments) * panelWidthSegments;
        
        if (currentAngle + thetaLength > Math.PI * 2) {
          thetaLength = Math.PI * 2 - currentAngle;
        }

        data.push({
            key: `panel-${y}-${currentAngle.toFixed(2)}`,
            position: [0, y * segmentHeight - height / 2 + segmentHeight / 2, 0],
            geometryArgs: [
                radius,
                radius,
                segmentHeight,
                12,
                1,
                true,
                currentAngle,
                thetaLength,
            ],
        });

        currentAngle += thetaLength;

        if (currentAngle >= Math.PI * 2 - 0.001) {
            break;
        }
      }
    }
    return { panelsData: data, verticalLines: Array.from(lines) };
  }, [radius, height, ySegments, radialSegments]);

  useEffect(() => {
    if (verticalLines.length > 0) {
        onGridReady(verticalLines);
    }
  }, [verticalLines, onGridReady]);

  return (
    <group>
      <mesh>
        <cylinderGeometry args={[radius, radius, height, 64, 1, true]} />
        <meshStandardMaterial
          color="#0891b2"
          transparent
          opacity={0.15}
          roughness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {panelsData.map(props => (
        <CylinderPanel
          key={props.key}
          position={props.position}
          geometryArgs={props.geometryArgs}
          material={panelMaterial}
        />
      ))}
    </group>
  );
};

export default Cylinder;