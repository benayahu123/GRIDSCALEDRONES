"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Generate some random points to simulate a LiDAR point cloud
function PointCloud() {
    const count = 5000;
    const positions = useMemo(() => {
        const p = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            // Create a basic terrain-like structure
            const x = (Math.random() - 0.5) * 10;
            const z = (Math.random() - 0.5) * 10;
            // Add some noise for height (y)
            const y = Math.sin(x) * Math.cos(z) * 1.5 + (Math.random() - 0.5) * 0.5;

            p[i * 3] = x;
            p[i * 3 + 1] = y;
            p[i * 3 + 2] = z;
        }
        return p;
    }, []);

    const ref = useRef<THREE.Points>(null);

    useFrame((state) => {
        if (ref.current) {
            // Slowly rotate to show off the 3D aspect
            ref.current.rotation.y = state.clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#2563eb" // Tailwind blue-600
                size={0.07}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.6}
            />
        </Points>
    );
}

export default function ThreeDScene() {
    return (
        <div className="absolute inset-0 z-0 bg-slate-50">
            <Canvas
                dpr={[1, 2]}
                camera={{ position: [5, 5, 5], fov: 45 }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance'
                }}
            >
                <ambientLight intensity={0.9} />
                <pointLight position={[10, 10, 10]} intensity={2} />
                <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
                    <PointCloud />
                </Float>
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
            </Canvas>
        </div>
    );
}
