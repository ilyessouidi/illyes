"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Sphere, Text, MeshTransmissionMaterial } from "@react-three/drei"
import type * as THREE from "three"

interface SkillOrbProps {
  skill: string
  position: [number, number, number]
}

function Orb({ skill, position }: SkillOrbProps) {
  const orbRef = useRef<THREE.Mesh>(null)
  const textRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (orbRef.current) {
      orbRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() + position[0]) * 0.2
    }
    if (textRef.current) {
      textRef.current.lookAt(state.camera.position)
    }
  })

  return (
    <group position={position}>
      <Sphere ref={orbRef} args={[0.5, 32, 32]}>
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.5}
          chromaticAberration={0.025}
          anisotropy={0.3}
          distortion={0.1}
          distortionScale={0.2}
          temporalDistortion={0.1}
          color="#4F9BFF"
        />
      </Sphere>
      <Text
        ref={textRef}
        position={[0, 0, 0]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
      >
        {skill}
      </Text>
    </group>
  )
}

export function SkillOrbs() {
  const skills = [
    { name: "React", position: [-2, 0, 0] as [number, number, number] },
    { name: "Next.js", position: [0, 1, 0] as [number, number, number] },
    { name: "TypeScript", position: [2, 0, 0] as [number, number, number] },
    { name: "Three.js", position: [0, -1, 0] as [number, number, number] },
  ]

  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        {skills.map((skill) => (
          <Orb key={skill.name} skill={skill.name} position={skill.position} />
        ))}
      </Canvas>
    </div>
  )
}
