"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform float u_time;
uniform vec2 u_res;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  /* quintic smoothstep — smoother interpolation for liquid feel */
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1,0)), f.x),
    mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  v += 0.500 * noise(p);
  v += 0.250 * noise(p * 2.1 + vec2(5.2, 1.3));
  v += 0.125 * noise(p * 4.3 + vec2(2.4, 8.7));
  v += 0.062 * noise(p * 8.7 + vec2(7.1, 4.2));
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 st = vec2(uv.x * (u_res.x / u_res.y), uv.y);

  float t = u_time * 0.075;

  /* double domain warp → liquid swirl */
  vec2 q = vec2(
    fbm(st + vec2(t, 0.0)),
    fbm(st + vec2(5.2, 1.3) + t * 0.7)
  );
  vec2 r = vec2(
    fbm(st + q * 2.2 + vec2(1.7, 9.2) + t * 0.5),
    fbm(st + q * 2.2 + vec2(8.3, 2.8) + t * 0.3)
  );
  float f = fbm(st + r * 1.8 + t * 0.2);

  vec3 base    = vec3(0.020, 0.018, 0.016);
  vec3 midGold = vec3(0.30,  0.22,  0.07);
  vec3 gold    = vec3(0.788, 0.659, 0.298);

  float intensity = clamp(f * 1.6 - 0.35, 0.0, 1.0);
  vec3 col = mix(base, midGold, intensity * 0.55);
  col = mix(col, gold, pow(intensity, 3.5) * 0.14);

  /* subtle top-center bloom */
  float bloom = exp(-length((uv - vec2(0.5, 1.1)) * vec2(1.0, 0.6)) * 4.0);
  col += gold * bloom * 0.06;

  /* edge vignette */
  vec2 edge = abs(uv - 0.5) * 2.0;
  col *= 1.0 - pow(max(edge.x, edge.y), 2.2) * 0.55;

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function WebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf: number;
    const render = (ms: number) => {
      gl.uniform1f(uTime, ms * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    />
  );
}
