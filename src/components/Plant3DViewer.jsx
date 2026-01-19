import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Stage, OrbitControls, Html } from '@react-three/drei';

function Model({ url }) {
    const { scene } = useGLTF(url);
    // Clone scene to avoid reusing the same instance if used multiple times
    const clonedScene = scene.clone();
    return <primitive object={clonedScene} />;
}

function Loader() {
    return (
        <Html center>
            <div className="loader">
                <div className="spinner"></div>
                <p>Loading Plant...</p>
            </div>
        </Html>
    );
}

export default function Plant3DViewer({ modelUrl, intensity = 1, environment = "city" }) {
    return (
        <div className="canvas-container" style={{ height: '400px', width: '100%', borderRadius: '1rem', overflow: 'hidden' }}>
            <Canvas shadows dpr={[1, 2]} camera={{ fov: 50 }}>
                <Suspense fallback={<Loader />}>
                    <Stage environment={environment} intensity={intensity} contactShadow={false}>
                        {modelUrl ? <Model url={modelUrl} /> :
                            // Placeholder geometry if no model provided
                            <mesh>
                                <capsuleGeometry args={[1, 3, 4, 8]} />
                                <meshStandardMaterial color="#4ade80" transparent opacity={0.8} />
                            </mesh>
                        }
                    </Stage>
                </Suspense>
                <OrbitControls autoRotate autoRotateSpeed={0.5} makeDefault />
            </Canvas>
        </div>
    );
}
