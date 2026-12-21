import { Color, Matrix4, Mesh, OrthographicCamera, Scene, Vector3, WebGLRenderer } from 'three'

/** In browsers without WebGL2 we can still draw these small, flat triangles
 * with the same model/view/projection matrices and a software depth buffer. */
function software(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const mvp = new Matrix4()
  const color = new Color()
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3()
  let picture: ImageData, pixels: Uint32Array, depth: Float32Array

  function raster(paint: number, faded: boolean) {
    const bx = b.x - a.x,
      by = b.y - a.y,
      cx = c.x - a.x,
      cy = c.y - a.y
    const det = bx * cy - cx * by
    if (det >= -1e-8) return
    const x0 = Math.max(0, Math.ceil(Math.min(a.x, b.x, c.x)))
    const x1 = Math.min(canvas.width - 1, Math.floor(Math.max(a.x, b.x, c.x)))
    const y0 = Math.max(0, Math.ceil(Math.min(a.y, b.y, c.y)))
    const y1 = Math.min(canvas.height - 1, Math.floor(Math.max(a.y, b.y, c.y)))
    for (let y = y0; y <= y1; y++) {
      const t = (y - a.y) * cx,
        l = (y - a.y) * bx
      for (let x = x0; x <= x1; x++) {
        if (faded && (x + y) % 3 !== 0) continue
        const u = ((x - a.x) * cy - t) / det,
          v = (l - (x - a.x) * by) / det
        if (u < -0.00001 || v < -0.00001 || u + v > 1.00001) continue
        const z = a.z + u * (b.z - a.z) + v * (c.z - a.z),
          idx = y * canvas.width + x
        if (depth[idx] >= z) {
          pixels[idx] = paint
          depth[idx] = z
        }
      }
    }
  }

  return {
    setSize(w: number, h: number) {
      canvas.width = w
      canvas.height = h
      picture = ctx.createImageData(w, h)
      pixels = new Uint32Array(picture.data.buffer)
      depth = new Float32Array(w * h)
    },
    render(scene: Scene, camera: OrthographicCamera) {
      pixels.fill(0)
      depth.fill(Infinity)
      scene.updateMatrixWorld()
      const view = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      scene.traverseVisible((mesh) => {
        if (!(mesh instanceof Mesh)) return
        const { position, color: colors } = mesh.geometry.attributes
        mvp.multiplyMatrices(view, mesh.matrixWorld)
        const project = (v: Vector3, i: number) => {
          v.fromBufferAttribute(position, i).applyMatrix4(mvp)
          v.x = (v.x + 1) * canvas.width * 0.5 - 0.5
          v.y = (1 - v.y) * canvas.height * 0.5 - 0.5
        }
        for (let i = 0; i < position.count; i += 3) {
          project(a, i)
          project(b, i + 1)
          project(c, i + 2)
          const rgb = color.fromBufferAttribute(colors, i).getHex()
          const paint = 0xff000000 | ((rgb & 255) << 16) | (rgb & 0xff00) | (rgb >> 16)
          raster(paint, mesh.material.name === 'faded')
        }
      })
      ctx.putImageData(picture, 0, 0)
    },
    dispose() {},
  }
}

export function renderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: false })
  if (!context) return software(canvas)
  const gl = new WebGLRenderer({ canvas, context, alpha: true, antialias: false })
  return {
    setSize: (w: number, h: number) => gl.setSize(w, h, false),
    render: (scene: Scene, camera: OrthographicCamera) => gl.render(scene, camera),
    dispose: () => gl.dispose(),
  }
}
