import { useEffect, useRef, useState } from 'react';

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Removes both solid/gradient dark studio backgrounds (including floor shadows)
// and colored chroma backgrounds while keeping colored props (books, laptop, suit, beak) solid.
const FRAG_SRC = `
precision mediump float;
uniform sampler2D u_tex;
varying vec2 v_uv;

void main() {
  vec4 texel = texture2D(u_tex, v_uv);
  vec3 c = texel.rgb;

  vec3 cTL = texture2D(u_tex, vec2(0.02, 0.02)).rgb;
  vec3 cTR = texture2D(u_tex, vec2(0.98, 0.02)).rgb;
  vec3 cBL = texture2D(u_tex, vec2(0.02, 0.98)).rgb;
  vec3 cBR = texture2D(u_tex, vec2(0.98, 0.98)).rgb;
  vec3 bg = mix(mix(cTL, cTR, v_uv.x), mix(cBL, cBR, v_uv.x), v_uv.y);

  float bgLuma = dot(bg, vec3(0.299, 0.587, 0.114));
  float bgChroma = max(bg.r, max(bg.g, bg.b)) - min(bg.r, min(bg.g, bg.b));

  float pxChroma = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  float diff = length(c - bg);

  float alpha;
  if (bgChroma > 0.14) {
    // Chroma-key path (e.g. green/blue screen)
    alpha = smoothstep(0.14, 0.26, diff);
  } else {
    // Tight studio background keyer: removes only the background while keeping
    // the mascot's dark suit/dress, glasses, books, and laptop 100% solid.
    float chromaSignal = max(0.0, pxChroma - bgChroma);
    alpha = smoothstep(0.028, 0.085, diff + chromaSignal * 0.35);
  }

  // Feather extreme 1.5% outer border to eliminate any edge compression artifacts.
  float boxDist = max(abs(v_uv.x - 0.5), abs(v_uv.y - 0.5));
  float borderMask = smoothstep(0.50, 0.485, boxDist);
  alpha *= borderMask;

  vec3 cleanRgb = max(c - bg * (1.0 - alpha), 0.0);
  gl_FragColor = vec4(cleanRgb * alpha, alpha);
}
`;

function compileShader(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

/**
 * Renders a looping, muted MP4 mascot video onto a transparent WebGL canvas
 * with real-time background removal so only the mascot and props are visible.
 */
export default function MascotVideo({ src, label }) {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return undefined;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    if (!gl) {
      setFallback(true);
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return undefined;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      setFallback(true);
      return undefined;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    gl.useProgram(prog);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_tex'), 0);

    let disposed = false;
    let visible = true;
    let rafId = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);

    const draw = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(draw);
      if (!visible || video.readyState < 2) return;

      const vw = video.videoWidth || 512;
      const vh = video.videoHeight || 512;
      if (canvas.width !== vw || canvas.height !== vh) {
        canvas.width = vw;
        canvas.height = vh;
        gl.viewport(0, 0, vw, vh);
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    video.play().catch(() => {});
    rafId = requestAnimationFrame(draw);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(prog);
    };
  }, [src]);

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={fallback ? 'mv-fallback' : 'mv-source'}
        aria-label={fallback ? label : undefined}
        aria-hidden={fallback ? undefined : true}
      />
      {!fallback && <canvas ref={canvasRef} className="mv-canvas" aria-label={label} role="img" />}
    </>
  );
}
