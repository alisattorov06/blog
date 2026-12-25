import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { buildChip, SPREAD, STAGE_Z } from './chip'

/** One framing of the processor. x/y are fractions of the visible width/height; focus is the layer z kept at centre. */
type Shot = { x: number; y: number; dist: number; yaw: number; pitch: number; roll: number; focus: number; explode: number; heat: number }

const layer = (i: number, yaw: number, dist = 9): Shot => ({
  x: 0.21, y: 0, dist, yaw, pitch: 0.34, roll: 0, focus: STAGE_Z[i] + (2 - i) * SPREAD, explode: 1, heat: i === 3 ? 1 : 0.4,
})

const shots: Record<string, Shot> = {
  hero: { x: 0, y: 0.055, dist: 14.6, yaw: 0, pitch: 0, roll: Math.PI / 4, focus: 0.4, explode: 0, heat: 0.2 },
  about: { x: 0.25, y: 0, dist: 12.5, yaw: -0.62, pitch: 0.62, roll: 0.12, focus: 0, explode: 0, heat: 0.5 },
  'skill-0': layer(0, -0.6, 10),
  'skill-1': layer(1, -0.8),
  'skill-2': layer(2, -0.8),
  'skill-3': layer(3, -0.8),
  'skill-4': layer(4, -0.8, 11.5),
  project: { x: 0, y: 0.95, dist: 20, yaw: -1.57, pitch: 0, roll: 0, focus: 0, explode: 0, heat: 0.3 },
  contact: { x: 0.25, y: 0.02, dist: 12, yaw: Math.PI + 0.55, pitch: 0.42, roll: -0.1, focus: -0.3, explode: 0, heat: 1 },
}
const keys = Object.keys(shots.hero) as (keyof Shot)[]

/** Softboxes matching the portrait's lighting: warm key on the left, cold rim on the right. */
function studio(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene()
  s.background = new THREE.Color('#1c1d20')
  const box = (color: string, power: number, pos: [number, number, number], size: [number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    )
    m.position.set(...pos)
    m.lookAt(0, 0, 0)
    s.add(m)
  }
  box('#ff9a4a', 5, [-8, 2, 3], [3, 9])
  box('#86adff', 5, [8, 1, 1], [2.4, 9])
  box('#ffffff', 7, [0, 8, 4], [12, 4])
  box('#fff6ec', 1.6, [-5, 2, 8], [6, 7])
  box('#a9adb8', 2.6, [0, -7, 5], [14, 7])
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(s, 0.02).texture
  pmrem.dispose()
  return env
}

/** Data pulses travelling through the processor on fixed lanes; they heat up once past the core. */
function dataStream() {
  const n = 340
  const pos = new Float32Array(n * 6)
  const seed = new Float32Array(n * 2)
  const end = new Float32Array(n * 2)
  const lane = () => Math.round((Math.random() - 0.5) * 22) * 0.29
  for (let i = 0; i < n; i++) {
    const [x, y] = [lane(), lane()]
    for (const k of [0, 1]) {
      pos.set([x, y, 0], (i * 2 + k) * 3)
      end[i * 2 + k] = k
    }
    seed[i * 2] = seed[i * 2 + 1] = Math.random()
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('seed', new THREE.BufferAttribute(seed, 1))
  g.setAttribute('end', new THREE.BufferAttribute(end, 1))
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, heat: { value: 0 } },
    vertexShader: `
      attribute float seed; attribute float end; uniform float time; varying float vA; varying float vHot;
      void main(){
        float t = fract(seed * 7.13 + time * (.05 + seed * .07));
        float z = mix(15., -15., t) + end * (.35 + seed * .8);
        vHot = smoothstep(0., -5., z);
        vA = smoothstep(0., .12, t) * smoothstep(1., .8, t) * (1. - end * .9);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, z, 1.);
      }`,
    fragmentShader: `
      uniform float heat; varying float vA; varying float vHot;
      void main(){ gl_FragColor = vec4(mix(vec3(.62,.72,.9), vec3(1.,.48,.14), vHot), vA * (.32 + heat * vHot * .5)); }`,
  })
  const lines = new THREE.LineSegments(g, material)
  lines.frustumCulled = false
  return { lines, material }
}

