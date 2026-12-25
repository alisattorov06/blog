import * as THREE from 'three'

type Draw = (x: CanvasRenderingContext2D, size: number) => void

function canvasTexture(size: number, draw: Draw, srgb = true) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  draw(c.getContext('2d')!, size)
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/** Repeatable noise so the silicon looks the same on every visit. */
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

/** Fine horizontal machining marks; used as roughness and bump. */
export const brushed = () =>
  canvasTexture(1024, (x, s) => {
    const r = random(7)
    x.fillStyle = '#8a8a8a'
    x.fillRect(0, 0, s, s)
    for (let i = 0; i < 9000; i++) {
      const v = 90 + r() * 110
      x.fillStyle = `rgba(${v},${v},${v},.22)`
      x.fillRect(r() * s - 200, r() * s, 120 + r() * 700, 1)
    }
  }, false)

/** Nickel lid with laser-etched markings. */
export const lidMarking = () =>
  canvasTexture(2048, (x, s) => {
    x.fillStyle = '#d2d3d6'
    x.fillRect(0, 0, s, s)
    x.fillStyle = '#5b5c61'
    x.textAlign = 'center'
    x.font = '700 168px "Big Shoulders", sans-serif'
    x.fillText('ALIXON SATTOROV', s / 2, 420)
    x.font = '600 84px Onest, sans-serif'
    x.fillText('FULL-STACK + AI PROCESSOR', s / 2, 560)
    x.fillText('FERGANA, UZBEKISTAN', s / 2, 1560)
    x.font = '500 68px Onest, sans-serif'
    x.fillText('AS-2006  /  5 LAYERS  /  2026', s / 2, 1670)
    // Data matrix
    const r = random(23)
    for (let i = 0; i < 16; i++)
      for (let j = 0; j < 16; j++) if (i === 0 || j === 15 || r() > 0.5) x.fillRect(150 + i * 13, 1690 + j * 13, 13, 13)
    // Pin 1 marker
    x.beginPath()
    x.moveTo(1790, 1900)
    x.lineTo(1900, 1900)
    x.lineTo(1900, 1790)
    x.fill()
  })

/** Floorplan of a die: nested blocks filled with cell rows, buses between them. */
export const dieShot = () =>
  canvasTexture(2048, (x, s) => {
    const r = random(41)
    const tones = ['#6f93ad', '#b59468', '#5c8394', '#c7aa7c', '#7d9fa6', '#9c8460', '#547590', '#a8b4ba']
    x.fillStyle = '#0b1016'
    x.fillRect(0, 0, s, s)

    const block = (a: number, b: number, w: number, h: number, tone: string) => {
      x.fillStyle = tone
      x.fillRect(a, b, w, h)
      const pitch = 5 + Math.floor(r() * 4) * 3
      const vertical = r() > 0.5
      x.fillStyle = 'rgba(8,14,22,.42)'
      for (let k = 0; k < (vertical ? w : h); k += pitch) vertical ? x.fillRect(a + k, b, 2, h) : x.fillRect(a, b + k, w, 2)
      x.fillStyle = 'rgba(255,232,196,.16)'
      for (let k = 0; k < (w * h) / 900; k++) x.fillRect(a + r() * w, b + r() * h, 3 + r() * 16, 2)
      x.strokeStyle = 'rgba(255,214,160,.35)'
      x.lineWidth = 2
      x.strokeRect(a, b, w, h)
    }
    const split = (a: number, b: number, w: number, h: number, depth: number) => {
      if (depth === 0 || (w < 170 && h < 170)) return block(a + 4, b + 4, w - 8, h - 8, tones[Math.floor(r() * tones.length)])
      const t = 0.32 + r() * 0.36
      if (w > h) {
        split(a, b, w * t, h, depth - 1)
        split(a + w * t, b, w * (1 - t), h, depth - 1)
      } else {
        split(a, b, w, h * t, depth - 1)
        split(a, b + h * t, w, h * (1 - t), depth - 1)
      }
    }
    // Eight identical cores in two columns, shared cache down the middle, I/O around the edge.
    for (let i = 0; i < 4; i++) {
      split(110, 130 + i * 450, 640, 420, 5)
      x.save()
      x.translate(s, 0)
      x.scale(-1, 1)
      x.drawImage(x.canvas, 110, 130 + i * 450, 640, 420, 110, 130 + i * 450, 640, 420)
      x.restore()
    }
    for (let i = 0; i < 16; i++) for (const c of [0, 1]) block(790 + c * 240, 134 + i * 112, 228, 100, c === (i >> 2) % 2 ? '#c9b083' : '#a3906f')
    for (let i = 0; i < 44; i++) {
      x.fillStyle = i % 5 ? '#a9753f' : '#d9a566'
      const p = 60 + i * 44
      for (const e of [36, s - 66]) {
        x.fillRect(p, e, 30, 30)
        x.fillRect(e, p, 30, 30)
      }
    }
  })

