"use client";

import { useEffect, useRef, useState } from "react";
import { Color, Mesh, Program, Renderer, Triangle } from "ogl";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

export interface AuroraProps {
  colorStops?: string[];
  /** Optional [bottom, top] gradient colors for the sky/surface behind the curtains. */
  skyColors?: [string, string];
  /** Fill the sky below the lights, or fade to the parent background. */
  opaque?: boolean;
  amplitude?: number;
  blend?: number;
  speed?: number;
  theme?: "light" | "dark" | "system";
  className?: string;
}

const AURORA_VERTEX = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const AURORA_FRAGMENT = `#version 300 es
precision highp float;

uniform float uClock;
uniform float uWaveAmp;
uniform vec3 uPalette0;
uniform vec3 uPalette1;
uniform vec3 uPalette2;
uniform vec2 uViewport;
uniform float uSoftness;
uniform vec2 uPointer;
uniform float uLightSurface;
uniform float uOpaque;
uniform float uCustomSky;
uniform vec3 uSky0;
uniform vec3 uSky1;

out vec4 fragColor;

float lwHash21(vec2 p) {
  p = fract(p * vec2(127.31, 311.73));
  p += dot(p, p + 41.27);
  return fract(p.x * p.y);
}

float lwSmoothNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 frac = fract(p);
  vec2 cubic = frac * frac * (3.0 - 2.0 * frac);

  float v00 = lwHash21(cell);
  float v10 = lwHash21(cell + vec2(1.0, 0.0));
  float v01 = lwHash21(cell + vec2(0.0, 1.0));
  float v11 = lwHash21(cell + vec2(1.0, 1.0));

  return mix(mix(v00, v10, cubic.x), mix(v01, v11, cubic.x), cubic.y) * 2.0 - 1.0;
}

vec3 sampleTriPalette(float t) {
  float clamped = clamp(t, 0.0, 1.0);
  if (clamped < 0.5) {
    return mix(uPalette0, uPalette1, smoothstep(0.0, 0.5, clamped));
  }
  return mix(uPalette1, uPalette2, smoothstep(0.5, 1.0, clamped));
}

// Project thin, layered curtains into the view. The slow, broad folds carry
// independently moving streaks so the light flows along the curtain.
vec3 curtain(vec2 uv, float k, float t) {
  float altitude = uv.y - .57;
  float parallax = (uPointer.x - .5) * (.08 + k*.015);
  float x = uv.x + parallax + .15*altitude*(uv.x-.5);
  float sweep = .075*sin(t*.65 + k*.43) + .026*cos(t*.94 - k*.7);
  float domain = x + sweep;
  float s = domain*4.8 + t*.43 + k*.56;
  float warp = sin(s) + .31*cos(2.3*s - t) + .13*sin(3.4*s + t*.89);
  float ribbon = domain + .089*warp;
  float bend = .155*sin(5.1*domain + .61*t + k*.56 + .3);
  float pleats = .069*sin(11.5*ribbon - .65*t + k*.31) + .022*sin(23.*ribbon + .4*t);
  float edge = .61 + k*.061 + (bend + pleats)*uWaveAmp*.81;
  edge += (uPointer.y-.5)*.095*sin(3.14*uv.x);
  float d = uv.y-edge;
  float up = max(0.,d);
  float thread = ribbon*118. + 1.6*sin(6.*x+t) + k*23. - t*4.5;
  float streaks = .875+.14*lwSmoothNoise(vec2(thread,t*.86))+.07*lwSmoothNoise(vec2(2.8*thread,t*.66));
  float compression = .5+.5*cos(5.8*domain+.43*t+k*.56);
  float lengthScale = 3.7 + 3.2*compression + .5*sin(9.*ribbon);
  float curtainLight = smoothstep(-.013-uSoftness*.04,.048,d)*exp(-up*lengthScale);
  float haze = exp(-abs(d)*(6.8-2.*uSoftness));
  float cusp = exp(-abs(d-.012)*(65.-uSoftness*42.));
  float brightness = .42+.53*compression + .26*sin(10.*domain- t*.62+k*.73);
  float tint = .5+.49*sin(4.4*ribbon+.34*t + .79*k - 1.68 - 2.9*up);
  vec3 color = sampleTriPalette(tint);
  vec3 high = sampleTriPalette(tint-.27);
  vec3 silk = mix(color, high, smoothstep(.0,.30,up));
  return brightness * (silk*streaks*curtainLight + .42*color*haze + .39*mix(color, vec3(.8,1.,1.),.32)*cusp);
}

float starField(vec2 v, float t) {
  vec2 cell = floor(v);
  float seed = lwHash21(cell);
  vec2 pos = vec2(lwHash21(cell+17.),lwHash21(cell-8.))*.8+.1;
  float l = length(fract(v)-pos);
  return smoothstep(.89,1.,seed)*exp(-l*43.)*(.64+.36*sin(seed*228.+t*2.));
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uViewport,vec2(1.));
  float t = uClock*.5;
  vec3 light = .85*curtain(uv,-.85,t)+curtain(uv,.1,t)+.66*curtain(uv,1.65,t)+.45*curtain(uv,3.6,t);
  float path = abs(uv.x-.5)*1.9;
  float reveal = smoothstep(.24,.84,uv.y+.32*path*path);
  light *= .23 + .84*reveal;
  light *= 1. - .4*exp(-36.*pow(abs(uv.x-.5),2.) - 60.*pow(abs(uv.y-.465),2.));
  vec3 defaultSky = mix(vec3(.016,.029,.064),vec3(.035,.084,.2),smoothstep(.0,.96,uv.y));
  vec3 sky = mix(defaultSky, mix(uSky0, uSky1, smoothstep(.0,.96,uv.y)), uCustomSky);
  float stars = starField(gl_FragCoord.xy/25.,t) + .58*starField(gl_FragCoord.xy/14.,-t);
  float noise = lwHash21(gl_FragCoord.xy)-.5;
  vec3 rgb = sky + 1.15 * (1.-exp(-light*1.11)) + stars*(.35+.6*uv.y);
  if (uLightSurface > .5) {
    float bright = max(.001,max(max(light.r,light.g),light.b));
    if (uCustomSky > .5) {
      float density = 1. - exp(-bright*1.48);
      vec3 curtainCol = clamp(light / (1. + bright*.45), 0., 1.);
      rgb = mix(sky, curtainCol, density) + stars*.25;
    } else {
      vec3 dye = .97-light/bright*.92;
      rgb = vec3(.974,.983,1.) - dye*(1.-exp(-bright*1.48))*.88 + stars*.76;
    }
  }
  float alpha = mix(smoothstep(.04,.59,uv.y),1.,uOpaque);
  fragColor = vec4(rgb + noise*.014,alpha);
}`;

