import { useEffect, useRef, useState } from 'react';

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Precision studio background keyer: removes pure-black background and faint
// outer green-glow halos cleanly while keeping the dark navy suit, glasses,
// white feathers, yellow beak, and red tie 100% solid and sharp.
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

  float bgChroma = max(bg.r, max(bg.g, bg.b)) - min(bg.r, min(bg.g, bg.b));
  float pxChroma = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  float diff = length(c - bg);

  // Detect cool/navy suit tones (b >= r) vs warm/white mascot tones vs neon-green glow
  float blueLead = max(0.0, c.b - c.r);
  float greenExcess = c.g - max(c.r * 0.92, c.b * 1.15);

  float chromaSignal = max(0.0, pxChroma - bgChroma);
  float alpha = smoothstep(0.018, 0.068, diff + chromaSignal * 0.35 + blueLead * 0.45);

  // Suppress outer dark/mid neon-green background glow halos without touching
  // the mascot's white feathers, yellow beak, red tie, or dark navy suit.
  float luma = dot(c, vec3(0.299, 0.587, 0.114));
  float greenHalo = smoothstep(0.03, 0.14, greenExcess) * (1.0 - smoothstep(0.25, 0.65, luma));
  alpha *= (1.0 - greenHalo * 0.92);

  // Feather extreme 1.5% outer border to eliminate any edge artifacts.
  float boxDist = max(abs(v_uv.x - 0.5), abs(v_uv.y - 0.5));
  float borderMask = smoothstep(0.50, 0.485, boxDist);
  alpha *= borderMask;

  // Un-premultiply dark background spill on semi-transparent edges.
  vec3 outColor = alpha > 0.02 ? clamp((c - bg * (1.0 - alpha)) / alpha, 0.0, 1.0) : vec3(0.0);
  gl_FragColor = vec4(outColor * alpha, alpha);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function MascotImage({ src, alt, className = '' }) {
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true });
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

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return undefined;
    }

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    img.onerror = () => {
      if (!disposed) setFallback(true);
    };
    img.src = src;

    return () => {
      disposed = true;
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src]);

  if (fallback) {
    return <img src={src} alt={alt} className={className} />;
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={className}
    />
  );
}
