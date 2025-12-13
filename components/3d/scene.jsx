"use client"
import { useGLTF, useAnimations } from "@react-three/drei"
import { useControls } from "leva"
import { useEffect, useRef, useMemo } from "react"
import * as THREE from "three"
import { defaultModelScrollPoints, mobileModelScrollPoints } from './animation'

useGLTF.preload("/models/boo-mobile-v2.glb")
useGLTF.preload("/models/BOO_0024.glb")

export default function Scene3D({ envIntensity = 0.65 }) {
  const modelPath = useMemo(() => {
    if (typeof window !== "undefined") {
      const isMobile = window.matchMedia("(max-width: 768px)").matches
      return isMobile ? "/models/boo-mobile-v2.glb" : "/models/BOO_0024.glb"
    }
    return "/models/BOO_0024.glb"
  }, [])
  const glb = useGLTF(modelPath)
  const modelRef = useRef()

  const { animations } = glb
  const { actions, names, mixer } = useAnimations(animations || [], modelRef)

  useEffect(() => {
    if (!glb?.scene) return
    glb.scene.traverse((obj) => {
      const mat = obj.material
      if (obj.isMesh && mat) {
        if (Array.isArray(mat)) {
          mat.forEach((m) => {
            if ("envMapIntensity" in m) m.envMapIntensity = envIntensity
          })
        } else {
          if ("envMapIntensity" in mat) mat.envMapIntensity = envIntensity
        }
      }
    })
  }, [glb, envIntensity])

  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches
  const initialModel = isMobile ? mobileModelScrollPoints[0] : defaultModelScrollPoints[0]
  const { x, y, z, rxDeg, ryDeg, rzDeg, s } = useControls("Modelo", {
    x: { value: initialModel.pos[0], min: -200, max: 200, step: 0.1 },
    y: { value: initialModel.pos[1], min: -200, max: 200, step: 0.1 },
    z: { value: initialModel.pos[2], min: -200, max: 200, step: 0.1 },
    rxDeg: { value: (initialModel.rot?.[0] ?? 0) * 180 / Math.PI, min: -180, max: 180, step: 1 },
    ryDeg: { value: (initialModel.rot?.[1] ?? 0) * 180 / Math.PI, min: -180, max: 180, step: 1 },
    rzDeg: { value: (initialModel.rot?.[2] ?? 0) * 180 / Math.PI, min: -180, max: 180, step: 1 },
    s: { value: 2.34, min: 0.01, max: 10, step: 0.01 },
  })
  const rx = THREE.MathUtils.degToRad(rxDeg)
  const ry = THREE.MathUtils.degToRad(ryDeg)
  const rz = THREE.MathUtils.degToRad(rzDeg)

  useEffect(() => {
    if (!modelRef.current) return
    modelRef.current.position.set(x, y, z)
    modelRef.current.rotation.set(rx, ry, rz)
    modelRef.current.scale.set(s, s, s)
  }, [x, y, z, rx, ry, rz, s])

  useEffect(() => {
    if (!names || names.length === 0) {
      return
    }
    const clipName = names[0]
    const action = actions[clipName]
    if (!action) return
    action.reset()
    action.setLoop(THREE.LoopRepeat, Infinity)
    action.play()
    return () => {
      action.stop()
      if (mixer) mixer.stopAllAction()
    }
  }, [actions, names, mixer])

  return (
    <>
      <group name="MainModel" ref={modelRef}>
        <primitive object={glb.scene} />
      </group>
    </>
  )
}
