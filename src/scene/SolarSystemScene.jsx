
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import {
  Canvas,
  useFrame,
  useThree,
} from '@react-three/fiber'

import {
  OrbitControls,
  Stars,
  Line,
  Html,
  useTexture,
} from '@react-three/drei'

import * as THREE from 'three'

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
  showLabels,
}) {
  const texture = useTexture(
    `${import.meta.env.BASE_URL}planets/${planet.id}.jpg`
  )

  const position = getPlanetPosition(planet, elapsedDays)
  const rotation = getPlanetRotation(planet, elapsedDays)

  return (
    <group
      position={[position.x, position.y, position.z]}
      rotation={[
        0,
        0,
        (planet.axialTiltDeg * Math.PI) / 180,
      ]}
      onClick={(event) => {
        event.stopPropagation()
        onSelect?.(planet.id)
      }}
    >
      {selected && (
        <mesh>
          <sphereGeometry
            args={[planet.visualRadius * 1.25, 32, 32]}
          />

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
          <ringGeometry
            args={[
              planet.visualRadius * 1.35,
              planet.visualRadius * 2.2,
              96,
            ]}
          />

          <meshStandardMaterial
            color="#C9AD83"
            side={2}
            transparent
            opacity={0.85}
          />
        </mesh>
      )}

      {showLabels && (
        <Html
          position={[
            0,
            planet.visualRadius + 0.8,
            0,
          ]}
          center
          distanceFactor={12}
          occlude={false}
          style={{ pointerEvents: 'none' }}
        >
          <div className="planet-label">
            {planet.name}
          </div>
        </Html>
      )}
    </group>
  )
}

function CameraController({
  controlsRef,
  focusPlanet,
  elapsedDays,
}) {
  const { camera } = useThree()

  const previousMode = useRef(undefined)
  const previousTarget = useRef(new THREE.Vector3())

  const desiredOffset = useRef(
    new THREE.Vector3(0, 90, 120),
  )

  const isTransitioning = useRef(false)

  const targetPosition = useRef(new THREE.Vector3())
  const desiredPosition = useRef(new THREE.Vector3())

  useFrame((_, delta) => {
    const controls = controlsRef.current

    if (!controls) return

    const currentMode = focusPlanet?.id ?? null

    if (previousMode.current !== currentMode) {
      previousMode.current = currentMode

      if (focusPlanet) {
        const direction = camera.position
          .clone()
          .sub(controls.target)
          .normalize()

        const distance = Math.max(
          focusPlanet.visualRadius * 6,
          8,
        )

        desiredOffset.current
          .copy(direction)
          .multiplyScalar(distance)
      } else {
        desiredOffset.current.set(0, 90, 120)
      }

      isTransitioning.current = true
    }

    if (focusPlanet) {
      const position = getPlanetPosition(
        focusPlanet,
        elapsedDays,
      )

      targetPosition.current.set(
        position.x,
        position.y,
        position.z,
      )
    } else {
      targetPosition.current.set(0, 0, 0)
    }

    const smoothing =
      1 - Math.exp(-4 * Math.min(delta, 0.1))

    if (isTransitioning.current) {
      desiredPosition.current
        .copy(targetPosition.current)
        .add(desiredOffset.current)

      controls.target.lerp(
        targetPosition.current,
        smoothing,
      )

      camera.position.lerp(
        desiredPosition.current,
        smoothing,
      )

      if (
        camera.position.distanceTo(
          desiredPosition.current,
        ) < 0.05 &&
        controls.target.distanceTo(
          targetPosition.current,
        ) < 0.03
      ) {
        camera.position.copy(desiredPosition.current)
        controls.target.copy(targetPosition.current)

        isTransitioning.current = false
      }
    } else if (focusPlanet) {
      const movement = targetPosition.current
        .clone()
        .sub(previousTarget.current)

      camera.position.add(movement)
      controls.target.copy(targetPosition.current)
    }

    previousTarget.current.copy(targetPosition.current)

    controls.update()
  })

  return null
}

function SolarSystemContents({
  planets,
  elapsedDays,
  selectedPlanetId,
  onSelectPlanet,
  focusPlanet,
  controlsRef,
  showOrbits,
  showLabels,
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
          {showOrbits && (
            <PlanetOrbit
              planet={planet}
              selected={selectedPlanetId === planet.id}
            />
          )}

          <Planet
            planet={planet}
            elapsedDays={elapsedDays}
            selected={selectedPlanetId === planet.id}
            onSelect={onSelectPlanet}
            showLabels={showLabels}
          />
        </group>
      ))}

      <OrbitControls
        ref={controlsRef}
        enablePan
        enableZoom
        enableRotate
        minDistance={5}
        maxDistance={220}
        target={[0, 0, 0]}
      />

      <CameraController
        controlsRef={controlsRef}
        focusPlanet={focusPlanet}
        elapsedDays={elapsedDays}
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
  const [focusedPlanetId, setFocusedPlanetId] = useState(null)

  const [showOrbits, setShowOrbits] = useState(true)
  const [showLabels, setShowLabels] = useState(true)

  const controlsRef = useRef(null)
  const initialSelectedId = useRef(selectedPlanetId)

  const focusedPlanet = planets.find(
    (planet) => planet.id === focusedPlanetId,
  ) ?? null

  useEffect(() => {
    if (selectedPlanetId !== initialSelectedId.current) {
      initialSelectedId.current = selectedPlanetId
      setFocusedPlanetId(selectedPlanetId)
    }
  }, [selectedPlanetId])

  const handleSelectPlanet = (planetId) => {
    setFocusedPlanetId(planetId)
    onSelectPlanet?.(planetId)
  }

  const handleResetView = () => {
    setFocusedPlanetId(null)
  }

  return (
    <div className="solar-system-scene">
      <div className="scene-visual-controls">
        <button
          type="button"
          className={`scene-toggle-button ${showOrbits ? 'active' : ''}`}
          onClick={() => {
            setShowOrbits((current) => !current)
          }}
          aria-pressed={showOrbits}
        >
          <span aria-hidden="true">◎</span>
          Orbits: {showOrbits ? 'On' : 'Off'}
        </button>

        <button
          type="button"
          className={`scene-toggle-button ${showLabels ? 'active' : ''}`}
          onClick={() => {
            setShowLabels((current) => !current)
          }}
          aria-pressed={showLabels}
        >
          <span aria-hidden="true">Aa</span>
          Labels: {showLabels ? 'On' : 'Off'}
        </button>

        {focusedPlanet && (
          <button
            type="button"
            className="focus-reset-button"
            onClick={handleResetView}
          >
            <span aria-hidden="true">↺</span>
            Reset View
          </button>
        )}
      </div>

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
            onSelectPlanet={handleSelectPlanet}
            focusPlanet={focusedPlanet}
            controlsRef={controlsRef}
            showOrbits={showOrbits}
            showLabels={showLabels}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
