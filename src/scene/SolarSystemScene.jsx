
import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  Stars,
  Line,
  useTexture,
} from '@react-three/drei'

import { planetData } from '../data/planetData'
import { getPlanetPosition } from '../simulation/orbitalMechanics'
import { getPlanetRotation } from '../simulation/rotationMechanics'

function Sun() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[3, 64, 64]} />
        <meshBasicMaterial color="#FDB813" />
      </mesh>

      <mesh>
        <sphereGeometry args={[3.5, 64, 64]} />
        <meshBasicMaterial
          color="#FDB813"
          transparent
          opacity={0.12}
        />
      </mesh>

      <pointLight
        color="#FFF1C1"
        intensity={180}
        distance={180}
        decay={2}
      />
    </group>
  )
}

function PlanetOrbit({ planet, selected }) {
  const points = useMemo(() => {
    const result = []
    const segments = 180

    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2

      const x =
        planet.visualOrbitRadius *
        (Math.cos(angle) - planet.eccentricity)

      const z =
        planet.visualOrbitRadius *
        Math.sqrt(1 - planet.eccentricity ** 2) *
        Math.sin(angle)

      result.push([x, 0, z])
    }

    return result
  }, [planet])

  return (
    <Line
      points={points}
      color={selected ? '#FFD166' : '#65708B'}
      lineWidth={selected ? 1.5 : 0.7}
      transparent
      opacity={selected ? 0.8 : 0.35}
    />
  )
}

function Planet({
  planet,
  elapsedDays,
  selected,
  onSelect,
}) {
  const texture = useTexture(`/planets/${planet.id}.jpg`)

  const position = getPlanetPosition(planet, elapsedDays)
  const rotation = getPlanetRotation(planet, elapsedDays)

  return (
    <group
      position={[position.x, position.y, position.z]}
      rotation={[0, 0, (planet.axialTiltDeg * Math.PI) / 180]}
      onClick={(event) => {
        event.stopPropagation()
        onSelect?.(planet.id)
      }}
    >
      {selected && (
        <mesh>
          <sphereGeometry args={[planet.visualRadius * 1.25, 32, 32]} />
          <meshBasicMaterial
            color="#FFD166"
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>
      )}

      <mesh rotation={[0, rotation, 0]}>
        <sphereGeometry
          args={[planet.visualRadius, 48, 48]}
        />

        <meshStandardMaterial
          map={texture}
          roughness={0.85}
          metalness={0}
        />
      </mesh>

      {planet.id === 'saturn' && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[planet.visualRadius * 1.35, planet.visualRadius * 2.2, 96]} />
          <meshStandardMaterial
            color="#C9AD83"
            side={2}
            transparent
            opacity={0.85}
          />
        </mesh>
      )}
    </group>
  )
}

function SolarSystemContents({
  planets,
  elapsedDays,
  selectedPlanetId,
  onSelectPlanet,
}) {
  return (
    <>
      <color attach="background" args={['#03040b']} />

      <ambientLight intensity={0.45} />

      <Stars
        radius={180}
        depth={80}
        count={7000}
        factor={4}
        saturation={0}
        fade
        speed={0.3}
      />

      <Sun />

      {planets.map((planet) => (
        <group key={planet.id}>
          <PlanetOrbit
            planet={planet}
            selected={selectedPlanetId === planet.id}
          />

          <Planet
            planet={planet}
            elapsedDays={elapsedDays}
            selected={selectedPlanetId === planet.id}
            onSelect={onSelectPlanet}
          />
        </group>
      ))}

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={8}
        maxDistance={220}
        target={[0, 0, 0]}
      />
    </>
  )
}

export default function SolarSystemScene({
  planets = planetData,
  elapsedDays = 0,
  selectedPlanetId = 'earth',
  onSelectPlanet,
}) {
  return (
    <div className="solar-system-scene">
      <Canvas
        camera={{
          position: [0, 90, 120],
          fov: 50,
          near: 0.1,
          far: 500,
        }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <SolarSystemContents
            planets={planets}
            elapsedDays={elapsedDays}
            selectedPlanetId={selectedPlanetId}
            onSelectPlanet={onSelectPlanet}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
