import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { brushed, dieShot, glow, lidMarking, memoryLabel, substrate, tensorDie } from './textures'

/** Distance each layer travels when the processor is fully exploded. */
export const SPREAD = 4.2
/** Assembled z of the five layers, front to back. Order matches `skills` in data/content.ts. */
export const STAGE_Z = [0.42, 0.2, -0.1, -0.24, -0.42]

const PACKAGE = 2.4 // half width of the substrate
const LID = 1.98
const DIE = 1.66 // the inner layers fit under the lid

const standard = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o)
const silver = standard({ color: '#d4d5d8', metalness: 1, roughness: 0.3 })
const gold = standard({ color: '#e8b46c', metalness: 1, roughness: 0.28 })
const epoxy = standard({ color: '#17181a', metalness: 0.1, roughness: 0.55 })
const silicon = standard({ color: '#3a3d45', metalness: 0.9, roughness: 0.22 })
const ceramic = standard({ color: '#9c7a5a', metalness: 0, roughness: 0.6 })

function roundedSquare(half: number, r: number, into: THREE.Shape | THREE.Path) {
  into.moveTo(-half + r, -half)
  into.lineTo(half - r, -half)
  into.absarc(half - r, -half + r, r, -Math.PI / 2, 0, false)
  into.lineTo(half, half - r)
  into.absarc(half - r, half - r, r, 0, Math.PI / 2, false)
  into.lineTo(-half + r, half)
  into.absarc(-half + r, half - r, r, Math.PI / 2, Math.PI, false)
  into.lineTo(-half, -half + r)
  into.absarc(-half + r, -half + r, r, Math.PI, Math.PI * 1.5, false)
  return into
}

/** Rounded plate centred on z = 0; `hole` turns it into a frame. */
function plate(half: number, depth: number, r: number, mat: THREE.Material, bevel = 0.02, hole = 0) {
  const shape = roundedSquare(half - bevel, r, new THREE.Shape()) as THREE.Shape
  if (hole) shape.holes.push(roundedSquare(hole, r * 0.6, new THREE.Path()) as THREE.Path)
  const d = depth - bevel * 2
  const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 12 })
  g.translate(0, 0, -d / 2)
  return new THREE.Mesh(g, mat)
}

/** Textured rounded face at height z, uv running 0..1; `back` turns it away from the viewer. */
function face(half: number, r: number, z: number, mat: THREE.Material, back = false) {
  const g = new THREE.ShapeGeometry(roundedSquare(half, r, new THREE.Shape()) as THREE.Shape, 12)
  const p = g.attributes.position
  const uv = g.attributes.uv
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / half / 2 + 0.5, p.getY(i) / half / 2 + 0.5)
  const mesh = new THREE.Mesh(g, mat)
  mesh.position.z = z
  if (back) mesh.rotation.y = Math.PI
  return mesh
}

type Point = [x: number, y: number, z: number, turned?: boolean]
function many(geo: THREE.BufferGeometry, mat: THREE.Material, points: Point[]) {
  const mesh = new THREE.InstancedMesh(geo, mat, points.length)
  const m = new THREE.Matrix4()
  points.forEach(([x, y, z, turned], i) => mesh.setMatrixAt(i, m.makeRotationZ(turned ? Math.PI / 2 : 0).setPosition(x, y, z)))
  return mesh
}

/** n x n points spread over [-half, half]. */
const lattice = (n: number, half: number, z = 0): Point[] =>
  Array.from({ length: n * n }, (_, i) => [((i % n) / (n - 1) - 0.5) * 2 * half, (Math.floor(i / n) / (n - 1) - 0.5) * 2 * half, z])

/** The same row of points on all four sides. */
const rim = (count: number, half: number, at: number, z: number): Point[] =>
  Array.from({ length: count }, (_, i) => (i / (count - 1) - 0.5) * 2 * half).flatMap((v): Point[] => [
    [v, at, z], [v, -at, z], [at, v, z, true], [-at, v, z, true],
  ])

const slab = (w: number, h: number, d: number, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, r)

