'use client'
import Scene3D from './scene'

import { Canvas, useThree } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { Suspense, useEffect, useState } from 'react'
import { Leva } from 'leva'
import { useControls } from 'leva'
import * as THREE from 'three'
import { buildContinuousCameraTimelineAlignedToSections, defaultCameraScrollPoints, buildContinuousObjectTimelineAlignedToSections, defaultModelScrollPoints, mobileCameraScrollPoints, mobileModelScrollPoints } from './animation'


function EnvRotationController({ yaw = 0, pitch = 0, roll = 0 }) {
    const { scene } = useThree()
    useEffect(() => {
        if ('environmentRotation' in scene && scene.environmentRotation) {
            scene.environmentRotation.set(pitch, yaw, roll)
        }
    }, [scene, yaw, pitch, roll])
    return null
}

function CameraLevaController() {
    const { camera } = useThree()
    const controls = useThree((state) => state.controls)
    const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
    const initialCam = isMobile ? mobileCameraScrollPoints[0] : defaultCameraScrollPoints[0]
    const { x, y, z, yawDeg, pitchDeg, rollDeg } = useControls('Camera', {
        x: { value: initialCam.pos[0], min: -50, max: 50, step: 0.1 },
        y: { value: initialCam.pos[1], min: -50, max: 50, step: 0.1 },
        z: { value: initialCam.pos[2], min: -50, max: 50, step: 0.1 },
        yawDeg: { value: (initialCam.rot?.[1] ?? 0) * 180 / Math.PI, min: -180, max: 180, step: 1 },
        pitchDeg: { value: (initialCam.rot?.[0] ?? 0) * 180 / Math.PI, min: -89, max: 89, step: 1 },
        rollDeg: { value: (initialCam.rot?.[2] ?? 0) * 180 / Math.PI, min: -180, max: 180, step: 1 },
    })
    const yaw = THREE.MathUtils.degToRad(yawDeg)
    const pitch = THREE.MathUtils.degToRad(pitchDeg)
    const roll = THREE.MathUtils.degToRad(rollDeg)
    useEffect(() => {
        camera.position.set(x, y, z)
        camera.rotation.set(pitch, yaw, roll)
        if (controls) controls.update()
    }, [x, y, z, yaw, pitch, roll, camera, controls])
    return null
}

export default function Canvas3D() {
    const [panelVisible, setPanelVisible] = useState(false)
    const { envIntensity, hdrYawDeg } = useControls('HDR', {
        envIntensity: { value: 0.65, min: 0, max: 3, step: 0.05 },
        hdrYawDeg: { value: 0, min: 0, max: 360, step: 1 },
    })
    const hdrYaw = THREE.MathUtils.degToRad(hdrYawDeg)
    const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
    const initialCam = (isMobile ? mobileCameraScrollPoints : defaultCameraScrollPoints)[0]
    useEffect(() => {
        const onKey = (e) => { if ((e.key || '').toLowerCase() === 'a') setPanelVisible((v) => !v) }
        window.addEventListener('keydown', onKey)
        return () => { window.removeEventListener('keydown', onKey) }
    }, [])
    return (
        <>
            <Leva hidden={!panelVisible} collapsed />
            <Canvas
          camera={{ position: [initialCam.pos[0], initialCam.pos[1], initialCam.pos[2]] }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            zIndex: 1,
            background: '#020617',
          }}
        >
            <Suspense fallback={null}>
                <color attach="background" args={["#020617"]} />
                <Environment files="/hdri/studio_small_02_2k.hdr" environmentIntensity={envIntensity} />
                <Scene3D envIntensity={envIntensity} />
                <CameraLevaController />

                <EnvRotationController yaw={hdrYaw} />
                <SectionScrollCameraController />
                <SectionScrollModelController />
                
            </Suspense>
        </Canvas>
        </>
    )
}

function SectionScrollCameraController() {
    const { camera } = useThree()
    const controls = useThree((s) => s.controls)
    useEffect(() => {
        const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
        const points = isMobile ? mobileCameraScrollPoints : defaultCameraScrollPoints
        const p0 = points[0]
        camera.position.set(p0.pos[0], p0.pos[1], p0.pos[2])
        camera.rotation.set(p0.rot?.[0] ?? 0, p0.rot?.[1] ?? 0, p0.rot?.[2] ?? 0)
        if (controls) controls.update()
        const cleanup = buildContinuousCameraTimelineAlignedToSections(
            camera,
            controls,
            points,
            '.cam-section',
            { start: 'top+=150 top', end: 'bottom-=150 bottom', scrub: 0.2, markers: false, segmentMarkers: false }
        )
        return () => { if (cleanup) cleanup() }
    }, [camera, controls])
    return null
}

function SectionScrollModelController() {
    const scene = useThree((s) => s.scene)
    const controls = useThree((s) => s.controls)
    useEffect(() => {
        const obj = scene.getObjectByName('MainModel')
        if (!obj) return
        const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
        const points = isMobile ? mobileModelScrollPoints : defaultModelScrollPoints
        const p0 = points[0]
        obj.position.set(p0.pos[0], p0.pos[1], p0.pos[2])
        obj.rotation.set(p0.rot?.[0] ?? 0, p0.rot?.[1] ?? 0, p0.rot?.[2] ?? 0)
        if (controls) controls.update()
        const cleanup = buildContinuousObjectTimelineAlignedToSections(
            obj,
            controls,
            points,
            '.cam-section',
            { start: 'top+=150 top', end: 'bottom-=150 bottom', scrub: 0.2, markers: false, segmentMarkers: false }
        )
        return () => { if (cleanup) cleanup() }
    }, [scene, controls])
    return null
}
