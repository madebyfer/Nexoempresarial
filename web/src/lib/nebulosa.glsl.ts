/** Nebulosa Nexo: niebla profunda, velos de luz y la trama del logotipo como curvas de nivel. */
export const vertice = `#version 300 es
in vec2 pos;
void main() { gl_Position = vec4(pos, 0.0, 1.0); }`

export const fragmento = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uT;
uniform vec2 uMouse;
uniform vec2 uFoco;   // centro de luz, en unidades de alto de pantalla
uniform float uDpr;
out vec4 color;

const vec3 NOCHE = vec3(.027, .059, .098);
const vec3 AZUL = vec3(.145, .314, .435);
const vec3 MEDIO = vec3(.400, .325, .549);
const vec3 VIOLETA = vec3(.506, .345, .596);
const vec3 LILA = vec3(.851, .816, .902);
const vec3 CIAN = vec3(.373, .784, .878);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = .5;
  for (int i = 0; i < 4; i++) { v += a * ruido(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; }
  return v;
}

/* Cinta translúcida: borde nítido y caída suave hacia un lado */
float velo(vec2 p, float y, float caida) {
  float s = p.y - y;
  float borde = exp(-abs(s) * 90.0) * .55;
  float cuerpo = s > 0.0 ? exp(-s * caida) : exp(s * 70.0);
  return cuerpo * .5 + borde;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
  float t = uT * .035;
  vec2 p = uv + uMouse * .035;
  vec2 c = p - uFoco;

  vec2 q = vec2(fbm(p * 1.3 + t), fbm(p * 1.3 + vec2(5.2, 1.3) - t * .8));
  float n = fbm(p * 1.7 + 1.9 * q + t * .4);

  float alcance = exp(-dot(c * vec2(.95, 1.15), c * vec2(.95, 1.15)) * 1.5);
  float mezcla = smoothstep(-.55, .6, c.x * .7 - c.y * .8 + (q.x - .5) * 1.1);
  vec3 tono = mix(AZUL * 1.2, mix(MEDIO, VIOLETA, smoothstep(.5, 1.0, mezcla)), smoothstep(.15, .7, mezcla));

  vec3 col = NOCHE;
  col += tono * smoothstep(.22, .8, n) * alcance * 1.15;
  col *= mix(1.0, .5, smoothstep(.5, .75, q.y) * .45);

  /* Velos */
  vec2 w = mat2(.86, -.5, .5, .86) * c + (q - .5) * .28;
  float lejos = exp(-dot(c, c) * 1.25);
  float v1 = velo(w, sin(w.x * 2.1 + uT * .11) * .20 + .04, 5.5);
  float v2 = velo(w, sin(w.x * 2.9 - uT * .08 + 1.7) * .16 - .20, 7.5);
  float v3 = velo(w, sin(w.x * 1.6 + uT * .06 + 3.9) * .26 + .28, 6.5);
  col += mix(AZUL * 1.5, CIAN * .55, .28) * v1 * lejos * .75;
  col += VIOLETA * 1.25 * v2 * lejos * .75;
  col += MEDIO * v3 * lejos * .55;

  /* Trama del logotipo */
  float ang = atan(c.y, c.x);
  float campo = length(c) * (1.0 + .20 * sin(ang * 2.0 + .6 + uT * .03) + .11 * sin(ang * 3.0 - uT * .04)) + (q.x - .5) * .22;
  float nivel = campo * 24.0 - uT * .10;
  float ancho = fwidth(nivel);
  float linea = 1.0 - smoothstep(.0, 1.25 * max(uDpr, 1.0), abs(fract(nivel) - .5) / max(ancho, 1e-4));
  linea *= smoothstep(.10, .30, campo) * (1.0 - smoothstep(.62, 1.05, campo)) * (1.0 - smoothstep(.25, .5, ancho));
  col += LILA * linea * .15;

  /* Pocas estrellas, quietas */
  vec2 g = gl_FragCoord.xy / (uRes.y / 26.0);
  vec2 id = floor(g);
  float h = hash(id);
  if (h > .93) {
    vec2 o = vec2(hash(id + 7.1), hash(id + 3.7)) * .7 + .15;
    float d = length(fract(g) - o) * (uRes.y / 26.0) / uDpr;
    float brillo = .35 + .3 * sin(uT * .5 + h * 600.0);
    col += mix(LILA, CIAN, step(.975, h)) * smoothstep(1.5, .2, d) * brillo;
  }

  col += (hash(gl_FragCoord.xy + fract(uT)) - .5) / 200.0;
  color = vec4(col, 1.0);
}`