/** Surface-mount capacitors: ceramic body with a silver terminal at each end. */
function capacitors(points: Point[], w = 0.17, h = 0.09) {
  const end = w / 2 - 0.02
  const terminals = points.flatMap(([x, y, z, t]): Point[] => (t ? [[x, y + end, z, t], [x, y - end, z, t]] : [[x + end, y, z], [x - end, y, z]]))
  return [many(slab(w - 0.05, h, 0.08), ceramic, points), many(slab(0.045, h + 0.012, 0.09, 0.012), silver, terminals)]
}

/** Thin silicon carrier with micro-bumps, shared by the three inner layers. */
function carrier() {
  return [
    plate(DIE, 0.05, 0.05, silicon, 0.008),
    many(new THREE.SphereGeometry(0.021, 8, 6), gold, rim(44, DIE - 0.09, DIE - 0.06, 0.03)),
    many(new THREE.SphereGeometry(0.045, 8, 6), silver, lattice(17, DIE - 0.12, -0.035)),
  ]
}

export function buildChip() {
  const root = new THREE.Group()
  const stages = STAGE_Z.map(() => {
    const g = new THREE.Group()
    root.add(g)
    return g
  })
  const [lid, logic, memory, core, base] = stages

  // 1 · Heat spreader: stepped nickel lid, brushed and laser-etched
  const grain = brushed()
  const nickel = new THREE.MeshPhysicalMaterial({
    color: '#d9dadd', metalness: 1, roughness: 0.62, roughnessMap: grain, bumpMap: grain, bumpScale: 0.08, anisotropy: 0.5,
  })
  const etched = nickel.clone()
  etched.map = lidMarking()
  lid.add(
    plate(LID, 0.14, 0.16, nickel, 0.03),
    plate(LID - 0.24, 0.2, 0.2, nickel, 0.045).translateZ(0.13),
    face(LID - 0.29, 0.16, 0.2315, etched),
    plate(LID - 0.02, 0.6, 0.14, nickel, 0.02, LID - 0.2).translateZ(-0.33),
  )

  // 2 · Logic die: a real floorplan under thin-film glass
  const glass = { metalness: 0.55, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 }
  logic.add(
    ...carrier(),
    plate(DIE - 0.18, 0.08, 0.02, silicon, 0.008).translateZ(0.06),
    face(DIE - 0.19, 0.015, 0.1015, new THREE.MeshPhysicalMaterial({ ...glass, map: dieShot(), iridescence: 0.3, iridescenceIOR: 1.4 })),
  )

  // 3 · Memory: nine stacks of eight thinned dies
  const stacks = lattice(3, 1.04)
  const top = standard({ map: memoryLabel(), roughness: 0.5, metalness: 0.2 })
  const seam = new THREE.MeshBasicMaterial({ color: '#ff7a1a' })
  memory.add(...carrier())
  for (let i = 0; i < 8; i++) {
    const z = 0.05 + i * 0.043
    memory.add(many(slab(0.88, 0.88, 0.034, 0.008), i % 2 ? silicon : epoxy, stacks.map(([x, y]) => [x, y, z])))
  }
  memory.add(
    many(new THREE.BoxGeometry(0.86, 0.86, 0.012), seam, stacks.map(([x, y]) => [x, y, 0.2])),
    many(new THREE.PlaneGeometry(0.84, 0.84), top, stacks.map(([x, y]) => [x, y, 0.3695])),
    ...capacitors([-0.52, 0.52].flatMap((g) => [-1.2, -0.85, -0.2, 0.2, 0.85, 1.2].flatMap((v): Point[] => [[v, g, 0.06], [g, v, 0.06, true]])), 0.1, 0.06),
  )

  // 4 · AI die: 64 compute tiles that light up as work moves across them
  const tensor = new THREE.MeshPhysicalMaterial({ ...glass, map: tensorDie(false), emissiveMap: tensorDie(true), emissive: '#ffffff' })
  const cells = lattice(8, 1.44 * (7 / 8))
  const tiles = many(
    new THREE.PlaneGeometry(0.29, 0.29),
    new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
    cells.map(([x, y]) => [x, y, 0.108]),
  )
  core.add(...carrier(), plate(DIE - 0.18, 0.08, 0.02, silicon, 0.008).translateZ(0.06), face(1.44, 0.01, 0.1025, tensor), tiles)

  // 5 · Substrate: routed board, capacitors in front, gold pins behind
  const mask = standard({ map: substrate(false), emissiveMap: substrate(true), emissive: '#ffffff', roughness: 0.42, metalness: 0.25 })
  const pins = lattice(31, PACKAGE - 0.16, -0.24).filter(([x, y]) => Math.max(Math.abs(x), Math.abs(y)) > 0.95)
  const heat = new THREE.MeshBasicMaterial({ color: '#ff7a1a' })
  base.add(
    plate(PACKAGE, 0.16, 0.06, epoxy, 0.012),
    face(PACKAGE - 0.015, 0.05, 0.0815, mask),
    face(PACKAGE - 0.015, 0.05, -0.0815, mask, true),
    ...capacitors(rim(15, 1.62, PACKAGE - 0.2, 0.12)),
    many(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 12).rotateX(Math.PI / 2), gold, rim(41, PACKAGE - 0.3, PACKAGE - 0.065, 0.086)),
    many(new THREE.CylinderGeometry(0.023, 0.019, 0.3, 7).rotateX(Math.PI / 2), gold, pins),
    many(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 8).rotateX(Math.PI / 2), gold, pins.map(([x, y]) => [x, y, -0.088])),
    plate(0.62, 0.06, 0.03, silicon, 0.01).translateZ(-0.11),
    face(0.5, 0.02, -0.142, heat, true),
    ...capacitors(rim(6, 0.62, 0.78, -0.12)),
  )

  // Vertical interconnect, visible only while the layers are apart
  const lines: number[] = []
  lattice(7, DIE - 0.1).forEach(([x, y]) => lines.push(x, y, -0.5, x, y, 0.5))
  const lineGeo = new THREE.BufferGeometry()
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3))
  const vias = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: '#ff9a52', transparent: true, depthWrite: false }))
  root.add(vias)

  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || o.material instanceof THREE.MeshBasicMaterial) return
    o.receiveShadow = true
    o.castShadow = !(o.geometry instanceof THREE.SphereGeometry) // micro-bumps are too small to matter
  })

  const halo = (parent: THREE.Object3D, size: number, z: number) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }))
    s.scale.setScalar(size)
    s.position.z = z
    parent.add(s)
    return s.material
  }
  const glowMap = glow()
  const coreHalo = halo(core, 4.6, 0.3)
  const portHalo = halo(base, 3.6, -0.5)
  const portLight = new THREE.PointLight('#ff7a1a', 0, 6)
  portLight.position.z = -0.7
  base.add(portLight)

  const color = new THREE.Color()

  return {
    root,
    set(explode: number, power: number, time: number) {
      stages.forEach((s, i) => (s.position.z = STAGE_Z[i] + (2 - i) * SPREAD * explode))
      vias.scale.z = SPREAD * 4 * explode + 0.01
      vias.material.opacity = 0.3 * explode

      cells.forEach(([x, y], i) => {
        const wave = Math.max(0, Math.sin(Math.hypot(x, y) * 3 - time * 2)) ** 4 + 0.6 * Math.max(0, Math.sin(i * 12.9 + time * 1.3)) ** 14
        tiles.setColorAt(i, color.setRGB(1, 0.3, 0.05).multiplyScalar(wave * (0.2 + 0.8 * power)))
      })
      tiles.instanceColor!.needsUpdate = true

      tensor.emissiveIntensity = 0.5 + power * (1.1 + 0.25 * Math.sin(time * 2.4))
      mask.emissiveIntensity = 0.5 + 0.35 * Math.sin(time * 1.8)
      seam.color.setRGB(0.9, 0.2, 0.02).multiplyScalar(0.55 + 0.25 * Math.sin(time * 1.5))
      heat.color.setRGB(1.3, 0.34, 0.05).multiplyScalar(0.08 + power)
      coreHalo.opacity = power * explode * 0.28
      portHalo.opacity = power * 0.3
      portLight.intensity = power * 9
    },
  }
}
