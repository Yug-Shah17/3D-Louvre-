'use client'

import { useEffect, useRef, useState, useMemo, type RefObject } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  PerspectiveCamera,
  MeshTransmissionMaterial,
  Float,
  AdaptiveDpr,
} from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'

const GOLD = '#c9a86a'

// Floating dust/particle field — small gold specks drifting in the scene
function DustParticles({ count = 90 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null)

  // Generate random particle positions once
  const { positions, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const phases = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 14  // x spread
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10  // y spread
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8   // z spread
      speeds[i] = 0.08 + Math.random() * 0.14
      phases[i] = Math.random() * Math.PI * 2
    }

    return { positions, speeds, phases }
  }, [count])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      const baseY = positions[i * 3 + 1]
      // Drift upward slowly and oscillate horizontally
      pos[i * 3 + 1] = baseY + Math.sin(t * speeds[i] + phases[i]) * 0.3
      pos[i * 3 + 0] = positions[i * 3] + Math.cos(t * speeds[i] * 0.6 + phases[i]) * 0.15
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true
    // Very slow overall rotation of the cloud
    meshRef.current.rotation.y = t * 0.008
  })

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return geo
  }, [positions])

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        color="#c9a86a"
        size={0.025}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function Pyramid({
  reducedMotion,
  scrollProgress,
}: {
  reducedMotion: boolean
  scrollProgress: RefObject<number>
}) {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!group.current) return
    if (!reducedMotion) {
      group.current.rotation.y += delta * 0.05
    }

    const progress = reducedMotion ? 0 : scrollProgress.current
    const scaleFactor = 1 + progress * 3.5
    group.current.scale.set(scaleFactor, scaleFactor, scaleFactor)
    group.current.position.z = progress * 9
    group.current.position.y = -1.9 + progress * 3.8
  })

  const radius = 2.1
  const height = 2.6
  const segments = 4

  return (
    <group ref={group} position={[0, -1.9, 0]}>
      <mesh rotation={[0, Math.PI / 4, 0]} position={[0, -0.1, 0]}>
        <coneGeometry args={[radius, height, segments, 1, false]} />
        <MeshTransmissionMaterial
          transmission={1}
          thickness={1.2}
          roughness={0.06}
          ior={1.35}
          chromaticAberration={0.06}
          anisotropy={0.2}
          distortion={0.1}
          distortionScale={0.3}
          temporalDistortion={0.05}
          attenuationDistance={4}
          attenuationColor="#fff6e0"
          color="#fbf3df"
          background={new THREE.Color('#0a0a0a')}
        />
      </mesh>

      <mesh rotation={[0, Math.PI / 4, 0]} position={[0, -0.1, 0]} scale={1.015}>
        <coneGeometry args={[radius, height, segments, 1, false]} />
        <meshStandardMaterial
          color={GOLD}
          emissive={GOLD}
          emissiveIntensity={1.4}
          roughness={0.35}
          metalness={0.9}
          wireframe
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.42, 0]}>
        <ringGeometry args={[2.7, 2.78, 64]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function SceneLighting({
  pointerLighting,
  transitionProgress,
}: {
  pointerLighting: boolean
  transitionProgress: RefObject<number>
}) {
  const spotRef = useRef<THREE.SpotLight>(null)
  const directionalRef = useRef<THREE.DirectionalLight>(null)

  useFrame(({ pointer }, delta) => {
    const spot = spotRef.current
    const directional = directionalRef.current
    if (!spot || !directional) return

    const pointerX = pointerLighting ? pointer.x : 0
    const pointerY = pointerLighting ? pointer.y : 0
    const pulse = Math.sin(transitionProgress.current * Math.PI)

    spot.position.x = THREE.MathUtils.damp(spot.position.x, 3 + pointerX * 0.8, 4, delta)
    spot.position.y = THREE.MathUtils.damp(spot.position.y, 7 + pointerY * 0.45, 4, delta)
    spot.intensity = THREE.MathUtils.damp(spot.intensity, 140 + pulse * 42, 4, delta)

    directional.position.x = THREE.MathUtils.damp(directional.position.x, -4 + pointerX * 0.35, 4, delta)
    directional.position.y = THREE.MathUtils.damp(directional.position.y, 2 + pointerY * 0.2, 4, delta)
  })

  return (
    <>
      <spotLight
        ref={spotRef}
        position={[3, 7, 6]}
        angle={0.5}
        penumbra={0.8}
        intensity={140}
        color="#ffdca8"
        distance={30}
      />
      <directionalLight
        ref={directionalRef}
        position={[-4, 2, -6]}
        intensity={2.2}
        color="#8fb4ff"
      />
    </>
  )
}

function Scene({
  reducedMotion,
  enableBloom,
  pointerLighting,
  transitionProgress,
  scrollProgress,
}: {
  reducedMotion: boolean
  enableBloom: boolean
  pointerLighting: boolean
  transitionProgress: RefObject<number>
  scrollProgress: RefObject<number>
}) {
  return (
    <>
      <PerspectiveCamera makeDefault fov={45} position={[0, 0, 12.5]} />
      <ambientLight intensity={0.18} />
      <SceneLighting pointerLighting={pointerLighting} transitionProgress={transitionProgress} />

      {/* Dust particles — hidden when reduced motion is on */}
      {!reducedMotion && <DustParticles count={90} />}

      {reducedMotion ? (
        <Pyramid reducedMotion scrollProgress={scrollProgress} />
      ) : (
        <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.3} floatingRange={[-0.05, 0.05]}>
          <Pyramid reducedMotion={false} scrollProgress={scrollProgress} />
        </Float>
      )}

      {enableBloom && (
        <EffectComposer>
          <Bloom intensity={0.7} luminanceThreshold={0.6} luminanceSmoothing={0.9} mipmapBlur />
          <Vignette eskil={false} offset={0.25} darkness={0.85} />
        </EffectComposer>
      )}

      <AdaptiveDpr pixelated />
    </>
  )
}