/** Accelerator die: 8 x 8 compute tiles. `glow` draws only the lit wiring between them. */
export const tensorDie = (glow: boolean) =>
  canvasTexture(1024, (x, s) => {
    x.fillStyle = glow ? '#000' : '#141519'
    x.fillRect(0, 0, s, s)
    const p = s / 8
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const [a, b] = [i * p, j * p]
        if (glow) {
          x.fillStyle = '#ff7a22'
          x.fillRect(a - 2, b, 4, p)
          x.fillRect(a, b - 2, p, 4)
          x.fillStyle = '#ffb876'
          for (const k of [0.3, 0.5, 0.7]) {
            x.fillRect(a + p * k - 1, b, 2, 12)
            x.fillRect(a, b + p * k - 1, 12, 2)
          }
          x.fillRect(a - 6, b - 6, 12, 12)
        } else {
          x.fillStyle = '#34363d'
          x.fillRect(a + 11, b + 11, p - 22, p - 22)
          for (let u = 0; u < 8; u++)
            for (let v = 0; v < 8; v++) {
              x.fillStyle = (u + v) % 3 ? '#4a4d57' : '#77563a'
              x.fillRect(a + 17 + u * 11.8, b + 17 + v * 11.8, 9, 9)
            }
        }
      }
  })

/** Package substrate: copper routing under black solder mask. */
export const substrate = (glow: boolean) =>
  canvasTexture(2048, (x, s) => {
    x.fillStyle = glow ? '#000' : '#15181a'
    x.fillRect(0, 0, s, s)
    for (let side = 0; side < 4; side++) {
      x.save()
      x.translate(s / 2, s / 2)
      x.rotate((side * Math.PI) / 2)
      for (let i = -30; i <= 30; i++) {
        const lit = (i * 7 + side * 5 + 300) % 9 === 0
        if (glow && !lit) continue
        const from = i * 13
        const to = i * 31
        const turn = 440 + (30 - Math.abs(i)) * 7
        const bend = turn + Math.abs(to - from)
        x.strokeStyle = x.fillStyle = glow ? '#ff8a3a' : '#2f3230'
        x.lineWidth = glow ? 4 : 5
        x.beginPath()
        x.moveTo(380, from)
        x.lineTo(turn, from)
        x.lineTo(bend, to)
        x.lineTo(985, to)
        x.stroke()
        x.fillStyle = glow ? '#ff8a3a' : '#c08a4c'
        x.beginPath()
        x.arc(985, to, 8, 0, 7)
        x.fill()
      }
      x.restore()
    }
    if (glow) return
    x.fillStyle = '#c9c6bd'
    x.font = '600 34px Onest, sans-serif'
    x.fillText('AS-2006 REV 3', 60, s - 50)
  })

export const memoryLabel = () =>
  canvasTexture(256, (x, s) => {
    x.fillStyle = '#1d1e21'
    x.fillRect(0, 0, s, s)
    x.fillStyle = '#8d8f95'
    x.font = '600 40px Onest, sans-serif'
    x.fillText('AS', 28, 66)
    x.font = '500 24px Onest, sans-serif'
    x.fillText('16GB  8-HI', 28, 104)
    x.fillText('2650', 28, 226)
    x.beginPath()
    x.arc(222, 34, 9, 0, 7)
    x.fill()
  })

export const glow = () =>
  canvasTexture(128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(255,200,140,1)')
    g.addColorStop(0.25, 'rgba(255,120,35,.5)')
    g.addColorStop(1, 'rgba(255,80,0,0)')
    x.fillStyle = g
    x.fillRect(0, 0, 128, 128)
  })
