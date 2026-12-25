import { useEffect, useRef } from 'react'
import { prefersReduced } from '../lib/smooth'

/** WebGL moving-gradient field (Three.js). Falls back silently to the CSS gradient beneath it. */
export default function GradientField({ className = '' }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el || prefersReduced()) return
    let disposed = false
    let cleanup = () => {}

    ;(async () => {
      try {
        const canvasTest = document.createElement('canvas')
        if (!(canvasTest.getContext('webgl2') || canvasTest.getContext('webgl'))) return
        const THREE = await import('three')
        if (disposed) return
        const mobile = window.matchMedia('(max-width: 768px)').matches
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1 : 1.5))
        el.appendChild(renderer.domElement)
        renderer.domElement.style.cssText = 'width:100%;height:100%;display:block'
        renderer.domElement.setAttribute('aria-hidden', 'true')
        const scene = new THREE.Scene()
        const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
        const uniforms = {
          t: { value: 0 },
          m: { value: new THREE.Vector2(0.5, 0.5) },
          r: { value: new THREE.Vector2(1, 1) },
        }
        const mat = new THREE.ShaderMaterial({
          uniforms,
          transparent: true,
          vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
          fragmentShader: `
            precision mediump float; varying vec2 v; uniform float t; uniform vec2 m; uniform vec2 r;
            vec3 orange=vec3(1.,.443,.22); vec3 violet=vec3(.502,.341,.91); vec3 emerald=vec3(.075,.659,.475);
            float blob(vec2 p, vec2 c, float s){ return smoothstep(s,0.,distance(p,c)); }
            void main(){
              vec2 p=v; p.x*=r.x/r.y;
              float a=r.x/r.y;
              vec2 c1=vec2(a*(.3+.15*sin(t*.3)), .6+.15*cos(t*.25));
              vec2 c2=vec2(a*(.75+.12*cos(t*.22)), .35+.18*sin(t*.31));
              vec2 c3=vec2(a*(.5+.2*sin(t*.17+2.)), .85+.1*cos(t*.4));
              vec2 mc=vec2(m.x*a, m.y);
              vec3 col=vec3(0.);
              col+=violet*blob(p,c1,.75)*.55;
              col+=orange*blob(p,c2,.6)*.45;
              col+=emerald*blob(p,c3,.5)*.28;
              col+=orange*blob(p,mc,.35)*.35;
              gl_FragColor=vec4(col,clamp(max(col.r,max(col.g,col.b)),0.,.85));
            }`,
        })
        scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat))

        const resize = () => {
          const w = el.clientWidth, h = el.clientHeight
          renderer.setSize(w, h, false)
          uniforms.r.value.set(w, h)
        }
        resize()
        window.addEventListener('resize', resize)
        const onMove = (e: PointerEvent) => {
          const b = el.getBoundingClientRect()
          uniforms.m.value.set((e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height)
        }
        window.addEventListener('pointermove', onMove, { passive: true })

        let visible = true, raf = 0
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
        io.observe(el)
        const loop = (ms: number) => {
          raf = requestAnimationFrame(loop)
          if (!visible || document.hidden) return
          uniforms.t.value = ms / 1000
          renderer.render(scene, cam)
        }
        raf = requestAnimationFrame(loop)

        cleanup = () => {
          cancelAnimationFrame(raf); io.disconnect()
          window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove)
          mat.dispose(); renderer.dispose(); renderer.domElement.remove()
        }
      } catch { /* 3D unavailable — CSS gradient remains */ }
    })()

    return () => { disposed = true; cleanup() }
  }, [])

  return <div ref={host} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden />
}

