
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

function SunPreview() {
  return (
    <mesh>
      <sphereGeometry args={[2, 64, 64]} />
      <meshBasicMaterial color="#FDB813" />
    </mesh>
  );
}

export default function SolarSystemScene() {
  return (
    <div className="solar-system-scene">
      <Canvas
        camera={{
          position: [0, 12, 25],
          fov: 50,
          near: 0.1,
          far: 1000,
        }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#03040b"]} />

        <ambientLight intensity={0.5} />

        <pointLight
          position={[0, 0, 0]}
          intensity={2}
          color="#ffffff"
        />

        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={0.5}
        />

        <SunPreview />

        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          minDistance={5}
          maxDistance={100}
        />
      </Canvas>
    </div>
  );
}