export default function Scene({ still }: { still: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current!
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return // no WebGL: the page reads fine on its flat ground
    }
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    host.append(renderer.domElement)

    const scene = new THREE.Scene()
    scene.environment = studio(renderer)
    renderer.shadowMap.enabled = true
    const key = new THREE.DirectionalLight('#fff4e8', 1.8)
    key.position.set(-6, 7, 9)
    key.castShadow = true
    key.shadow.mapSize.setScalar(1024)
    key.shadow.bias = -0.0004
    key.shadow.normalBias = 0.012
    Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 30 })
    scene.add(key, key.target)
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80)
    const chip = buildChip()
    const stream = dataStream()
    const focus = new THREE.Group()
    focus.add(chip.root, stream.lines)
    const rig = new THREE.Group()
    rig.add(focus)
    scene.add(rig)

    let ratio = Math.min(devicePixelRatio, 1.5)
    let stops: { at: number; shot: Shot }[] = []
    let framed: HTMLElement[] = []
    const measure = () => {
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(ratio)
      renderer.setSize(innerWidth, innerHeight)
      framed = [...document.querySelectorAll<HTMLElement>('[data-shot]')]
      stops = framed
        .map((el) => {
          const r = el.getBoundingClientRect()
          return { at: r.top + scrollY + (r.height - innerHeight) / 2, shot: shots[el.dataset.shot!] }
        })
        .sort((a, b) => a.at - b.at)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    addEventListener('resize', measure)

    const target = (): Shot => {
      const i = stops.findIndex((s) => s.at > scrollY)
      if (i === 0) return stops[0].shot
      if (i < 0) return stops[stops.length - 1].shot
      const [a, b] = [stops[i - 1], stops[i]]
      const t = THREE.MathUtils.smoothstep((scrollY - a.at) / (b.at - a.at), 0.12, 0.88)
      return Object.fromEntries(keys.map((k) => [k, THREE.MathUtils.lerp(a.shot[k], b.shot[k], t)])) as Shot
    }

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 }
    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX / innerWidth - 0.5
      pointer.y = e.clientY / innerHeight - 0.5
    }
    if (!still) addEventListener('pointermove', onPointer, { passive: true })

    const cur = { ...target() }
    let time = 0
    let last = performance.now()
    let slow = 0
    let lastScroll = scrollY
    let boost = 0

    renderer.setAnimationLoop((now) => {
      const raw = now - last
      last = now
      const dt = Math.min(raw, 60) / 1000
      // Opaque sections hide the canvas: skip the work.
      if (!framed.some((el) => {
        const r = el.getBoundingClientRect()
        return r.top < innerHeight && r.bottom > 0
      })) return

      // Weak GPU: drop resolution step by step instead of dropping frames.
      slow = raw > 26 && raw < 400 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 40 && ratio > 0.6) {
        ratio = Math.max(0.6, ratio * 0.8)
        slow = 0
        measure()
      }

      const goal = target()
      const ease = still ? 1 : 1 - Math.exp(-dt * 5.5)
      for (const k of keys) cur[k] += (goal[k] - cur[k]) * ease
      pointer.sx += (pointer.x - pointer.sx) * ease * 0.6
      pointer.sy += (pointer.y - pointer.sy) * ease * 0.6

      if (!still) {
        // Scrolling speeds the processor up.
        boost += (Math.min(Math.abs(scrollY - lastScroll) / 40, 3) - boost) * 0.06
        lastScroll = scrollY
        time += dt * (1 + boost * 1.6)
        stream.material.uniforms.time.value = time
      }
      const narrow = camera.aspect < 0.9
      const dist = cur.dist * (narrow ? 1.35 : camera.aspect < 1.35 ? 1.15 : 1)
      const viewH = 2 * dist * Math.tan((camera.fov * Math.PI) / 360)
      camera.position.z = dist
      rig.position.set(narrow ? 0 : cur.x * viewH * camera.aspect, (narrow && cur.x ? 0.22 : cur.y) * viewH, 0)
      rig.rotation.set(
        cur.pitch + pointer.sy * 0.22 + Math.sin(time * 0.5) * 0.05,
        cur.yaw + pointer.sx * 0.35 + Math.sin(time * 0.37) * 0.09,
        cur.roll,
      )
      focus.position.z = -cur.focus
      key.target.position.copy(rig.position)
      key.position.set(rig.position.x - 6, rig.position.y + 7, 9)
      // Reflections drift slowly across the metal.
      scene.environmentRotation.set(0, Math.sin(time * 0.25) * 0.35, Math.sin(time * 0.18) * 0.25)
      stream.material.uniforms.heat.value = cur.heat
      chip.set(cur.explode, cur.heat, time)
      renderer.render(scene, camera)
    })
    host.classList.add('is-ready')

    return () => {
      renderer.setAnimationLoop(null)
      ro.disconnect()
      removeEventListener('resize', measure)
      removeEventListener('pointermove', onPointer)
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) o.geometry.dispose()
      })
      scene.environment?.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [still])

  return <div ref={ref} className="scene" aria-hidden />
}
