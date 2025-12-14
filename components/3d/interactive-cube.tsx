"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Box, PerspectiveCamera } from "@react-three/drei"
import * as THREE from "three"

function RotatingCube() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [active, setActive] = useState(false)

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5
      meshRef.current.rotation.y += delta * 0.3
      meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, active ? 1.3 : 1, 0.1)
      meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, active ? 1.3 : 1, 0.1)
      meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, active ? 1.3 : 1, 0.1)
    }
  })

  return (
    <Box
      ref={meshRef}
      args={[1.5, 1.5, 1.5]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setActive(!active)}
    >
      <meshStandardMaterial
        color={hovered ? "#6B9FFF" : "#4F9BFF"}
        metalness={0.7}
        roughness={0.2}
        wireframe={active}
      />
    </Box>
  )
}

export function InteractiveCube() {
  return (
    <div className="w-full h-full cursor-pointer">
      <Canvas gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#88ccff" />
        <RotatingCube />
      </Canvas>
    </div>
  )
}