export default function AuroraShader({
  colorStops = ["#224bdf", "#23ffbd", "#7752fc"],
  skyColors,
  opaque = false,
  amplitude = 1.0,
  blend = 0.5,
  speed = 1.0,
  theme: customTheme,
  className,
}: AuroraProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: .5, y: .5 });
  const { resolvedTheme, theme: nextTheme } = useTheme();

  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    if (customTheme === "light") return true;
    if (customTheme === "dark") return false;
    if (typeof document !== "undefined") {
      if (document.documentElement.classList.contains("dark")) return false;
      if (document.documentElement.classList.contains("light")) return true;
    }
    return false;
  });

  useEffect(() => {
    const resolveLight = () => {
      if (customTheme === "light") return true;
      if (customTheme === "dark") return false;
      if (typeof document !== "undefined") {
        if (document.documentElement.classList.contains("dark")) return false;
        if (document.documentElement.classList.contains("light")) return true;
      }
      if (resolvedTheme) return resolvedTheme === "light";
      if (nextTheme) return nextTheme === "light";
      if (typeof window !== "undefined" && window.matchMedia) {
        return !window.matchMedia("(prefers-color-scheme: dark)").matches;
      }
      return false;
    };

    setIsLightMode(resolveLight());
    if (typeof document === "undefined") return;

    const observer = new MutationObserver(() => setIsLightMode(resolveLight()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [resolvedTheme, nextTheme, customTheme]);

  const settings = useRef({ speed, amplitude, blend, colorStops, skyColors, isLightMode, opaque });
  const update = useRef<(() => void) | null>(null);
  useEffect(() => {
    settings.current = { speed, amplitude, blend, colorStops, skyColors, isLightMode, opaque };
    update.current?.();
  }, [speed, amplitude, blend, colorStops, skyColors, isLightMode, opaque]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({ alpha: true, antialias: false, premultipliedAlpha: false, dpr: Math.min(1.5, window.devicePixelRatio) });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);


    const geometry = new Triangle(gl);
    if (geometry.attributes.uv) delete geometry.attributes.uv;

    const c0 = new Color(colorStops[0] || "#5227FF");
    const c1 = new Color(colorStops[1] || colorStops[0] || "#7cff67");
    const c2 = new Color(colorStops[2] || colorStops[0] || "#5227FF");
    const s0 = new Color(skyColors?.[0] || "#040710");
    const s1 = new Color(skyColors?.[1] || skyColors?.[0] || "#091533");

    const program = new Program(gl, {
      vertex: AURORA_VERTEX,
      fragment: AURORA_FRAGMENT,
      uniforms: {
        uClock: { value: 0 },
        uOpaque: { value: opaque ? 1 : 0 },
        uWaveAmp: { value: amplitude },
        uSoftness: { value: blend },
        uViewport: { value: [container.offsetWidth || 1, container.offsetHeight || 1] },
        uPalette0: { value: [c0.r, c0.g, c0.b] },
        uPalette1: { value: [c1.r, c1.g, c1.b] },
        uPalette2: { value: [c2.r, c2.g, c2.b] },
        uPointer: { value: [0, 0] },
        uLightSurface: { value: isLightMode ? 1.0 : 0.0 },
        uCustomSky: { value: skyColors ? 1.0 : 0.0 },
        uSky0: { value: [s0.r, s0.g, s0.b] },
        uSky1: { value: [s1.r, s1.g, s1.b] },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });
    container.appendChild(gl.canvas);

    const uniform = program.uniforms;
    let frame = 0, previous = 0, clock = 1.8;
    let visible = true, pendingSize = true;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const point = uniform.uPointer.value;
    point[0] = point[1] = .5;
    const draw = (time: number) => {
      frame = 0;
      // Setting canvas dimensions clears the framebuffer. Resize and draw together.
      if (pendingSize) {
        const w = container.clientWidth, h = container.clientHeight;
        if (!w || !h) return;
        pendingSize = false;
        renderer.setSize(w, h);
        uniform.uViewport.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
      }
      const dt = Math.max(0, Math.min(.06,(time - previous) / 1000));
      previous = time;
      if (!motion.matches) clock += dt * settings.current.speed;
      const target = pointerRef.current;
      const ease = motion.matches ? 0 : 1 - Math.exp(-dt * 4);
      point[0] += (target.x - point[0]) * ease;
      point[1] += (target.y - point[1]) * ease;
      uniform.uClock.value = clock;
      renderer.render({ scene: mesh });
      if (visible && !motion.matches && (settings.current.speed !== 0 || Math.abs(target.x-point[0]) + Math.abs(target.y-point[1]) > .001)) {
        frame = requestAnimationFrame(draw);
      }
    };
    const wake = () => {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    };
    update.current = () => {
      const s = settings.current;
      uniform.uOpaque.value = s.opaque ? 1 : 0;
      uniform.uWaveAmp.value = s.amplitude;
      uniform.uSoftness.value = s.blend;
      uniform.uLightSurface.value = s.isLightMode ? 1 : 0;
      uniform.uCustomSky.value = s.skyColors ? 1 : 0;
      if (s.skyColors) {
        const sc0 = new Color(s.skyColors[0] || "#040710");
        const sc1 = new Color(s.skyColors[1] || s.skyColors[0] || "#091533");
        uniform.uSky0.value = [sc0.r, sc0.g, sc0.b];
        uniform.uSky1.value = [sc1.r, sc1.g, sc1.b];
      }
      for (let i = 0; i < 3; i++) {
        const c = new Color(s.colorStops[i] || s.colorStops[0] || "#5227ff");
        uniform["uPalette" + i].value = [c.r, c.g, c.b];
      }
      wake();
    };
    const handleResize = () => {
      pendingSize = true;
      wake();
    };
    const observer = new ResizeObserver(handleResize);
    observer.observe(container);
    wake();
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else { cancelAnimationFrame(frame); frame = 0; }
    });
    inView.observe(container);
    const handlePointer = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerRef.current = { x: (event.clientX-rect.left)/rect.width, y: 1 - (event.clientY-rect.top)/rect.height };
      wake();
    };
    const reset = () => { pointerRef.current = { x: .5, y: .5 }; wake(); };
    container.addEventListener("pointermove", handlePointer);
    container.addEventListener("pointerleave", reset);
    motion.addEventListener("change", wake);

    return () => {
      update.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      inView.disconnect();
      container.removeEventListener("pointermove", handlePointer);
      container.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", wake);
      gl.canvas.remove();
      geometry.remove();
      program.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <div aria-hidden ref={containerRef} className={cn("absolute inset-0 size-full", className)} />;
}
