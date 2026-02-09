"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Sky } from "@react-three/drei";
import * as THREE from "three";

function Mountains() {
    const meshRef = useRef<THREE.Mesh>(null);

    // OPTIMIZED: Reduced from 128x128 to 64x64 for better performance
    const { geometry, material } = useMemo(() => {
        const geo = new THREE.PlaneGeometry(100, 100, 64, 64);
        geo.rotateX(-Math.PI / 2);

        const vertices = geo.attributes.position.array;
        for (let i = 0; i < vertices.length; i += 3) {
            const x = vertices[i];
            const z = vertices[i + 2];

            const dist = Math.sqrt(x * x + z * z);
            let h = 0;

            // Simplified calculation for performance
            h += Math.sin(x * 0.1) * Math.cos(z * 0.1) * 5;
            h += Math.sin(x * 0.05 + 2) * Math.cos(z * 0.05 + 1) * 10;

            const falloff = Math.max(0, 1 - dist / 40);
            vertices[i + 1] = h * falloff;
        }

        geo.computeVertexNormals();

        const mat = new THREE.MeshStandardMaterial({
            color: "#4a8baa",
            roughness: 0.8,
            metalness: 0.1,
            flatShading: true,
        });

        return { geometry: geo, material: mat };
    }, []);

    // OPTIMIZED: Slower, smoother animation
    useFrame((state) => {
        if (meshRef.current) {
            const { x, y } = state.mouse;
            meshRef.current.rotation.y = THREE.MathUtils.lerp(
                meshRef.current.rotation.y,
                state.clock.getElapsedTime() * 0.01 + x * 0.05,
                0.05
            );
            meshRef.current.rotation.x = THREE.MathUtils.lerp(
                meshRef.current.rotation.x,
                -Math.PI / 2 + y * 0.02,
                0.05
            );
        }
    });

    return (
        <mesh ref={meshRef} geometry={geometry} material={material} position={[0, -10, 0]} />
    );
}

function SnowPeaks() {
    // OPTIMIZED: Reduced geometry complexity
    const { geometry, material } = useMemo(() => {
        const geo = new THREE.PlaneGeometry(100, 100, 64, 64);
        geo.rotateX(-Math.PI / 2);

        const vertices = geo.attributes.position.array;
        for (let i = 0; i < vertices.length; i += 3) {
            const x = vertices[i];
            const z = vertices[i + 2];
            const dist = Math.sqrt(x * x + z * z);

            let h = 0;
            h += Math.sin(x * 0.1) * Math.cos(z * 0.1) * 5;
            h += Math.sin(x * 0.05 + 2) * Math.cos(z * 0.05 + 1) * 10;

            const falloff = Math.max(0, 1 - dist / 40);
            const height = h * falloff;

            // Only show snow on peaks
            vertices[i + 1] = height > 5 ? height + 0.1 : -100;
        }

        geo.computeVertexNormals();

        const mat = new THREE.MeshStandardMaterial({
            color: "#ffffff",
            roughness: 0.3,
            metalness: 0.2,
            flatShading: true,
        });

        return { geometry: geo, material: mat };
    }, []);

    return <mesh geometry={geometry} material={material} position={[0, -10, 0]} />;
}

// OPTIMIZED: Simplified cloud component
function Clouds() {
    return (
        <>
            <mesh position={[-20, 8, -30]}>
                <sphereGeometry args={[3, 8, 8]} />
                <meshStandardMaterial color="#ffffff" transparent opacity={0.4} />
            </mesh>
            <mesh position={[25, 10, -25]}>
                <sphereGeometry args={[4, 8, 8]} />
                <meshStandardMaterial color="#ffffff" transparent opacity={0.3} />
            </mesh>
        </>
    );
}

export default function MountainScene() {
    return (
        <Canvas
            style={{ position: "absolute", inset: 0 }}
            dpr={[1, 1.5]} // OPTIMIZED: Reduced max DPR from 2 to 1.5
            performance={{ min: 0.5 }} // OPTIMIZED: Performance throttling
        >
            <PerspectiveCamera makeDefault position={[0, 15, 30]} fov={50} />

            {/* OPTIMIZED: Simplified lighting */}
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 20, 10]} intensity={0.8} />

            <Mountains />
            <SnowPeaks />
            <Clouds />

            <Sky
                distance={450000}
                sunPosition={[0, 1, 0]}
                inclination={0.6}
                azimuth={0.25}
            />

            <fog attach="fog" args={["#c8e6f0", 30, 80]} />
        </Canvas>
    );
}
