'use client'

import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Center, OrbitControls, useGLTF, Bounds } from '@react-three/drei'
import * as THREE from 'three'

// Rim light that intensifies on hover — sits behind the statue
function RimLight({ hovered }: { hovered: boolean }) {
  const leftRef = useRef<THREE.PointLight>(null)
  const rightRef = useRef<THREE.PointLight>(null)
  const topRef = useRef<THREE.SpotLight>(null)

  useFrame((_, delta) => {
    const target = hovered ? 1 : 0
    const speed = 3

    if (leftRef.current) {
      leftRef.current.intensity = THREE.MathUtils.damp(
        leftRef.current.intensity, target * 4.5, speed, delta
      )
    }
    if (rightRef.current) {
      rightRef.current.intensity = THREE.MathUtils.damp(
        rightRef.current.intensity, target * 3.2, speed, delta
      )
    }
    if (topRef.current) {
      topRef.current.intensity = THREE.MathUtils.damp(
        topRef.current.intensity, target * 60, speed, delta
      )
    }
  })

  return (
    <>
      {/* Left rim — warm gold */}
      <pointLight
        ref={leftRef}
        position={[-3.5, 1, -2]}
        color="#c9a86a"
        intensity={0}
        distance={12}
      />
      {/* Right rim — cool blue-white */}
      <pointLight
        ref={rightRef}
        position={[3.5, 0.5, -2]}
        color="#a8c4ff"
        intensity={0}
        distance={12}
      />
      {/* Top spotlight — punchy white */}
      <spotLight
        ref={topRef}
        position={[0, 6, -1]}
        angle={0.35}
        penumbra={0.9}
        color="#fff8f0"
        intensity={0}
        distance={16}
      />
    </>
  )
}

function StatueModel({
  url,
  rotation = [0, 0, 0],
}: {
  url: string
  rotation?: [number, number, number]
}) {
  const { scene } = useGLTF(url)
  return (
    <group rotation={rotation}>
      <primitive object={scene} />
    </group>
  )
}

// Inner scene — needs access to hovered state inside Canvas
function StatueScene({
  modelUrl,
  rotation,
  hovered,
}: {
  modelUrl: string
  rotation: [number, number, number]
  hovered: boolean
}) {
  return (
    <>
      {/* Base studio lighting — always on */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#f2ede4" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#c9a86a" />

      {/* Hover rim lights */}
      <RimLight hovered={hovered} />

      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.2}>
          <Center>
            <StatueModel url={modelUrl} rotation={rotation} />
          </Center>
        </Bounds>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
        />
      </Suspense>
    </>
  )
}

type StatuePlaceholderProps = {
  label: string
  modelUrl?: string
}

export function StatuePlaceholder({ label, modelUrl }: StatuePlaceholderProps) {
  const [hovered, setHovered] = useState(false)
  const normalizedModelUrl = modelUrl?.toLowerCase() ?? ''
  const needsXAxisCorrection =
    normalizedModelUrl.includes('zeus') ||
    normalizedModelUrl.includes('hermaphroditos')
  const isMoai = normalizedModelUrl.includes('moai')
  const modelRotation: [number, number, number] = needsXAxisCorrection
    ? [-Math.PI / 2, 0, 0]
    : isMoai
    ? [0, Math.PI, 0]
    : [0, 0, 0]

  return (
    <div
      className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden border border-gold/25 bg-[#0d0d0d] shadow-2xl transition-all duration-700"
      style={{
        boxShadow: hovered
          ? '0 0 60px rgba(201,168,106,0.18), 0 25px 60px rgba(0,0,0,0.6)'
          : '0 25px 60px rgba(0,0,0,0.5)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="view"
    >
      {/* Subtle gold border glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-700"
        style={{
          opacity: hovered ? 1 : 0,
          background:
            'linear-gradient(135deg, rgba(201,168,106,0.08) 0%, transparent 50%, rgba(201,168,106,0.05) 100%)',
        }}
      />

      {modelUrl ? (
        <Canvas
          camera={{ position: [0, 0, 4], fov: 45 }}
          dpr={[1, 2]}
          style={{ width: '100%', height: '100%' }}
        >
          <StatueScene
            modelUrl={modelUrl}
            rotation={modelRotation}
            hovered={hovered}
          />
        </Canvas>
      ) : (
        <div className="flex flex-col items-center gap-3 p-6 text-center">
          <div className="h-[1px] w-12 bg-gold/50" />
          <span className="font-sans text-xs tracking-[0.2em] text-foreground/50 uppercase">
            {label}
          </span>
          <span className="font-serif text-[0.65rem] italic text-gold/60">
            Model Offline
          </span>
        </div>
      )}
    </div>
  )
}