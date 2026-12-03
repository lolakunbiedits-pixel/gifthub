import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox, Sparkles } from '@react-three/drei'

const C = { blush: '#FFE3EF', bubble: '#FF8FC7', hot: '#FF3D8B', berry: '#3B0A26', pearl: '#FFF7FA' }

const Glossy = ({ color = C.hot }) => (
  <meshPhysicalMaterial color={color} roughness={0.12} clearcoat={1} clearcoatRoughness={0.08} />
)
const Pearl = () => (
  <meshPhysicalMaterial color={C.pearl} roughness={0.28} clearcoat={0.8} iridescence={0.6} />
)

const extrude = { depth: 0.35, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.12, bevelSegments: 8, curveSegments: 24 }

function PlayButton({ glass }) {
  const triangle = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.35, 0.5)
    s.lineTo(0.55, 0)
    s.lineTo(-0.35, -0.5)
    s.closePath()
    const g = new THREE.ExtrudeGeometry(s, { ...extrude, depth: 0.2, bevelThickness: 0.08, bevelSize: 0.08 })
    g.center()
    return g
  }, [])
  return (
    <group>
      <RoundedBox args={[2.6, 1.85, 0.5]} radius={0.24} smoothness={8}>
        {glass ? (
          <meshPhysicalMaterial color={C.bubble} roughness={0.08} transmission={0.7} thickness={0.8} ior={1.4} clearcoat={1} />
        ) : (
          <Glossy color={C.bubble} />
        )}
      </RoundedBox>
      <mesh geometry={triangle} position={[0.08, 0, 0.4]}>
        <Pearl />
      </mesh>
    </group>
  )
}

function FilmReel() {
  const ref = useRef()
  useFrame((_, dt) => { ref.current.rotation.z += dt * 0.35 })
  return (
    <group ref={ref}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.75, 0.75, 0.22, 48]} />
        <Pearl />
      </mesh>
      <mesh>
        <torusGeometry args={[0.75, 0.1, 20, 64]} />
        <Glossy />
      </mesh>
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.43, Math.sin(a) * 0.43, 0.12]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.17, 0.17, 0.03, 32]} />
            <Glossy color={C.berry} />
          </mesh>
        )
      })}
    </group>
  )
}

function Stripes({ y }) {
  return [-0.52, -0.17, 0.18, 0.53].map((x) => (
    <mesh key={x} position={[x, y, 0.12]} rotation-z={-0.6}>
      <boxGeometry args={[0.13, 0.22, 0.02]} />
      <Pearl />
    </mesh>
  ))
}

function Clapper() {
  return (
    <group>
      <RoundedBox args={[1.5, 0.95, 0.2]} radius={0.08} position={[0, -0.2, 0]}>
        <Glossy />
      </RoundedBox>
      <group position={[-0.75, 0.4, 0]} rotation-z={0.22}>
        <group position={[0.75, 0, 0]}>
          <RoundedBox args={[1.5, 0.24, 0.2]} radius={0.06}>
            <Glossy color={C.berry} />
          </RoundedBox>
          <Stripes y={0} />
        </group>
      </group>
    </group>
  )
}

function useHeart() {
  return useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, -0.6)
    s.bezierCurveTo(-0.9, -0.05, -0.8, 0.65, -0.35, 0.65)
    s.bezierCurveTo(-0.12, 0.65, 0, 0.45, 0, 0.3)
    s.bezierCurveTo(0, 0.45, 0.12, 0.65, 0.35, 0.65)
    s.bezierCurveTo(0.8, 0.65, 0.9, -0.05, 0, -0.6)
    const g = new THREE.ExtrudeGeometry(s, extrude)
    g.center()
    return g
  }, [])
}

function Scene({ mobile, still }) {
  const rig = useRef()
  const heart = useHeart()
  const pointer = useRef({ x: 0, y: 0 })
  const { viewport } = useThree()

  useEffect(() => {
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame((_, dt) => {
    if (still) return
    const scroll = Math.min(window.scrollY / window.innerHeight, 1)
    const g = rig.current
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.current.x * 0.25 + scroll * 0.8, 4, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.current.y * 0.15, 4, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, scroll * 1.5, 4, dt)
  })

  // Keep every object on screen, whatever the screen width
  const scale = Math.min(1, viewport.width / 7)
  const hearts = [
    [-1.6, 1.7, 0.2, 0.35], [2.1, 1.5, -0.8, 0.28], [-2.4, -0.3, -1, 0.22], [1.2, -1.8, 0.6, 0.3],
  ].slice(0, mobile ? 2 : 4)
  const float = { speed: still ? 0 : 1.6, rotationIntensity: still ? 0 : 0.5, floatIntensity: still ? 0 : 0.9 }

  return (
    <group scale={scale}>
      <group ref={rig}>
        <Float {...float}>
          <group rotation={[0.05, -0.25, -0.06]}>
            <PlayButton glass={!mobile} />
          </group>
        </Float>
        <Float {...float} speed={still ? 0 : 1.2}>
          <group position={[-2.3, 1, -0.6]} rotation={[0.2, 0.5, 0]}><FilmReel /></group>
        </Float>
        <Float {...float} speed={still ? 0 : 2}>
          <group position={[2.2, -0.9, -0.2]} rotation={[0.1, -0.4, 0.15]}><Clapper /></group>
        </Float>
        {hearts.map(([x, y, z, s], i) => (
          <Float key={i} {...float} speed={still ? 0 : 2 + i * 0.3}>
            <mesh geometry={heart} position={[x, y, z]} scale={s}>
              <Glossy color={i % 2 ? C.bubble : C.hot} />
            </mesh>
          </Float>
        ))}
      </group>
      <Sparkles count={mobile ? 20 : 60} scale={[8, 5, 3]} size={4} speed={still ? 0 : 0.4} color={C.hot} />
    </group>
  )
}

export default function FallbackHero() {
  const wrap = useRef()
  const [visible, setVisible] = useState(true)
  const mobile = useMemo(() => window.matchMedia('(max-width: 768px)').matches, [])
  const still = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} aria-hidden="true" style={{ width: '100%', height: '100%' }}>
      <Canvas
        dpr={[1, mobile ? 1.5 : 2]}
        camera={{ position: [0, 0, 7], fov: 38 }}
        gl={{ alpha: true, antialias: true }}
        frameloop={!visible ? 'never' : still ? 'demand' : 'always'}
        style={{ touchAction: 'pan-y', pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 5]} intensity={1.6} color={C.pearl} />
        <pointLight position={[-4, -2, 3]} intensity={25} color={C.hot} />
        <Scene mobile={mobile} still={still} />
        {/* Built in code, so there is no lighting file to download */}
        <Environment resolution={256}>
          <Lightformer intensity={3} position={[0, 3, 4]} scale={[6, 2, 1]} color={C.pearl} />
          <Lightformer intensity={2} position={[-5, 0, 1]} scale={[2, 5, 1]} color={C.bubble} />
          <Lightformer intensity={2} position={[5, -1, 2]} scale={[2, 4, 1]} color={C.blush} />
        </Environment>
      </Canvas>
    </div>
  )
}