export default function PyramidScene() {
  const [mounted, setMounted] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [enableBloom, setEnableBloom] = useState(true)
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5])
  const [vh, setVh] = useState(900)
  const [active, setActive] = useState(true)
  const [pointerLighting, setPointerLighting] = useState(false)
  const transitionProgress = useRef(0)
  const scrollProgress = useRef(0)

  const { scrollY } = useScroll()
  const canvasOpacity = useTransform(scrollY, [0, vh * 0.55, vh * 0.98], [1, 1, 0])
  const transitionGlow = useTransform(scrollY, [vh * 0.58, vh * 0.78, vh * 1.02], [0, 0.34, 0])
  const transitionLine = useTransform(scrollY, [vh * 0.62, vh * 0.86, vh * 1.02], [0, 1, 0])

  useMotionValueEvent(scrollY, 'change', (v) => {
    const transitionStart = vh * 0.58
    const transitionEnd = vh * 1.02
    transitionProgress.current = Math.min(
      1,
      Math.max(0, (v - transitionStart) / (transitionEnd - transitionStart)),
    )
    scrollProgress.current = Math.min(1, Math.max(0, v / (vh || 900)))
    const stillActive = v < vh * 1.05
    setActive((prev) => (prev !== stillActive ? stillActive : prev))
  })

  useEffect(() => {
    setMounted(true)
    const setHeight = () => setVh(window.innerHeight)
    setHeight()
    window.addEventListener('resize', setHeight)
    return () => window.removeEventListener('resize', setHeight)
  }, [])

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileQuery = window.matchMedia('(max-width: 767px)')
    const pointerQuery = window.matchMedia('(pointer: fine)')

    const apply = () => {
      setReducedMotion(motionQuery.matches)
      setPointerLighting(pointerQuery.matches && !motionQuery.matches)
      const isMobile = mobileQuery.matches
      setEnableBloom(!isMobile)
      setDpr(isMobile ? [1, 1] : [1, 1.5])
    }

    apply()
    motionQuery.addEventListener('change', apply)
    mobileQuery.addEventListener('change', apply)
    pointerQuery.addEventListener('change', apply)
    return () => {
      motionQuery.removeEventListener('change', apply)
      mobileQuery.removeEventListener('change', apply)
      pointerQuery.removeEventListener('change', apply)
    }
  }, [])

  if (!mounted) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          opacity: canvasOpacity,
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <Canvas
          frameloop={active ? 'always' : 'never'}
          dpr={dpr}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%' }}
        >
          <color attach="background" args={['#0a0a0a']} />
          <Scene
            reducedMotion={reducedMotion}
            enableBloom={enableBloom}
            pointerLighting={pointerLighting}
            transitionProgress={transitionProgress}
            scrollProgress={scrollProgress}
          />
        </Canvas>
      </motion.div>

      {!reducedMotion ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1]"
          style={{
            opacity: transitionGlow,
            background: 'radial-gradient(ellipse at 50% 82%, rgba(201,168,106,0.2), transparent 48%)',
          }}
        >
          <motion.span
            className="absolute right-0 bottom-[8vh] left-0 mx-auto h-px w-[72vw] origin-center bg-gold/45"
            style={{ scaleX: transitionLine }}
          />
        </motion.div>
      ) : null}
    </>
  )
}
