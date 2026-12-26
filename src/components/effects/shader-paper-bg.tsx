"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ReactiveShaderBgProps {
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Interactive WebGL shader field that responds smoothly to both cursor position
 * and scroll depth. Tuned strictly to warm limestone, alabaster, and muted slate
 * tones so it feels alive without neon or dark-mode SaaS clichés.
 */
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.03;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y);
    vec2 mouse = vec2(u_mouse.x * aspect, u_mouse.y);

    float scrollShift = u_scroll * 1.45;
    float t = u_time * 0.14;

    // Gentle cursor-driven fluid warp
    vec2 delta = p - mouse;
    float dist = length(delta);
    float pull = exp(-dist * 2.2) * 0.24;
    vec2 warped = p + normalize(delta + vec2(0.0001)) * pull;

    float n1 = fbm(warped * 1.85 + vec2(t * 0.5, scrollShift * 0.65));
    float n2 = fbm(warped * 2.9 - vec2(t * 0.35 - n1 * 0.5, -scrollShift * 0.45));

    // Soft moving contour bands reacting to scroll & cursor
    float bands = sin((warped.y * 4.2 + n2 * 2.8 - scrollShift * 2.0 + t * 0.4) * 3.14159);
    float ribbon = smoothstep(0.55, 0.98, abs(bands)) * 0.095;

    // Subtle pointer specular pool in warm stone/slate
    float cursorPool = exp(-dist * 2.8) * 0.13;

    vec3 paper = vec3(0.961, 0.961, 0.953);      // #F5F5F3 warm alabaster
    vec3 limestone = vec3(0.902, 0.902, 0.882);  // #E6E6E1 stone shift
    vec3 slateWash = vec3(0.824, 0.843, 0.867);  // #D2D7DD muted slate-blue
    vec3 sandWarm = vec3(0.875, 0.843, 0.796);   // #DFD7CB warm sand

    vec3 color = mix(paper, limestone, smoothstep(0.24, 0.82, n1));
    color = mix(color, slateWash, smoothstep(0.45, 0.92, n2) * 0.48);
    color = mix(color, sandWarm, cursorPool);
    color -= vec3(ribbon * 0.45, ribbon * 0.42, ribbon * 0.34);

    // Fine archival cotton grain
    float grain = (hash(gl_FragCoord.xy + vec2(u_time * 3.0, 0.0)) - 0.5) * 0.016;
    gl_FragColor = vec4(clamp(color + grain, 0.0, 1.0), 1.0);
  }
`;

export function ShaderPaperBg({ className }: ReactiveShaderBgProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const scrollLoc = gl.getUniformLocation(program, "u_scroll");

    let rafId = 0;
    const start = performance.now();
    const targetMouse = { x: 0.65, y: 0.58 };
    const currentMouse = { x: 0.65, y: 0.58 };
    let targetScroll = 0;
    let currentScroll = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr * 0.5));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr * 0.5));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(resLoc, canvas.width, canvas.height);
    };

    const readScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetMouse.x = e.clientX / Math.max(1, window.innerWidth);
      targetMouse.y = 1 - e.clientY / Math.max(1, window.innerHeight);
    };

    const renderFrame = (now: number) => {
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      gl.uniform1f(timeLoc, (now - start) / 1000);
      gl.uniform2f(mouseLoc, currentMouse.x, currentMouse.y);
      gl.uniform1f(scrollLoc, currentScroll);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    resize();
    readScroll();
    renderFrame(performance.now());

    const loop = (now: number) => {
      if (document.hidden) return;
      renderFrame(now);
      rafId = requestAnimationFrame(loop);
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else if (!prefersReduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 h-full w-full bg-[linear-gradient(135deg,#f5f5f3_0%,#e6e6e1_50%,#dde2e8_100%)]",
        className
      )}
    />
  );
}
