import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// GitHub contribution colors
const THEME_COLORS = {
    dark: {
        0: '#161b22',
        1: '#0e4429',
        2: '#006d32',
        3: '#26a641',
        4: '#39d353',
        plane: '#0d1117'
    },
    light: {
        0: '#ebedf0',
        1: '#9be9a8',
        2: '#40c463',
        3: '#30a14e',
        4: '#216e39',
        plane: '#ffffff'
    }
};

const Bar = ({ position, height, color }) => {
    const mesh = useRef();

    return (
        <mesh position={position} ref={mesh} castShadow receiveShadow>
            <RoundedBox args={[0.8, height, 0.8]} radius={0.05} smoothness={4}>
                <meshStandardMaterial color={color} roughness={0.2} metalness={0.1} />
            </RoundedBox>
        </mesh>
    );
};

const ContributionCity = ({ data, theme }) => {
    const colors = THEME_COLORS[theme] || THEME_COLORS.dark;

    const bars = useMemo(() => {
        if (!data || !data.contributions) return [];

        const items = [];

        data.contributions.forEach((day, index) => {
            const x = Math.floor(index / 7);
            const z = index % 7;

            const level = day.level;
            const count = day.count;

            const height = count > 0 ? Math.max(0.5, count * 0.5) : 0.1;

            items.push({
                position: [x - 26, height / 2, z - 3.5],
                height: height,
                color: colors[level] || colors[0],
                key: day.date
            });
        });

        return items;
    }, [data, colors]);

    return (
        <group>
            {bars.map((bar) => (
                <Bar key={bar.key} {...bar} />
            ))}
            {/* Base plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
                <planeGeometry args={[60, 15]} />
                <meshStandardMaterial color={colors.plane} />
            </mesh>
        </group>
    );
};

const Visualizer = ({ data, theme = 'dark' }) => {
    return (
        <div className="glass-panel" style={{ width: '100%', height: '600px', marginTop: '2rem' }}>
            <Canvas shadows dpr={[1, 2]} gl={{ preserveDrawingBuffer: true }}>
                <PerspectiveCamera makeDefault position={[40, 40, 40]} fov={25} />
                <OrbitControls
                    enablePan={true}
                    enableZoom={true}
                    enableRotate={true}
                    autoRotate={true}
                    autoRotateSpeed={0.5}
                />

                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[10, 20, 10]}
                    intensity={1}
                    castShadow
                    shadow-mapSize={[1024, 1024]}
                />

                <ContributionCity data={data} theme={theme} />

                <Environment preset="city" />
            </Canvas>
        </div>
    );
};

export default Visualizer;
