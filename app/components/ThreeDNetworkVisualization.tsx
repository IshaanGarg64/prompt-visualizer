'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

interface ThreeDNetworkVisualizationProps {
  topology: {
    nodes: Array<{
      id: string;
      label: string;
      type: string;
      position?: { x: number; y: number; z?: number };
    }>;
    links: Array<{
      id: string;
      source: string;
      target: string;
    }>;
  };
  concept: string;
}

function NetworkNode({ position, label, type }: { position: [number, number, number]; label: string; type: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  const color = type === 'router' ? '#3b82f6' : '#10b981';
  const size = type === 'router' ? 0.5 : 0.3;

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <Text
        position={[0, size + 0.3, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}

function NetworkLink({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  const points = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(
        (start[0] + end[0]) / 2,
        Math.max(start[1], end[1]) + 2,
        (start[2] + end[2]) / 2
      ),
      new THREE.Vector3(...end)
    );
    return curve.getPoints(50);
  }, [start, end]);

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(points.flatMap(p => [p.x, p.y, p.z])), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#64748b" linewidth={2} />
    </line>
  );
}

function Scene({ topology }: { topology: ThreeDNetworkVisualizationProps['topology'] }) {
  const nodePositions = useMemo(() => {
    const positions: { [key: string]: [number, number, number] } = {};
    topology.nodes.forEach((node, index) => {
      positions[node.id] = [
        (node.position?.x || index * 3) - (topology.nodes.length * 1.5),
        (node.position?.y || Math.random() * 4) - 2,
        node.position?.z || 0
      ];
    });
    return positions;
  }, [topology.nodes]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />

      {topology.nodes.map((node) => (
        <NetworkNode
          key={node.id}
          position={nodePositions[node.id]}
          label={node.label}
          type={node.type}
        />
      ))}

      {topology.links.map((link) => (
        <NetworkLink
          key={link.id}
          start={nodePositions[link.source]}
          end={nodePositions[link.target]}
        />
      ))}

      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
    </>
  );
}

export default function ThreeDNetworkVisualization({ topology, concept }: ThreeDNetworkVisualizationProps) {
  return (
    <div className="w-full h-96 bg-gray-900 rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-3 bg-gray-800 border-b border-gray-700">
        <h4 className="text-sm font-medium text-white">{concept} - 3D Network Topology</h4>
        <p className="text-xs text-gray-400">Use mouse to rotate, zoom, and pan</p>
      </div>
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <Scene topology={topology} />
      </Canvas>
    </div>
  );
}