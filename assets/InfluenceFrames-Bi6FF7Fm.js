const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WebGLGate-xdB5ngol.js","./index-CQNKHKci.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-D5AHQgSg.css"])))=>i.map(i=>d[i]);
import{Iu as e,Ld as t,Nu as n,Vr as r,Z as i,cs as a,ku as o,qu as s,ya as c,zu as l}from"./index-CQNKHKci.js";import{t as u}from"./GameUpdates-DwnimSel.js";import{o as d}from"./Climate-BHHNLSz5.js";import{_ as f,f as p,g as m,h,l as g,p as _,t as ee,v as te}from"./Seasons-CaPVXcRQ.js";import"./InfluenceRules-lifTNWan.js";import{t as v}from"./render-settings-B5aSKt23.js";import{A as ne,E as re,F as ie,G as ae,H as oe,I as se,L as ce,N as le,O as ue,R as de,V as fe,W as pe,_ as me,a as he,b as ge,c as _e,d as ve,f as ye,g as be,h as xe,i as Se,k as Ce,l as we,m as Te,o as Ee,p as De,q as Oe,u as ke,v as Ae,x as je,y as Me,z as Ne}from"./types-DSeljKX7.js";import{n as Pe}from"./RenderSettings-B9QQDZWx.js";var y=`#version 300 es
layout(location = 0) in vec2 aPos;
void main() {
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}
`,Fe=`#version 300 es
precision highp float;

// First half of the relief (MapPaint.ts), at half the map's size: how hard the
// game says each place is to cross, and where the land is, spread along x.
// lift.frag.glsl spreads it along y and makes mountains of it.

uniform sampler2D uTerrain; // alpha = kind and height (ColorUtils.ts)

out vec4 fragColor;

const float TAG_LAND = 128.0;
const float TAG_BEACH = 160.0;

// Plains, highland and mountain are the three grounds of the rules.
float hardness(float tag) {
  if (tag < TAG_LAND || tag >= TAG_BEACH) return 0.0;
  float m = tag - TAG_LAND;
  return m >= 20.0 ? 1.0 : m >= 10.0 ? 0.42 : max(0.0, m - 6.0) / 44.0;
}

void main() {
  ivec2 size = textureSize(uTerrain, 0);
  ivec2 t = ivec2(gl_FragCoord.xy) * 2;
  float hard = 0.0, land = 0.0;
  float ofHard = 0.0, ofLand = 0.0;
  for (int i = -8; i <= 8; i++) {
    ivec2 q = clamp(t + ivec2(i, i & 1), ivec2(0), size - 1);
    float tag = floor(texelFetch(uTerrain, q, 0).a * 255.0 + 0.5);
    float w = exp(-float(i * i) / 18.0);
    hard += w * hardness(tag);
    ofHard += w;
    float v = exp(-float(i * i) / 2.9);
    land += v * step(TAG_LAND, tag);
    ofLand += v;
  }
  fragColor = vec4(hard / ofHard, land / ofLand, 0.0, 1.0);
}
`,Ie=`#version 300 es
precision highp float;
precision highp int;

// How high each place stands on the painted map, 0..1 (MapPaint.ts), at half
// the map's size. What rises is what the rules make hard to cross, so that it
// is seen coming; the shape comes from the real mountains where there are
// some, and from ridges of our own where there are none.

uniform sampler2D uHard;     // hard.frag.glsl
uniform sampler2D uAltitude; // R8 with its smaller copies, 0 at sea level
uniform float uEarth;        // 1 when the altitude is there

out vec4 fragColor;

float dice(ivec2 p, int n) {
  uvec2 q = uvec2(p + 4096);
  uint h = q.x * 0x9E3779B1u + q.y * 0x85EBCA77u + uint(n) * 0xC2B2AE3Du;
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  return float((h ^ (h >> 12)) >> 8) / 16777216.0;
}

float cloud(vec2 p, int n) {
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(dice(i, n), dice(i + ivec2(1, 0), n), f.x),
             mix(dice(i + ivec2(0, 1), n), dice(i + ivec2(1, 1), n), f.x), f.y);
}

// Sharp crests, each with smaller ones on its sides. 0..1
float ridges(vec2 at) {
  float sum = 0.0, all = 0.0, loud = 1.0, on = 1.0;
  for (int k = 0; k < 3; k++) {
    float across = k == 0 ? 20.0 : k == 1 ? 10.0 : 5.0;
    float n = pow(1.0 - abs(cloud(at / across, 31 + k) * 2.0 - 1.0), 2.2);
    sum += loud * n * on;
    on = min(1.0, n * 1.4);
    all += loud;
    loud *= 0.55;
  }
  return clamp((sum / all - 0.05) / 0.73, 0.0, 1.0);
}

void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  ivec2 size = textureSize(uHard, 0);
  float hard = 0.0, land = 0.0, ofHard = 0.0, ofLand = 0.0;
  for (int j = -4; j <= 4; j++) {
    vec2 here = texelFetch(uHard, clamp(t + ivec2(0, j), ivec2(0), size - 1), 0).rg;
    float w = exp(-float(j * j) / 4.5);
    hard += w * here.r;
    ofHard += w;
    float v = exp(-float(j * j) / 0.72);
    land += v * here.g;
    ofLand += v;
  }
  hard /= ofHard;
  land /= ofLand;

  float high = 0.0; // the real height, 0..1
  float crest = 0.5; // above or below what is around it
  if (uEarth > 0.5) {
    vec2 uv = gl_FragCoord.xy / vec2(size);
    float a = textureLod(uAltitude, uv, 0.0).r * 6120.0;
    float around = textureLod(uAltitude, uv, 3.3).r * 6120.0;
    high = pow(clamp(a / 4000.0, 0.0, 1.0), 0.7);
    crest = clamp((a - around) / 420.0 + 0.5, 0.0, 1.0);
  }
  float peak = clamp(0.55 * ridges(vec2(t) * 2.0) + 0.6 * (crest - 0.25), 0.0, 1.15);
  float lift = hard * (0.42 + 0.6 * high) * (0.28 + 0.72 * peak);
  // Real mountains that are easily crossed are only hinted at.
  lift += 0.18 * high * crest * (1.0 - hard);
  fragColor = vec4(clamp(lift, 0.0, 1.0) * land, 0.0, 0.0, 1.0);
}
`,Le=`#version 300 es
precision highp float;
precision highp int;

// The world, painted once per tile (MapPaint.ts): what grows there, the lie
// of the land lit from the north west, the depth of the sea. What the rules
// make hard to cross stands up from the map (lift.frag.glsl): seen a little
// from the south, it hides what is behind it and throws its shadow. Real
// pictures of the Earth say what is where; the colours are the game's own, a
// few shades to each kind of land, dithered into one another like a hand
// painted map.
//
// Alpha: bit 7 is land, the rest is how white its peaks are (0 never, 127
// always). On water, bit 6 is a river. What lies under snow or ice for armies
// and ships is not painted: the season says it (season.glsl).

uniform sampler2D uTerrain;  // alpha = kind and height (ColorUtils.ts)
uniform sampler2D uLand;     // the land from space, in January
uniform sampler2D uSea;      // the sea floor: the darker the deeper
uniform sampler2D uAltitude; // R8, 0 at sea level
uniform sampler2D uLift;     // R8, how high each place stands, 0..1
uniform sampler2D uWaters;   // how clear, muddy, green, dark the sea is (Waters.ts)
uniform sampler2D uBlasted;  // R8, 1 where a bomb took everything
uniform float uEarth;        // 1 when the three pictures are there
uniform vec2 uShare;         // of the painting over plain colours: land, sea
// The player's colours over ours: sea, sand, plains, highland, mountain.
uniform vec3 uTint[5];

out vec4 fragColor;

const float TAG_SHORE = 64.0;
const float TAG_LAND = 128.0;
const float TAG_BEACH = 160.0;

const int KINDS = 9;
const int JUNGLE = 0;
const int FOREST = 1;
const int GRASS = 2;
const int STEPPE = 3;
const int SAND = 4;
const int RED = 5;
const int TUNDRA = 6;
const int ROCK = 7;
const int SNOW = 8;

// How each looks from space.
const vec3 SEEN[KINDS] = vec3[](
  vec3(0.075, 0.2, 0.075), vec3(0.17, 0.25, 0.1), vec3(0.3, 0.36, 0.16),
  vec3(0.53, 0.46, 0.31), vec3(0.87, 0.71, 0.5), vec3(0.72, 0.42, 0.26),
  vec3(0.4, 0.36, 0.27), vec3(0.45, 0.42, 0.38), vec3(0.94, 0.95, 0.97)
);

// And its shades in the game, dark to light.
const int SHADES = 5;
const vec3 PAINT[KINDS * SHADES] = vec3[](
  vec3(0.13, 0.27, 0.22), vec3(0.17, 0.35, 0.25), vec3(0.22, 0.44, 0.28), vec3(0.31, 0.54, 0.32), vec3(0.45, 0.65, 0.38),
  vec3(0.18, 0.31, 0.23), vec3(0.24, 0.39, 0.26), vec3(0.32, 0.48, 0.29), vec3(0.43, 0.58, 0.34), vec3(0.57, 0.69, 0.41),
  vec3(0.29, 0.40, 0.25), vec3(0.38, 0.50, 0.29), vec3(0.49, 0.61, 0.34), vec3(0.61, 0.71, 0.41), vec3(0.74, 0.80, 0.51),
  vec3(0.43, 0.41, 0.27), vec3(0.55, 0.52, 0.33), vec3(0.68, 0.64, 0.41), vec3(0.79, 0.75, 0.50), vec3(0.89, 0.85, 0.62),
  vec3(0.62, 0.47, 0.31), vec3(0.76, 0.60, 0.39), vec3(0.88, 0.74, 0.50), vec3(0.95, 0.84, 0.62), vec3(0.99, 0.93, 0.76),
  vec3(0.47, 0.27, 0.23), vec3(0.61, 0.36, 0.27), vec3(0.75, 0.47, 0.32), vec3(0.85, 0.59, 0.41), vec3(0.93, 0.72, 0.53),
  vec3(0.36, 0.35, 0.30), vec3(0.46, 0.45, 0.36), vec3(0.57, 0.56, 0.44), vec3(0.68, 0.67, 0.53), vec3(0.79, 0.78, 0.64),
  vec3(0.32, 0.29, 0.32), vec3(0.43, 0.39, 0.40), vec3(0.55, 0.50, 0.49), vec3(0.68, 0.62, 0.59), vec3(0.81, 0.76, 0.71),
  vec3(0.56, 0.62, 0.76), vec3(0.70, 0.76, 0.87), vec3(0.83, 0.88, 0.95), vec3(0.93, 0.96, 0.99), vec3(1.0, 1.0, 1.0)
);

// The sea from the abyss to the shallows.
const int DEPTHS = 8;
const vec3 SEA[DEPTHS] = vec3[](
  vec3(0.135, 0.29, 0.43), vec3(0.155, 0.335, 0.475), vec3(0.18, 0.385, 0.52), vec3(0.21, 0.44, 0.565),
  vec3(0.24, 0.485, 0.595), vec3(0.285, 0.54, 0.625), vec3(0.36, 0.61, 0.655), vec3(0.5, 0.715, 0.695)
);

// The same, for the waters known for another colour (utils/Waters.ts).
const int WATERS = 4;
const vec3 WATER[WATERS * DEPTHS] = vec3[](
  // Clear, over white sand and reefs.
  vec3(0.105, 0.3, 0.49), vec3(0.11, 0.36, 0.55), vec3(0.12, 0.435, 0.61), vec3(0.14, 0.525, 0.665),
  vec3(0.185, 0.615, 0.7), vec3(0.28, 0.705, 0.735), vec3(0.43, 0.8, 0.765), vec3(0.64, 0.885, 0.81),
  // Brown with the mud of a river.
  vec3(0.23, 0.33, 0.38), vec3(0.27, 0.355, 0.385), vec3(0.315, 0.385, 0.38), vec3(0.365, 0.415, 0.375),
  vec3(0.415, 0.445, 0.375), vec3(0.465, 0.475, 0.385), vec3(0.525, 0.52, 0.42), vec3(0.6, 0.585, 0.48),
  // Green with life.
  vec3(0.135, 0.285, 0.36), vec3(0.155, 0.33, 0.385), vec3(0.185, 0.38, 0.405), vec3(0.225, 0.435, 0.42),
  vec3(0.275, 0.49, 0.44), vec3(0.34, 0.55, 0.465), vec3(0.425, 0.615, 0.5), vec3(0.54, 0.695, 0.56),
  // Dark: deep, cold or closed.
  vec3(0.095, 0.2, 0.31), vec3(0.11, 0.235, 0.345), vec3(0.13, 0.275, 0.38), vec3(0.155, 0.32, 0.415),
  vec3(0.185, 0.365, 0.445), vec3(0.23, 0.42, 0.485), vec3(0.3, 0.49, 0.53), vec3(0.42, 0.59, 0.59)
);

float dice(ivec2 p, int n) {
  uvec2 q = uvec2(p + 4096);
  uint h = q.x * 0x9E3779B1u + q.y * 0x85EBCA77u + uint(n) * 0xC2B2AE3Du;
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  return float((h ^ (h >> 12)) >> 8) / 16777216.0;
}

float cloud(vec2 p, int n) {
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(dice(i, n), dice(i + ivec2(1, 0), n), f.x),
             mix(dice(i + ivec2(0, 1), n), dice(i + ivec2(1, 1), n), f.x), f.y);
}

// 0..1, the even grid of dots that pixel art shades with.
float sieve(ivec2 p) {
  const float grid[16] = float[](
    0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0,
    3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0
  );
  return (grid[(p.y & 3) * 4 + (p.x & 3)] + 0.5) / 16.0;
}

float tagAt(ivec2 t) {
  t = clamp(t, ivec2(0), textureSize(uTerrain, 0) - 1);
  return floor(texelFetch(uTerrain, t, 0).a * 255.0 + 0.5);
}

bool land(float tag) { return tag >= TAG_LAND; }

// Metres, more or less smooth.
float altitude(vec2 at) {
  if (uEarth > 0.5) {
    vec2 uv = at / vec2(textureSize(uTerrain, 0));
    return textureLod(uAltitude, uv, 0.0).r * 255.0 * 24.0;
  }
  float tag = tagAt(ivec2(floor(at)));
  return tag >= TAG_LAND && tag < TAG_BEACH ? (tag - TAG_LAND) * 130.0 : 0.0;
}

float slope(vec2 at, float reach) {
  float w = altitude(at - vec2(reach, 0.0)), e = altitude(at + vec2(reach, 0.0));
  float n = altitude(at - vec2(0.0, reach)), s = altitude(at + vec2(0.0, reach));
  return ((e - w) + (s - n)) / (2.0 * reach);
}

// Tiles it stands above the plain.
float lift(vec2 at) {
  return textureLod(uLift, at / vec2(textureSize(uTerrain, 0)), 0.0).r * float(TALL);
}

// Bands with a narrow edge of dots between them.
float edged(float dot_) { return 0.5 + (dot_ - 0.5) * 0.42; }

vec3 shades(int kind, float light, float dot_) {
  float at = clamp(light, 0.0, 1.0) * float(SHADES - 1);
  int shade = min(SHADES - 1, int(floor(at + edged(dot_))));
  return PAINT[kind * SHADES + shade];
}

void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  vec2 size = vec2(textureSize(uTerrain, 0));
  vec2 at = vec2(t) + 0.5;
  vec2 uv = at / size;
  float tag = tagAt(t);
  float dot_ = sieve(t);
  float north = 90.3 - uv.y * 175.5;
  float away = abs(north);

  // Where nobody can go: the great ice, or nothing at all.
  bool barred = tag > 250.0;
  if (barred && (uEarth < 0.5 || texture(uLand, uv).a < 0.5)) {
    fragColor = vec4(texelFetch(uTerrain, t, 0).rgb, 1.0);
    return;
  }

  if (!land(tag)) {
    float shallow;
    float floor_ = 0.0;
    float off = tag >= TAG_SHORE ? 0.0 : tag - 32.0 + 1.0;
    if (uEarth > 0.5) {
      // The picture is blotched, the more the nearer to the poles, so that it
      // is read through a haze.
      float haze = mix(3.0, 13.0, smoothstep(35.0, 58.0, away));
      float deep = 0.0;
      vec2 stray = (vec2(dice(t, 21), dice(t, 22)) - 0.5) * 0.6 * haze;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 near = (at + stray + vec2(i, j) * 0.9 * haze) / size;
          deep += dot(texture(uSea, near).rgb, vec3(0.3, 0.5, 0.2)) / 9.0;
        }
      }
      // The ridges and trenches of the sea floor, faintly lit.
      vec2 px = 1.5 / size;
      float w = dot(texture(uSea, uv - px).rgb, vec3(0.333));
      float e = dot(texture(uSea, uv + px).rgb, vec3(0.333));
      floor_ = clamp((e - w) * 5.0, -1.0, 1.0) * smoothstep(62.0, 40.0, away);
      shallow = smoothstep(0.04, 0.46, deep) * 0.72;
    } else {
      shallow = 0.72 * exp2(-off / 9.0);
    }
    float shore = exp2(-off / 2.6);
    // Warm seas are clear and pale along the coast, cold ones are not.
    float warm = uEarth > 0.5 ? smoothstep(42.0, 18.0, away) : 0.6;
    shallow += shore * mix(0.12, 0.42, warm);
    // Reefs: small pale banks a little way off a warm coast.
    if (warm * shallow > 0.5 && off > 1.0) {
      float bank = cloud(at * 0.21, 3) * 0.75 + cloud(at * 0.03, 4) * 0.5;
      shallow += 0.2 * smoothstep(0.87, 0.97, bank);
    }
    // Clear, brown, green, dark: in ragged clouds, thinner far from the coast
    // for what comes from the land.
    vec4 waters = vec4(0.0);
    if (uEarth > 0.5) {
      vec2 drift = vec2(cloud(at * 0.035, 23), cloud(at * 0.035, 24)) - 0.5;
      drift += (vec2(cloud(at * 0.13, 25), cloud(at * 0.13, 26)) - 0.5) * 0.4;
      waters = texture(uWaters, (at + drift * 24.0) / size);
      float ragged = cloud(at * 0.06, 27) * 0.65 + cloud(at * 0.19, 28) * 0.35 - 0.5;
      waters = clamp(waters + ragged * vec4(0.5, 0.12, 0.5, 0.5) * waters * (1.6 - waters), 0.0, 1.0);
      waters.y *= min(1.0, 0.4 + 0.9 * exp2(-off / 18.0));
      // Sand shines through clear water, not through the other kinds.
      shallow += 0.14 * waters.x * smoothstep(0.3, 0.7, shallow);
      shallow = mix(shallow, 0.66, 0.7 * waters.y);
    }
    shallow += floor_ * 0.09 * (1.0 - waters.y) + (cloud(at * 0.019, 5) - 0.5) * 0.05;
    float step_ = clamp(shallow, 0.0, 1.0) * float(DEPTHS - 1);
    int depth = min(DEPTHS - 1, int(floor(step_ + 0.5 + (dot_ - 0.5) * 0.3)));
    vec3 c = SEA[depth];
    if (uEarth > 0.5) {
      // Grey and green towards the poles.
      c = mix(c, vec3(dot(c, vec3(0.3, 0.5, 0.2))) * vec3(0.86, 1.02, 1.12), 0.4 * smoothstep(42.0, 70.0, away));
      for (int k = 0; k < WATERS; k++) {
        // Dark first, mud over everything, in steps with dots between them.
        int kind = k == 0 ? 3 : k == 1 ? 2 : k == 2 ? 0 : 1;
        float much = floor(waters[kind] * 4.0 + edged(dot_)) / 4.0;
        c = mix(c, WATER[kind * DEPTHS + depth], much);
      }
    }
    bool river = off < 3.0;
    for (int j = -5; j <= 5 && river; j++) {
      for (int i = -5; i <= 5; i++) {
        float n = tagAt(t + ivec2(i, j));
        if (n >= 35.0 && n < TAG_SHORE) { river = false; break; }
      }
    }
    if (river) c = mix(SEA[4], SEA[6], 0.35 + 0.4 * step(0.5, dot_));
    c = mix(texelFetch(uTerrain, t, 0).rgb, c * uTint[0], uShare.y);
    fragColor = vec4(c, (river ? 64.0 : 0.0) / 255.0);
    return;
  }

  // Something higher to the south may stand in front of this place: then that
  // is what shows here. Water is never hidden, so valleys keep their rivers.
  ivec2 place = t;
  for (int k = TALL; k > 0; k--) {
    if (lift(at + vec2(0.0, float(k))) < float(k)) continue;
    float front = tagAt(place + ivec2(0, k));
    if (!land(front)) break;
    t = place + ivec2(0, k);
    at = vec2(t) + 0.5;
    uv = at / size;
    tag = front;
    break;
  }

  float high = altitude(at);
  // What lies there, seen from space.
  int kind = GRASS, other = GRASS;
  float between = 0.0;
  float bright = 0.0;
  bool white = false;
  if (uEarth > 0.5) {
    vec3 seen = texture(uLand, uv).rgb;
    float lum = dot(seen, vec3(0.333));
    float hue = max(seen.r, max(seen.g, seen.b)) - min(seen.r, min(seen.g, seen.b));
    // January's snow, or a grey mix of snow and ground: look under it.
    white = lum > 0.42 && hue < 0.13;
    if (white) {
      kind = high > 2600.0 ? ROCK : away > 67.0 ? TUNDRA : away > 47.0 ? FOREST : ROCK;
      other = high > 1500.0 ? ROCK : TUNDRA;
      between = clamp(0.15 + smoothstep(56.0, 72.0, away) + (cloud(at * 0.07, 7) - 0.5), 0.0, 0.8);
      bright = (lum - 0.65) * 0.4;
    } else {
      float best = 9.0, next = 9.0;
      for (int i = 0; i < SNOW; i++) {
        vec3 d = seen - SEEN[i];
        float far = dot(d, d) + 0.8 * pow(length(normalize(seen + 0.02) - normalize(SEEN[i] + 0.02)), 2.0);
        if (far < best) { next = best; other = kind; best = far; kind = i; }
        else if (far < next) { next = far; other = i; }
      }
      between = 0.5 * smoothstep(0.35, 1.0, sqrt(best / max(next, 1e-5)));
      bright = (lum - dot(SEEN[kind], vec3(0.333))) * 1.6;
    }
  } else {
    float h = tag >= TAG_LAND && tag < TAG_BEACH ? tag - TAG_LAND : 0.0;
    float wood = cloud(at * 0.06, 8);
    kind = h > 19.0 ? ROCK : h > 9.0 ? STEPPE : wood > 0.6 ? FOREST : GRASS;
    other = kind;
  }
  // High up nothing grows.
  if (high > 3300.0 - 38.0 * away && kind != ROCK && dice(t, 11) < 0.75) kind = ROCK;
  if (tag == TAG_BEACH) {
    // The rim of the land: a beach, green banks along a desert river, or
    // bare rock where the land falls steeply into the sea.
    bool sea = false;
    for (int j = -3; j <= 3 && !sea; j += 3) {
      for (int i = -3; i <= 3; i += 3) {
        float n = tagAt(t + ivec2(i, j));
        if (!land(n) && n < TAG_SHORE && n >= 34.0) { sea = true; break; }
      }
    }
    float steep = abs(slope(at, 2.0));
    if (!sea) {
      if (kind == SAND || kind == STEPPE || kind == RED) kind = dice(t, 12) < 0.7 ? GRASS : FOREST;
    } else if (away > 60.0 || steep > 160.0) kind = ROCK;
    else if (dice(t / 3, 13) < 0.8) kind = SAND;
    other = kind;
  }
  if (between > edged(dot_)) kind = other;

  // Lit from the north west, twice over: the range, then its ridges.
  float wide = clamp(slope(at, 5.0) / 170.0, -1.0, 1.0);
  float fine = clamp(slope(at, 1.2) / 330.0, -1.0, 1.0);
  float rough = smoothstep(300.0, 1800.0, high);
  float light = 0.5 + bright + 0.34 * wide + 0.34 * fine;
  light += (dice(t, 14) - 0.5) * mix(0.1, 0.2, rough);
  light += (cloud(at * 0.09, 15) - 0.5) * 0.16;

  // What stands up has its own light: its slopes, its crests, and the shadow
  // of whatever is higher to the north west.
  float up = lift(at);
  float stands = smoothstep(0.6, 3.0, up);
  float dark = 0.0;
  if (up > 0.0 || lift(at - vec2(9.0, 8.0)) > 0.0) {
    float east = lift(at + vec2(1.5, 0.0)) - lift(at - vec2(1.5, 0.0));
    float south = lift(at + vec2(0.0, 1.5)) - lift(at - vec2(0.0, 1.5));
    float face = clamp((east + south * 1.25) * 0.25, -1.0, 1.0);
    light = mix(light, 0.52 + bright * 0.6 + 0.55 * face + (dice(t, 14) - 0.5) * 0.12, stands);
    for (int k = 1; k <= SHADOW; k++) {
      float over = lift(at - vec2(0.72, 0.62) * float(k)) - up - float(k) * 0.6;
      dark = max(dark, smoothstep(0.0, 1.6, over));
    }
    light = light * (1.0 + 0.22 * stands * face) - dark * 0.2;
  }
  if (up > 5.5 && kind != ROCK && kind != SAND && dice(t, 11) < 0.7) kind = ROCK;
  vec3 c = shades(kind, light, dot_);
  // Light and bluish: a dark patch of a country's own colour is its army.
  c *= mix(vec3(1.0), vec3(0.8, 0.86, 0.98), dark);
  if (up > 2.0 && lift(at - vec2(0.0, 1.5)) < up - 0.75) {
    // A crest: behind it the ground drops out of sight.
    c = mix(c, vec3(1.0, 0.98, 0.92), 0.35);
  }

  int ground = tag == TAG_BEACH ? 1 : tag < TAG_LAND + 10.0 ? 2 : tag < TAG_LAND + 20.0 ? 3 : 4;
  vec3 plain = texelFetch(uTerrain, place, 0).rgb * (0.7 + 0.6 * clamp(light, 0.0, 1.0));
  c = mix(plain, c * uTint[ground], barred ? 1.0 : uShare.x);
  float peak = barred ? 1.0 : 0.0;
  if (texelFetch(uBlasted, place, 0).r > 0.5) {
    // Where a bomb took everything, the scar stays.
    float ash = clamp(light * 0.7 + (cloud(at * 0.3, 16) - 0.5) * 0.5, 0.0, 1.0);
    c = mix(vec3(0.27, 0.235, 0.24), vec3(0.6, 0.545, 0.5), floor(ash * 5.0 + dot_) / 5.0);
  }
  if (uEarth > 0.5 && !barred) {
    peak = (away - 26.0) / 52.0 + high / 6200.0 + (white ? 0.05 : -0.05);
    peak += (cloud(at * 0.03, 17) - 0.5) * 0.05 + (dice(t, 18) - 0.5) * 0.03;
    peak += 0.06 * (wide + fine);
    // Mountains only: the plains have the engine's own snow.
    peak *= smoothstep(900.0, 1500.0, high);
  }
  fragColor = vec4(c, (128.0 + floor(clamp(peak, 0.0, 1.0) * 125.0 + 0.5)) / 255.0);
}
`,Re=4096;function b(){return Re}function x(e){let t=/^#?([0-9a-fA-F]{6})$/.exec(e.trim());if(!t)return null;let n=parseInt(t[1],16);return[n>>16&255,n>>8&255,n&255]}var ze=x(v.terrain.oceanColor),Be=x(v.terrain.backgroundColor),Ve=x(v.terrain.sandColor),He=x(v.terrain.plainsColor),Ue=x(v.terrain.highlandColor),We=x(v.terrain.mountainColor);function Ge(e,t,n,r){let i=r?.backgroundColor,a=r?.oceanColor,o=r?.sandColor,s=r?.plainsColor,c=r?.highlandColor,l=r?.mountainColor,u=(e&128)!=0,d=(e&64)!=0,f=e&31,p,m,h,g,_={ocean:a??ze,shoreWater:[100,143,255],sand:o??Ve,plains:s??He,highland:c??Ue,mountain:l??We,peak:i??Be};if(u&&f===31)[p,m,h]=_.peak,g=255;else if(u&&d)[p,m,h]=_.sand,g=160;else if(u)if(g=128+f,f<10){let e=_.plains;p=e[0],m=e[1]-2*f,h=e[2]}else if(f<20){let e=_.highland,t=f-10;p=Math.min(255,e[0]+2*t),m=Math.min(255,e[1]+2*t),h=Math.min(255,e[2]+2*t)}else{let e=_.mountain,t=Math.floor(f/2);p=Math.min(255,e[0]+t),m=Math.min(255,e[1]+t),h=Math.min(255,e[2]+t)}else if(d){g=64;let e=a??ze;p=Math.round(.7*e[0]+76.5),m=Math.round(.7*e[1]+76.5),h=Math.round(.7*e[2]+76.5)}else{g=32+f;let e=Math.min(f,10),t=_.ocean;p=Math.max(0,t[0]-e),m=Math.max(0,t[1]-e),h=Math.max(0,t[2]-e)}t[n]=p,t[n+1]=m,t[n+2]=h,t[n+3]=g}function Ke(e,t,n,r){let i=new Uint8Array(t*n*4);for(let a=0;a<t*n;a++)Ge(e[a],i,a*4,r);return i}var qe=class extends Error{constructor(e){super(`WebGL context lost during shader ${e}. The GPU process crashed, reset, or ran out of memory — this is not a shader error.`),this.phase=e,this.name=`GLContextLostError`}};function Je(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):`unknown`}function Ye(e,t,n,r){if(e.isContextLost())return new qe(t);let i=n?`\n${n}`:` (no info log, glGetError=${e.getError()})`;return Error(`${t===`compile`?`Shader compile`:`Program link`} error [${r}, GPU: ${Je(e)}]:${i}`)}function Xe(e,t,n,r){let i=e.createShader(t);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=Ye(e,`compile`,e.getShaderInfoLog(i),r);throw e.deleteShader(i),t}return i}function S(e,t,n,r){let i=Xe(e,e.VERTEX_SHADER,t,`${r} vertex`),a=Xe(e,e.FRAGMENT_SHADER,n,`${r} fragment`),o=e.createProgram();if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.deleteShader(i),e.deleteShader(a),!e.getProgramParameter(o,e.LINK_STATUS)){let t=Ye(e,`link`,e.getProgramInfoLog(o),r);throw e.deleteProgram(o),t}return o}function C(e,t){let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t.filter??e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t.filter??e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,t.wrap??e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,t.wrap??e.CLAMP_TO_EDGE),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,t.internalFormat,t.width,t.height,0,t.format,t.type,t.data),n}function Ze(e){let t=e.createVertexArray();e.bindVertexArray(t);let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),t}function w(e,t){let n=Object.entries(t).map(([e,t])=>`#define ${e} ${t}`).join(`
`);return e.replace(`#version 300 es`,`#version 300 es\n${n}`)}function T(e,t){let n=new Map;return r=>{let i=n.get(r);return i===void 0&&(i=e.getUniformLocation(t,r),n.set(r,i)),i}}function Qe(e,t,n){return e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.viewport(0,0,t.w,t.h),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),n(),e.bindFramebuffer(e.FRAMEBUFFER,null),t.tex}function $e(e,t,n,r){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,t,n),r()}function et(e,t,n){let r=C(e,{width:t,height:n,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:null,filter:e.LINEAR}),i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.bindFramebuffer(e.FRAMEBUFFER,null),{fbo:i,tex:r,w:t,h:n}}function tt(e,t,n){let r=e.createVertexArray();e.bindVertexArray(r);let i=new Float32Array([0,0,t,0,0,n,0,n,t,0,t,n]),a=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,i,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),r}var nt=[[-77.2,24.6,5,4.2,1],[-72,21.8,3.5,2,1],[-81.5,21.6,6,2.4,1],[-81.3,25.2,3,1.8,.9],[-87.3,18.8,3,5,1],[-83,14.5,3.5,3.5,.8],[-71.5,18.2,7,3,.8],[-62.5,15.5,4,5.5,.9],[-67.5,12.3,5,1.8,.85],[-64.8,32.3,2.6,2.2,.9],[-37,-7,3,6,.6],[-38.5,-17.6,2,2.5,.7],[142.8,-11,3,3,.9],[146.5,-17.5,4.5,5,1],[151.5,-22,4,3.6,1],[153.5,-16.5,6,5,.65],[165.5,-21,4.5,3.6,1],[113.6,-23,2.6,4,.9],[120.5,-17,5,3,.75],[73.2,4.5,3,8,1],[72,-6.5,3,3,.9],[55.6,-4.8,3.6,3,.95],[60.5,-11,3,5,.75],[40.4,-7.5,3,6,.9],[45,-12.6,4,2.6,.95],[57.8,-20.2,3,2.4,.9],[93,11.5,2.6,5,.85],[98,7.8,2.4,3.4,.9],[34.8,27.6,1.8,2.2,1],[36.5,24.5,3,3.4,.95],[39.4,20,3.4,4,.9],[42,15.8,3,3,.8],[51.5,26,4.6,2.8,.95],[55,24.8,3,1.6,.9],[119.5,9.5,5,4.5,1],[123.4,11,4,3.4,.9],[113,9,5,4,.8],[112,16.5,3.4,2.6,.8],[118.5,4.5,3,3,.9],[118.5,-8.2,7,2.6,.9],[122.5,-5,5,4,.9],[130.4,-1,5,4,1],[131,-7,6,3,.8],[127.6,26.2,4.5,3.2,.9],[134.5,7.5,3.4,3,1],[150,8,9,3,.9],[158,6.8,5,3,.9],[170,8.5,6,5,1],[173.5,1,4.5,4.5,.9],[178.5,-8,4,4,.9],[178.5,-17.8,6,5,1],[185,-20,5,5,.9],[188,-13.6,5,3.4,.9],[-160,-20,5,4,.9],[-150,-17,8,4.5,1],[-142,-18,8,5,.9],[-157.3,20.7,6,3.6,.9],[157,-7.5,6,4,.8],[11.1,34.2,2.6,1.8,1],[18,31.8,7,2,.6],[27.5,31.8,3.4,1.4,.8],[3,39.4,2.6,1.6,.7],[9.3,41.1,2,1.8,.65],[25.5,36.8,3,2,.55],[32,35.4,4,1.8,.5]],rt=[[119.4,38.8,3.2,2.2,1],[122,35.6,4.4,4.2,.85],[122.4,31.6,3.6,2.6,1],[121,28,1.8,3,.7],[113.8,21.9,2,1.2,.75],[107,20.2,2.2,1.4,.9],[106.9,9.6,2.4,1.8,.9],[100.6,13,1.2,1,.8],[96,15.8,3,2,1],[90,21.3,4.4,2,1],[86.8,20.1,1.6,1.2,.6],[82.4,16.3,1.4,1,.55],[72,21.2,1.8,1.8,1],[67.2,23.7,2.2,1.4,.9],[48.9,29.9,1.5,1.1,.9],[144.2,-8.3,2.4,1.3,.8],[140,-17,2.8,1.4,.5],[-49,1,4,3.4,1],[-51,4.2,3,2.8,.9],[-55,6.6,4.4,1.7,.85],[-60.4,9.2,2.4,1.5,.9],[-57,-35.2,3.4,1.9,1],[-90.2,28.8,3.4,1.6,.95],[-75,11.3,1.2,.9,.6],[-114.4,31,1.3,1.2,.85],[-65.2,45.2,1.8,.9,.7],[-80.5,53,2.2,2.4,.5],[-135,69.8,3.4,1.2,.7],[11.5,-6,2.4,1.9,.9],[6,4,3,1.6,.75],[-16,11.6,1.8,2.2,.7],[36.8,-19,1.8,1.8,.7],[46.2,-15.5,1.2,.8,.7],[36.7,46.1,2.4,1.2,.55],[30.2,45,1.6,1.3,.65],[49.5,46,3,1.4,.5],[8,54.1,2.2,1,.7],[1.2,52,1.8,1.4,.6],[-3.6,51.4,1.4,.7,.7],[-1.6,45.7,1.1,.9,.55],[12.9,44.9,1.1,.9,.65],[73,69,2.6,3.6,.7],[128,73.4,5.5,1.6,.6],[141,53,2.2,1.6,.65]],it=[[36.7,46.1,2.6,1.4,.8],[50,45,4,2.6,.75],[31,31.8,3,1.1,.8],[-79.5,-9,4,8,.65],[-73.5,-28,2.6,9,.6],[13,-22,3,9,.7],[-18,20,3,7,.7],[-122.5,37,3.4,7,.55],[57.6,19,2.8,3,.55],[-63,-45,6,8,.6],[4,55.5,5.5,4,.6],[-4,53.4,2,2,.5],[20,57.5,5,4.5,.5],[26,59.8,4,1.2,.6],[101.5,11,3,3.4,.45],[109,-4,5,3.4,.45],[-52,46,5,4,.5],[-168,58,6,5,.4],[192,58,6,5,.4],[33,-1,2.4,2.2,.7]],at=[[34.5,43.2,8.5,3,1],[19.5,58,5,7,.5],[4,66,12,7,.6],[-54,58,10,8,.6],[-30,57,14,7,.4],[134.5,40,5,4,.45],[150,54,8,5,.5]],ot=.5,st=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return 1-r*r*(3-2*r)};function ct(e,t){let n=Math.ceil(e/8),r=Math.ceil(t/8),i=new Uint8Array(n*r*4),a=e=>(e+.5)/n*362.7-169.6,o=e=>90.3-(e+.5)/r*175.5;for(let e=0;e<r;e++){let t=Math.round(255*ot*st(15,31,Math.abs(o(e))));for(let r=0;r<n;r++)i[(e*n+r)*4+0]=t}let s=(e,t)=>{for(let[s,c,l,u,d]of t){let t=Math.floor((s-l*1.3+169.6)/362.7*n),f=Math.ceil((s+l*1.3+169.6)/362.7*n),p=Math.floor((90.3-c-u*1.3)/175.5*r),m=Math.ceil((90.3-c+u*1.3)/175.5*r);for(let h=Math.max(0,p);h<=Math.min(r-1,m);h++)for(let r=Math.max(0,t);r<=Math.min(n-1,f);r++){let t=Math.hypot((a(r)-s)/l,(o(h)-c)/u),f=(h*n+r)*4+e,p=Math.round(255*d*st(.35,1.3,t));p>i[f]&&(i[f]=p)}}};s(0,nt),s(1,rt),s(2,it),s(3,at);for(let e=0;e<i.length;e+=4){let t=Math.max(i[e+1],i[e+2]);i[e+0]=Math.round(i[e+0]*(255-t)/255)}return{w:n,h:r,data:i}}var lt=`altitude`,ut=16,dt=18,ft=9,pt=Math.max(ut,dt)+ft,mt=256,ht=3,gt=[`oceanColor`,`sandColor`,`plainsColor`,`highlandColor`,`mountainColor`],_t=class{constructor(e,t,n,r){this.gl=e,this.terrain=t,this.mapW=n,this.mapH=r,this.land=null,this.sea=null,this.altitude=null,this.waters=null,this.share=[1,1],this.tint=new Float32Array(gt.length*3).fill(1),this.stale=null,this.moved=[],this.program=S(e,y,w(Le,{TALL:ut,SHADOW:dt}),`MapPaint`),this.hardProgram=S(e,y,Fe,`MapPaint.hard`),this.liftProgram=S(e,y,Ie,`MapPaint.lift`),this.halfW=Math.ceil(n/2),this.halfH=Math.ceil(r/2),this.lift=this.half(e.R8,e.RED,e.LINEAR),this.liftFbo=this.target(this.lift),this.uniform=T(e,this.program),this.quad=Ze(e),this.tex=C(e,{width:n,height:r,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,ht),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),this.fbo=this.target(this.tex),this.blasted=new Uint8Array(n*r),e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.blastedTex=C(e,{width:n,height:r,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:this.blasted,filter:e.NEAREST})}half(e,t,n){let{gl:r,halfW:i,halfH:a}=this;return C(r,{width:i,height:a,internalFormat:e,format:t,type:r.UNSIGNED_BYTE,data:null,filter:n})}target(e){let t=this.gl,n=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,n),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),t.bindFramebuffer(t.FRAMEBUFFER,null),n}texture(){return this.tex}setEarth(e){for(let e of[this.land,this.sea,this.altitude,this.waters])e!==null&&this.gl.deleteTexture(e);if(this.land=e&&this.pictureOf(e.land),this.sea=e&&this.pictureOf(e.sea),this.altitude=e&&this.pictureOf(e.altitude),this.waters=e&&this.watersPicture(),this.altitude!==null){let e=this.gl;e.bindTexture(e.TEXTURE_2D,this.altitude),e.generateMipmap(e.TEXTURE_2D);let t=e.LINEAR_MIPMAP_LINEAR;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t)}this.all()}pictureOf(e){let t=this.gl,n=C(t,{width:e.width,height:e.height,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:null,filter:t.LINEAR});return t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,e),n}watersPicture(){let e=this.gl,{w:t,h:n,data:r}=ct(this.mapW,this.mapH);return C(e,{width:t,height:n,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:r,filter:e.LINEAR})}setShare(e,t){let n=e===`land`?0:1,r=Math.max(0,Math.min(1,t));this.share[n]!==r&&(this.share[n]=r,this.all())}setColors(e){gt.forEach((t,n)=>{let r=x(v.terrain[t]),i=e?.[t]??r;for(let e=0;e<3;e++)this.tint[n*3+e]=(i[e]+1)/(r[e]+1)}),this.all()}blast(e){let{mapW:t,mapH:n,blasted:r}=this,[i,a,o,s]=[t,n,-1,-1];for(let n of e){if(n<0||n>=r.length||r[n]!==0)continue;r[n]=255;let e=n%t,c=(n-e)/t;i=Math.min(i,e),o=Math.max(o,e),a=Math.min(a,c),s=Math.max(s,c)}o>=0&&this.scar({x:i,y:a,w:o-i+1,h:s-a+1})}setBlasted(e){if(e.length===this.blasted.length){for(let t=0;t<e.length;t++)this.blasted[t]=e[t]?255:0;this.scar({x:0,y:0,w:this.mapW,h:this.mapH})}}scar(e){let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.blastedTex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,this.mapW),t.texSubImage2D(t.TEXTURE_2D,0,e.x,e.y,e.w,e.h,t.RED,t.UNSIGNED_BYTE,this.blasted,e.y*this.mapW+e.x),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),this.stale?.push(e)}all(){this.stale=null}paint(e){this.stale?.push(...e),this.moved.push(...e)}flush(){if(this.stale?.length===0)return;let e=this.stale??[{x:0,y:0,w:this.mapW,h:this.mapH}],t=this.stale===null?e:this.moved;this.stale=[],this.moved=[];let{gl:n,mapW:r,mapH:i}=this;n.disable(n.BLEND),n.enable(n.SCISSOR_TEST),n.bindVertexArray(this.quad),t.length>0&&this.raise(t),n.bindFramebuffer(n.FRAMEBUFFER,this.fbo),n.viewport(0,0,r,i),n.useProgram(this.program);let a=this.uniform;this.bind(a,[[`uTerrain`,this.terrain],[`uBlasted`,this.blastedTex],[`uLand`,this.land??this.blastedTex],[`uSea`,this.sea??this.blastedTex],[`uAltitude`,this.altitude??this.blastedTex],[`uLift`,this.lift],[`uWaters`,this.waters??this.blastedTex]]),n.uniform1f(a(`uEarth`),+!!this.isEarth()),n.uniform2f(a(`uShare`),this.share[0],this.share[1]),n.uniform3fv(a(`uTint`),this.tint);for(let t of e)this.fill(t,pt,r,i);n.disable(n.SCISSOR_TEST),n.bindVertexArray(null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.tex),n.generateMipmap(n.TEXTURE_2D)}isEarth(){return this.land!==null&&this.sea!==null&&this.altitude!==null}bind(e,t){let n=this.gl;t.forEach(([t,r],i)=>{n.activeTexture(n.TEXTURE0+i),n.bindTexture(n.TEXTURE_2D,r),n.uniform1i(e(t),i)})}raise(e){let{gl:t,halfW:n,halfH:r}=this,i=this.half(t.RG8,t.RG,t.NEAREST),a=this.target(i),o=e.map(e=>({x:e.x>>1,y:e.y>>1,w:(e.w>>1)+2,h:(e.h>>1)+2}));t.viewport(0,0,n,r),t.bindFramebuffer(t.FRAMEBUFFER,a),t.useProgram(this.hardProgram),this.bind(T(t,this.hardProgram),[[`uTerrain`,this.terrain]]);for(let e of o)this.fill(e,ft,n,r);t.bindFramebuffer(t.FRAMEBUFFER,this.liftFbo),t.useProgram(this.liftProgram);let s=T(t,this.liftProgram);this.bind(s,[[`uHard`,i],[`uAltitude`,this.altitude??this.blastedTex]]),t.uniform1f(s(`uEarth`),+!!this.isEarth());for(let e of o)this.fill(e,4,n,r);t.deleteFramebuffer(a),t.deleteTexture(i)}fill(e,t,n,r){let i=this.gl,a=Math.max(0,e.x-t),o=Math.min(n,e.x+e.w+t),s=Math.min(r,e.y+e.h+t);for(let n=Math.max(0,e.y-t);n<s;n+=mt)i.scissor(a,n,o-a,Math.min(mt,s-n)),i.drawArrays(i.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteProgram(this.hardProgram),e.deleteProgram(this.liftProgram),e.deleteVertexArray(this.quad),e.deleteFramebuffer(this.fbo),e.deleteFramebuffer(this.liftFbo);for(let t of[this.tex,this.lift,this.blastedTex,this.land,this.sea,this.altitude,this.waters])t!==null&&e.deleteTexture(t)}},E=function(e){return e[e.Pirates=0]=`Pirates`,e[e.SeaStorm=1]=`SeaStorm`,e[e.Hurricane=2]=`Hurricane`,e[e.Heatwave=3]=`Heatwave`,e[e.Drought=4]=`Drought`,e[e.Flood=5]=`Flood`,e[e.GreatCold=6]=`GreatCold`,e[e.Earthquake=7]=`Earthquake`,e[e.Volcano=8]=`Volcano`,e[e.ForestFire=9]=`ForestFire`,e[e.ResourceBoom=10]=`ResourceBoom`,e[e.MarketCrash=11]=`MarketCrash`,e[e.Epidemic=12]=`Epidemic`,e[e.PortStrike=13]=`PortStrike`,e[e.Tsunami=14]=`Tsunami`,e[e.Sandstorm=15]=`Sandstorm`,e[e.SeaIce=16]=`SeaIce`,e[e.Coup=17]=`Coup`,e[e.NewDeposit=18]=`NewDeposit`,e[e.Locusts=19]=`Locusts`,e}({}),vt=function(e){return e[e.Warning=0]=`Warning`,e[e.Strike=1]=`Strike`,e[e.End=2]=`End`,e}({}),yt=function(e){return e[e.Flood=0]=`Flood`,e[e.Sandstorm=1]=`Sandstorm`,e[e.Fire=2]=`Fire`,e}({}),D=(e,t,n,r,i,a)=>({name:e,lon:t,lat:n,spread:r,months:i,travels:a}),bt={0:{key:`pirates`,surface:`sea`,regions:[D(`somalia`,51,11,4),D(`malacca`,99,4,2),D(`gulf_of_guinea`,3,2,4)],radius:60,seconds:120,weight:3,tradeShipLossOdds:8,transportLoss:.02},1:{key:`sea_storm`,seasonal:!0,surface:`sea`,regions:[D(`north_atlantic`,-38,49,6,[10,3],[22,5]),D(`north_sea`,-8,58,3,[10,3],[14,-1]),D(`us_east_coast`,-72,37,3,[11,3],[12,8]),D(`mediterranean`,5,40,3,[11,2],[14,-4]),D(`north_pacific`,165,44,6,[10,3],[12,3]),D(`japan`,134,40,2,[11,2],[12,2]),D(`south_atlantic`,-45,-44,6,[4,9],[24,2]),D(`south_africa`,12,-38,3,[5,9],[18,1]),D(`south_australia`,128,-38,4,[5,9],[22,-2])],radius:70,seconds:90,weight:3,groundsAir:!0,shipDamage:4,transportLoss:.015,tradeShipLossOdds:20},2:{key:`hurricane`,seasonal:!0,surface:`sea`,regions:[D(`caribbean`,-62,15,2,[6,11],[-20,6]),D(`florida`,-72,23,2,[6,11],[-10,9]),D(`bay_of_bengal`,89,13,2,[10,12],[-3,10]),D(`philippines`,134,12,3,[6,12],[-18,5]),D(`china_coast`,131,20,2,[7,10],[-14,6]),D(`japan`,132,24,2,[8,10],[6,14]),D(`madagascar`,58,-16,2,[12,4],[-20,-4]),D(`western_australia`,124,-14,2,[12,4],[-8,-11])],radius:50,seconds:90,weight:3,groundsAir:!0,closesPorts:!0,shipDamage:6,transportLoss:.02,tradeShipLossOdds:15},3:{key:`heatwave`,surface:`land`,regions:[D(`europe`,8,46,8),D(`india`,78,22,6),D(`sahel`,5,15,10)],radius:90,seconds:120,weight:3,regenLoss:.3},4:{key:`drought`,seasonal:!0,surface:`land`,regions:[D(`europe`,9,49,4,[7,9]),D(`eastern_europe`,27,48,4,[7,9]),D(`volga`,44,50,3,[7,9]),D(`us_midwest`,-92,38,4,[7,9]),D(`texas`,-101,31,3,[6,9]),D(`india`,80,25,4,[3,5]),D(`china`,112,30,4,[11,2]),D(`southeast_asia`,102,17,3,[1,4]),D(`iraq`,43,34,2,[6,9]),D(`egypt`,32,26,3,[4,7]),D(`niger`,3,14,4,[1,5]),D(`central_africa`,21,2,4,[1,3]),D(`zambezi`,27,-16,3,[8,11]),D(`amazon`,-61,-4,5,[8,11]),D(`argentina`,-58,-30,3,[1,3])],radius:80,seconds:150,weight:4,water:`dry`,ruinsHarvest:!0},5:{key:`flood`,seasonal:!0,surface:`land`,regions:[D(`mississippi`,-91,35,3,[3,6]),D(`europe`,9,50,3,[1,3]),D(`eastern_europe`,27,47,3,[3,5]),D(`volga`,46,54,3,[4,5]),D(`egypt`,32,25,3,[8,10]),D(`iraq`,44,33,2,[3,5]),D(`niger`,4,13,3,[8,10]),D(`central_africa`,21,1,3,[10,12]),D(`zambezi`,29,-16,3,[1,4]),D(`argentina`,-58,-30,3,[2,5])],radius:60,seconds:90,weight:3,closes:0,ruinsHarvest:!0,armySpeed:.45},6:{key:`great_cold`,surface:`land`,regions:[D(`siberia`,100,62,15),D(`canada`,-100,57,12),D(`scandinavia`,20,64,5)],radius:100,seconds:120,weight:2,regenLoss:.25,armySpeed:.5},7:{key:`earthquake`,surface:`land`,regions:[D(`japan`,138,37,3),D(`turkey`,35,39,4),D(`chile`,-71,-30,4),D(`california`,-119,36,3),D(`indonesia`,110,-7,5)],radius:45,seconds:20,weight:2,troopLoss:.04,structureHits:2},8:{key:`volcano`,surface:`land`,regions:[D(`iceland`,-19,64,2),D(`indonesia`,115,-8,6),D(`italy`,15,40,2)],radius:110,seconds:90,weight:1,groundsAir:!0,regenLoss:.1},9:{key:`forest_fire`,seasonal:!0,surface:`land`,regions:[D(`california`,-120,38,2,[7,11]),D(`canada`,-116,56,6,[5,8]),D(`mediterranean`,21,39,3,[6,9]),D(`spain`,-6,40,2,[6,9]),D(`siberia`,112,60,10,[6,8]),D(`amazon`,-58,-8,5,[8,10]),D(`central_africa`,20,-8,4,[6,9]),D(`australia`,148,-34,3,[11,3]),D(`chile`,-71,-36,1,[12,3])],radius:32,seconds:60,weight:3,closes:2,ruinsHarvest:!0},10:{key:`resource_boom`,surface:`land`,regions:[],radius:70,seconds:120,weight:2,positive:!0,resourceBoost:1.5},11:{key:`market_crash`,surface:`any`,regions:[],radius:0,seconds:10,weight:.5,notBeforeMinute:20,goldShock:.1},12:{key:`epidemic`,surface:`land`,regions:[D(`india`,80,22,7),D(`west_africa`,-5,9,6),D(`southeast_asia`,105,15,6),D(`europe`,10,48,8),D(`china`,113,30,6)],radius:70,seconds:120,weight:2,troopLoss:.06,regenLoss:.2},13:{key:`port_strike`,surface:`any`,regions:[D(`north_sea`,3,52,4),D(`us_east_coast`,-74,40,4),D(`china_coast`,121,30,4)],radius:80,seconds:90,weight:2,closesPorts:!0},14:{key:`tsunami`,surface:`sea`,regions:[D(`japan`,143,38,3),D(`indonesia`,95,3,4),D(`chile`,-74,-33,3)],radius:60,seconds:20,weight:1,structureHits:2,shoreOnly:!0,shipDamage:30,troopLoss:.02},15:{key:`sandstorm`,seasonal:!0,surface:`land`,regions:[D(`sahara`,8,24,7,[2,6]),D(`egypt`,28,26,3,[3,5]),D(`sahel`,8,16,7,[11,3]),D(`arabia`,47,23,5,[5,8]),D(`iraq`,44,32,2,[5,8]),D(`turkmenistan`,60,40,3,[5,9]),D(`gobi`,105,42,5,[3,5]),D(`australia`,132,-25,5,[9,12])],radius:60,seconds:60,weight:3,closes:1,armySpeed:.5,groundsAir:!0},16:{key:`sea_ice`,seasonal:!0,surface:`sea`,regions:[D(`denmark`,11.5,55.7,1,[12,3]),D(`channel`,1.5,51,.6,[1,2]),D(`bosphorus`,28.7,40.8,.6,[1,2]),D(`azov`,36.5,45.2,.6,[12,3]),D(`great_lakes`,-82.6,42.6,1,[12,3]),D(`us_east_coast`,-73.5,41,.8,[1,2]),D(`yellow_sea`,121,38.6,1,[12,2]),D(`japan`,140.6,41.4,.8,[1,2]),D(`scotland`,-5.5,55.5,1,[1,2]),D(`magellan`,-70,-53.4,1,[6,9])],radius:36,seconds:120,weight:3,water:`ice`},17:{key:`coup`,surface:`land`,regions:[D(`sahel`,0,15,10),D(`central_america`,-87,14,3),D(`central_africa`,20,5,6)],radius:12,seconds:30,weight:1,revolt:!0},18:{key:`new_deposit`,surface:`land`,regions:[D(`siberia`,100,62,15),D(`canada`,-110,60,12),D(`australia`,130,-25,10),D(`brazil`,-55,-10,10),D(`sahara`,5,25,10),D(`alaska`,-150,64,5)],radius:40,seconds:180,weight:2,positive:!0,incomeLoss:-.3},19:{key:`locusts`,surface:`land`,regions:[D(`east_africa`,40,8,6),D(`sahel`,5,15,8),D(`middle_east`,45,25,6)],radius:80,seconds:90,weight:2,incomeLoss:.2,regenLoss:.15}},xt=Object.keys(bt).map(e=>Number(e));function St(e,t,n){let r=e.width(),i=e.height(),a=Math.floor(m(t)*r),o=Math.max(0,Math.min(i-1,Math.floor(f(n)*i)));return e.ref((a%r+r)%r,o)}function Ct(e,t){return Math.max(1,Math.round(t*e.width()/4120))}function wt(e,t,n){let{surface:r,radius:i}=bt[t];if(r===`any`||i===0)return!0;let a=r===`land`;if(e.isLand(n)===a)return!0;let o=Ct(e,i),s=Math.max(1,Math.round(o/16)),[c,l,u]=[e.x(n),e.y(n),e.width()];for(let t=Math.max(0,l-o);t<=l+o&&t<e.height();t+=s)for(let n=c-o;n<=c+o;n+=s)if(!((n-c)*(n-c)+(t-l)*(t-l)>o*o)&&e.isLand(e.ref((n%u+u)%u,t))===a)return!0;return!1}function Tt(e,t,n){let{tile:r,to:i,startAt:a,endAt:o}=t;if(i===void 0||n<=a)return r;if(n>=o)return i;let s=e.width(),c=e.x(i)-e.x(r);c>s/2?c-=s:c<-s/2&&(c+=s);let l=e.y(i)-e.y(r),u=(n-a)/(o-a),d=e.x(r)+Math.round(c*u);return e.ref((d%s+s)%s,e.y(r)+Math.round(l*u))}function Et(e,t,n,r){if(r<t.startAt||r>=t.endAt)return!1;if(t.radius===0)return!0;let i=Tt(e,t,r);if(e.euclideanDistSquared(i,n)>t.radius*t.radius)return!1;if(t.kind!==5)return!0;if(!e.isLand(n))return!1;let a=h(e),o=a.rank(a.cellOf(n));return o!==0&&o<=Dt}var Dt=3,Ot=5;function kt(e,t){let n=bt[t.kind].water;if(n===void 0)return[];let r=h(e),{width:i,height:a}=r,o=e.x(t.tile),s=e.y(t.tile),c=t.radius,l=[];for(let t=s-c>>1;t<=s+c>>1;t++)if(!(t<0||t>=a))for(let a=o-c>>1;a<=o+c>>1;a++){let u=(a%i+i)%i,d=a*2-o,f=t*2-s,p=c-Ot*(.5+.5*te(u>>1,t>>1));if(d*d+f*f>p*p)continue;let m=t*i+u;(n===`dry`?!r.isRiver(m):!At(e,u,t))||l.push(m)}return l}function At(e,t,n){for(let r=0;r<4;r++){let i=t*2+(r&1),a=n*2+(r>>1);if(e.isValidCoord(i,a)&&e.isWater(e.ref(i,a)))return!0}return!1}function jt(e,t,n,r){let i=1;for(let a of t){let t=bt[a.kind].armySpeed;t!==void 0&&Et(e,a,n,r)&&(i*=t)}return i}function O(e,t=0,n=0){let r=Math.imul(e|0,374761393)^Math.imul((t|0)+7989,668265263)^Math.imul((n|0)+23505,1103515245);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),((r^r>>>16)>>>0)/4294967296}function Mt(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=O(r,i,n)*(1-s)+O(r+1,i,n)*s,u=O(r,i+1,n)*(1-s)+O(r+1,i+1,n)*s;return l*(1-c)+u*c}var Nt=class{constructor(e,t){this.a=e,this.b=t,this.n=0}next(){return O(this.a,this.b,this.n++)}whole(e,t){return e+Math.floor(this.next()*(t-e+1))}pick(e){return e[Math.floor(this.next()*e.length)]}},Pt=.88,Ft=4,It={hurricane:[2.2,5],sea:[1.6,4]};function Lt(e){switch(e){case E.Hurricane:return`hurricane`;case E.SeaStorm:return`sea`;case E.Sandstorm:return`sand`;case E.SeaIce:case E.GreatCold:return`cold`;default:return null}}function Rt(e){return Lt(e)!==null||e===E.Flood||e===E.Drought||e===E.ForestFire}function zt(e,t){let n=Math.max(.1,e.over-e.strikes),r=Math.min(1,Math.max(0,(t-e.strikes)/n));return{x:e.x+(e.toX-e.x)*r,y:e.y+(e.toY-e.y)*r}}function Bt(e,t){let n=(t-e.announced)/Math.max(.1,e.strikes-e.announced),r=1-(t-e.over)/Ft,i=Math.min(1,Math.max(0,Math.min(n,r)));return i*i*(3-2*i)}function Vt(e,t){return t>=e.over+Ft}function Ht(e){if(e.kind===`smoke`)return[.86,-.51];let t=Math.hypot(e.toX-e.x,e.toY-e.y);return t<1?e.kind===`cold`?[.45,.89]:[.96,.28]:[(e.toX-e.x)/t,(e.toY-e.y)/t]}function Ut(e){return e.id*.618%1}function Wt(e,t){return e<t*.5146?1:-1}function Gt(e){let t=e.next()*Math.PI*2,n=.22+.4*e.next();return[Math.cos(t)*n,Math.sin(t)*n]}function Kt(e,t){let[n,r]=Ht(e),i=n<0?-e.turn:e.turn,a=t.next()*.75-.45,o=.16+.34*Math.min(1,Math.max(0,.64-a*.9)),s=Pt-(.75*a+(Ut(e)-.5)*.4)*a-o;return[n*s-r*i*a,r*s+n*i*a]}function qt(e,t,n){let r=It[e.kind];if(r===void 0)return[];let i=r[0]+new Nt(e.id,961).next()*(r[1]-r[0]),a=[];for(let r=Math.floor(t/i);r*i<=n;r++){let o=new Nt(e.id*7919+r,962),s=(r+o.next()*.8)*i;if(s<=t||s>n||Bt(e,s)<.6)continue;let c=zt(e,s),[l,u]=e.kind===`sea`?Kt(e,o):Gt(o);a.push({second:s,x:c.x+l*e.radius,y:c.y+u*e.radius,power:.6+.4*o.next(),shape:Math.floor(o.next()*64)})}return a}function Jt(e){return 40+8*Math.max(0,e-1)}var Yt=(()=>{let e=[];for(let t=-5;t<=5;t++)for(let n=-5;n<=5;n++){let r=n*n+t*t;r>0&&r<=25&&e.push(n,t,Math.ceil(Math.sqrt(r)))}return Int32Array.from(e)})();function Xt(e,t,n){let r=e.x(t),i=e.y(t),a=[],o=1/0,s=1/0,c=-1/0,l=-1/0;for(let t=-n;t<=n;t++)for(let u=-n;u<=n;u++){if(u*u+t*t>n*n)continue;let d=r+u,f=i+t;if(!e.isValidCoord(d,f))continue;let p=e.ref(d,f);e.isShore(p)&&(a.push(p),d<o&&(o=d),d>c&&(c=d),f<s&&(s=f),f>l&&(l=f))}if(a.length===0)return{tiles:new Int32Array,minX:r,minY:i,w:0,h:0,water:new Uint8Array};o=Math.max(0,o-5),s=Math.max(0,s-5),c=Math.min(e.width()-1,c+5),l=Math.min(e.height()-1,l+5);let u=c-o+1,d=l-s+1,f=new Uint8Array(u*d);for(let t=0;t<d;t++)for(let n=0;n<u;n++)e.isWater(e.ref(o+n,s+t))&&(f[t*u+n]=1);return{tiles:Int32Array.from(a),minX:o,minY:s,w:u,h:d,water:f}}var Zt=class{constructor(e,t,n){this.survey=t,this.owner=n,this.ringsMemo=null;let{tiles:r}=t;this.held=new Uint8Array(r.length);let i=0;for(let t=0;t<r.length;t++)e.ownerID(r[t])===n&&(this.held[t]=1,i++);this.coast=new Int32Array(2*i);for(let t=0,n=0;t<r.length;t++)this.held[t]!==0&&(this.coast[n++]=e.x(r[t]),this.coast[n++]=e.y(r[t]))}get rings(){return this.ringsMemo??=this.drawRings()}drawRings(){let{coast:e}=this,{minX:t,minY:n,w:r,h:i,water:a}=this.survey,o=new Uint8Array(r*i);for(let s=0;s<e.length;s+=2){let c=e[s],l=e[s+1];for(let e=0;e<Yt.length;e+=3){let s=c+Yt[e]-t,u=l+Yt[e+1]-n;if(s<0||u<0||s>=r||u>=i)continue;let d=u*r+s,f=o[d],p=Yt[e+2];a[d]===1&&(f===0||p<f)&&(o[d]=p)}}return o}isUpToDate(e,t){let{tiles:n,minX:r,minY:i,w:a,h:o}=this.survey,{held:s,owner:c}=this;if(t===void 0){for(let t=0;t<n.length;t++)if(e.ownerID(n[t])===c!=(s[t]===1))return!1;return!0}for(let l=0;l<t.length;l++){let u=t[l],d=e.x(u)-r,f=e.y(u)-i;if(d<0||f<0||d>=a||f>=o)continue;let p=Qt(n,u);if(!(p<0)&&e.ownerID(u)===c!=(s[p]===1))return!1}return!0}ringAt(e,t){let{minX:n,minY:r,w:i,h:a}=this.survey,o=e-n,s=t-r;return o<0||s<0||o>=i||s>=a?0:this.rings[s*i+o]}isNear(e,t,n){if(n<=0)return this.ringAt(e,t)!==0;let{minX:r,minY:i,w:a,h:o}=this.survey;if(e<r-n||t<i-n||e>=r+a+n||t>=i+o+n)return!1;let s=(5+n)**2,{coast:c}=this;for(let n=0;n<c.length;n+=2){let r=c[n]-e,i=c[n+1]-t;if(r*r+i*i<=s)return!0}return!1}isEmpty(){return this.coast.length===0}forEachShore(e){for(let t=0;t<this.coast.length;t+=2)e(this.coast[t],this.coast[t+1])}};function Qt(e,t){let n=0,r=e.length-1;for(;n<=r;){let i=n+r>>>1;if(e[i]===t)return i;e[i]<t?n=i+1:r=i-1}return-1}var $t=function(e){return e[e.Hostile=1]=`Hostile`,e[e.Mine=2]=`Mine`,e[e.Quiet=3]=`Quiet`,e}({}),en=2,k=3,A=38;function tn(e,t){let n=Math.imul(e,668265261)^Math.imul(t,374761393);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),(n^n>>>15)>>>0}var nn=class{constructor(e){this.map=e,this.zones=new Map,this.squares=new Map,this.work=new Uint8Array(A*A),this.across=Math.ceil(e.width()/32)}all(){return[...this.squares.values()]}set(e){let t=new Map(e.map(e=>[e.id,e])),n=new Set;for(let[e,r]of t){let t=this.zones.get(e);if(!(t!==void 0&&t.strip===r.strip&&t.side===r.side&&t.shore===r.shore)){if(t!==void 0&&t.strip.survey===r.strip.survey&&t.side===r.side&&t.shore!==!0&&r.shore!==!0){this.touchDifferences(t.strip,r.strip,n);continue}this.touch(r.strip,n),t!==void 0&&this.touch(t.strip,n)}}for(let[e,r]of this.zones)t.has(e)||this.touch(r.strip,n);this.zones=t;let r=[];for(let e of n){let t=e%this.across,n=Math.floor(e/this.across),i=this.fill(t,n);if(i===null){this.squares.delete(e)&&r.push({x:t,y:n,tiles:i});continue}let a={x:t,y:n,tiles:i};this.squares.set(e,a),r.push(a)}return r}touch(e,t){let{minX:n,minY:r,w:i,h:a}=e.survey;i>0&&this.touchBox(n,r,n+i-1,r+a-1,t)}touchDifferences(e,t,n){let{minX:r,minY:i,w:a}=t.survey,o=e.rings,s=t.rings;for(let e=0;e<s.length;e++){if(s[e]===o[e])continue;let t=r+e%a,c=i+Math.floor(e/a);this.touchBox(t,c,t,c,n)}}touchBox(e,t,n,r,i){let{map:a}=this,o=e=>Math.floor(Math.max(0,e-k)/32),s=(e,t)=>Math.floor(Math.min(t-1,e+k)/32),c=o(e),l=o(t),u=s(n,a.width()),d=s(r,a.height());for(let e=l;e<=d;e++)for(let t=c;t<=u;t++)i.add(e*this.across+t)}fill(e,t){let{work:n}=this,r=e*32-k,i=t*32-k;n.fill(0);let a=!1;for(let{side:e,strip:t,shore:o}of this.zones.values()){let{minX:s,minY:c,w:l,h:u}=t.survey,d=Math.max(r,s),f=Math.max(i,c),p=Math.min(r+A,s+l),m=Math.min(i+A,c+u);if(!(d>=p||f>=m)){for(let o=f;o<m;o++){let u=(o-c)*l+d-s,f=(o-i)*A+d-r;for(let r=d;r<p;r++,u++,f++){let r=t.rings[u];if(r===0)continue;a=!0;let i=n[f];i===0?n[f]=e<<4|r:n[f]=Math.min(i>>4,e)<<4|Math.min(i&7,r)}}o===!0&&t.forEachShore((t,o)=>{t<d||o<f||t>=p||o>=m||(a=!0,n[(o-i)*A+t-r]=e<<4|7)})}}if(!a)return null;this.markEdges(r,i);let o=new Uint8Array(1024),s=!1;for(let e=0;e<32;e++)for(let t=0;t<32;t++){let a=(e+k)*A+t+k,c=n[a];if(c===0)continue;s=!0;let l=(c&8)!=0&&this.isMoored(a,r,i);o[e*32+t]=l?c|64:c}return s?o:null}markEdges(e,t){let{work:n,map:r}=this,i=(i,a)=>n[a*A+i]===0&&r.isValidCoord(e+i,t+a)&&r.isWater(r.ref(e+i,t+a));for(let e=1;e<A-1;e++)for(let t=1;t<A-1;t++){let r=e*A+t,a=n[r];a===0||(a&7)==7||(i(t-1,e)||i(t+1,e)||i(t,e-1)||i(t,e+1))&&(n[r]=a|8)}}isMoored(e,t,n){let r=e%A,i=(e-r)/A,a=tn(t+r,n+i);for(let o=-2;o<=en;o++)for(let s=-2;s<=en;s++)if(this.work[e+o*A+s]&8&&tn(t+r+s,n+i+o)>a)return!1;return!0}},j=(e,t,n,r=0)=>({size:e,least:t,lift:n,medal:r}),rn={[fe]:j(.6,7,.1),[Ne]:j(.52,5.5,.1),[pe]:j(1.15,14,.1,1),[_e]:j(1.9,24,.08,1.3),[de]:j(.95,13,.05,1),[De]:j(.45,5.5,.9),[je]:j(.48,7,.9),[ye]:j(.95,13,.8,1),[oe]:j(.95,13,.8,1),[ve]:j(.75,13,1.3),[re]:j(1.1,18,1.1),[ue]:j(1.3,22,1),[be]:j(.55,10,.5),[Ae]:j(.6,11,.7),[se]:j(.5,7,1.2),[ce]:j(.5,4,.5),[Ce]:j(.36,6,1.5),[ke]:j(1,16,.08),TrainEngine:j(.42,5,.08),TrainCarriage:j(.42,5,.08),TrainCarriageLoaded:j(.42,5,.08)},an=v.unit.unitSize,on=[.95,.25],sn={[_e]:[.98,.36],[ye]:[.59,.97],[oe]:[.95,.97],[De]:[.92,.91],[je]:[.94,.78],[ve]:[.8,.41],[re]:[.94,.5],[ue]:[1,.59],[be]:[.91,.53],[Ae]:[.92,.42]};function cn(e,t){let n=rn[e];if(n===void 0)return{length:2,width:1};let r=Math.max(an*n.size,n.least/Math.max(t,1e-4)),[i,a]=sn[e]??on;return{length:r*i,width:r*a}}var ln=Math.PI*2;function un(e,t,n,r){if(t===n)return e??0;let i=t%r,a=n%r-i,o=(n-n%r)/r-(t-i)/r,s=Math.atan2(o,a);if(e===void 0)return s;let c=s-e;return c-=Math.round(c/ln)*ln,e+c*.45}function dn(e){let t=e/ln;return Math.round((t-Math.floor(t))*256)&255}var M=4095,fn=8192,N={OWNER_MASK:4095,FALLOUT_BIT:13,DEFENSE_BIT:14},pn=class extends Map{constructor(){super(),this.buildings=new Map,this.movers=new Map,this.kinds=new Map}set(e,t){let n=this.get(e);n!==void 0&&n.unitType!==t.unitType&&this.delete(e),super.set(e,t);let{unitType:r}=t;(Ee.has(r)?this.buildings:this.movers).set(e,t);let i=this.kinds.get(r);return i===void 0?this.kinds.set(r,new Map([[e,t]])):i.set(e,t),this}delete(e){let t=this.get(e);return t===void 0?!1:(this.buildings.delete(e),this.movers.delete(e),this.kinds.get(t.unitType)?.delete(e),super.delete(e))}clear(){super.clear(),this.buildings.clear(),this.movers.clear(),this.kinds.clear()}};function mn(e){return e instanceof pn?e.buildings.values():_n(e,e=>Ee.has(e.unitType))}function hn(e){return e instanceof pn?e.movers.values():_n(e,e=>!Ee.has(e.unitType))}function gn(e,t){return e instanceof pn?e.kinds.get(t)?.values()??[]:_n(e,e=>e.unitType===t)}function _n(e,t){return[...e.values()].filter(t)}var vn=[`#fffaf0`,`#ffeaa8`,`#ffc04d`,`#f5792c`,`#c23a2b`,`#6b2338`,`#3a2836`],yn=[`#d8c7ba`,`#ab9a9a`,`#7d6d78`,`#564a5a`,`#3a3040`],bn=[`#ecd8b0`,`#c8a677`,`#97744f`,`#654a39`,`#3b2b2a`],xn=[`#ffffff`,`#d2f4ff`,`#86d2ff`,`#4a8ae6`,`#3a4590`];function Sn(e){let t=parseInt(e.slice(1),16);return`vec3(${[t>>16&255,t>>8&255,t&255].map(e=>(e/255).toFixed(4)).join(`, `)})`}function Cn(e,t){let n=t.length;return`vec3 ${e}(float t) {\n  float i = clamp(floor(t * ${n}.0), 0.0, ${n-1}.0);\n`+t.slice(0,-1).map((e,t)=>`  if (i < ${t}.5) return ${Sn(e)};\n`).join(``)+`  return ${Sn(t[n-1])};\n}\n`}var wn=Cn(`fireStep`,vn)+Cn(`smokeStep`,yn)+Cn(`earthStep`,bn)+Cn(`iceStep`,xn);function Tn(e){return e.replace(`#include_ramp`,wn)}var P=function(e){return e[e.Sinks=0]=`Sinks`,e[e.Falls=1]=`Falls`,e[e.Dives=2]=`Dives`,e[e.Breaks=3]=`Breaks`,e[e.Leaves=4]=`Leaves`,e[e.Stays=5]=`Stays`,e}({}),En=.115,Dn=.205,On=1.6,kn=60;function An(e,t){let n=e.ending===1,r=(e.way??0)*(n?1-(1-t)**2:t);return{x:e.x+Math.cos(e.heading)*r,y:e.y+Math.sin(e.heading)*r}}var jn=class{constructor(e){this.nowS=e,this.live=[],this.count=0}get size(){return this.live.length}add(e){this.live.length>=kn&&this.live.shift(),this.live.push({wreck:e,born:this.nowS()+(e.delay??0),side:this.count++%2==0?1:-1})}clear(){this.live=[]}views(){if(this.live.length===0)return[];let e=this.nowS();return this.live=this.live.filter(t=>e<t.born+t.wreck.seconds),this.live.filter(t=>e>=t.born).map(({wreck:t,born:n,side:r})=>{let i=(e-n)/t.seconds,a=t.ending===1,o=An(t,i),s=a?r*On*Math.PI*2*i*i:0;return{type:t.type,ending:t.ending,owner:t.owner,x:o.x,y:o.y,turn:dn(t.heading+s),gone:Math.min(255,Math.floor(i*256))}})}},Mn=1.6;function Nn(e){let t=.5;for(;t*e<Mn&&t<64;)t*=2;return t}var Pn=.22,Fn=1.4,In=.6,F=function(e){return e[e.None=0]=`None`,e[e.Building=1]=`Building`,e[e.Outage=2]=`Outage`,e[e.Reloading=3]=`Reloading`,e[e.Demolition=4]=`Demolition`,e[e.PowerCut=5]=`PowerCut`,e[e.Closed=6]=`Closed`,e}({}),Ln=function(e){return e[e.Nothing=0]=`Nothing`,e[e.NoPower=1]=`NoPower`,e[e.Embargo=2]=`Embargo`,e[e.Levy=4]=`Levy`,e}({}),Rn=.999,zn=10,Bn=Math.round(Pn*zn),Vn=Math.round(Fn*zn),Hn=Math.round(In*zn);function Un(e,t,n,r=0){let i=(e,t)=>e+Math.max(0,Math.min(Rn,t));if(e.markedForDeletion!==!1)return i(4,(e.markedForDeletion-t)/n.deletionMarkDuration());if(e.underConstruction){let r=n.unitInfo(e.unitType).constructionDuration??50;return i(1,(t-(e.constructionStartTick??t))/r)}let a=e.disabledStart??null,o=e.disabledEnd??null;if(a!==null&&o!==null&&Gn(t,a,o))return r===1?5:i(2,(o-t)/Math.max(1,o-a));if(e.unitType===`Missile Silo`||e.unitType===`SAM Launcher`){let r=Kn(e,t,n);if(r<1)return i(3,r)}return(e.unitType===`Port`||e.unitType===`Airport`)&&r&2?6:e.unitType===`City`&&r&4?5:0}function Wn(e,t){return t<(e.disabledEnd??0)+Hn}function Gn(e,t,n){return e>=n+Hn||e<t+Bn?!1:e>=t+Vn&&e<n?!0:e%3!=0}function Kn(e,t,n){let r=e.missileTimerQueue;if(r.length===0)return 1;let i=e.unitType===`SAM Launcher`?n.SAMCooldown():n.SiloCooldown(),a=e.level-r.length;for(let e of r)a+=(t-e)/i;return a/e.level}var qn=[{key:`eiffel`,x:1953,y:486},{key:`colosseum`,x:2074,y:565},{key:`basil`,x:2354,y:406},{key:`pyramids`,x:2280,y:712},{key:`carthage`,x:2042,y:628},{key:`djenne`,x:1875,y:897},{key:`taj`,x:2813,y:741},{key:`wall`,x:3251,y:585},{key:`fuji`,x:3500,y:643},{key:`sydney`,x:3650,y:1457},{key:`liberty`,x:1074,y:578},{key:`chichen`,x:920,y:817},{key:`christ`,x:1438,y:1327}],Jn=1200;function Yn(e){return 20*Math.min(e,3)}var Xn=6;function Zn(e){let t=e.width()/4120;return qn.map(({x:n,y:r})=>{let i=Math.floor(n*t),a=Math.floor(r*t),o=null,s=1/0;for(let t=-6;t<=Xn;t++)for(let n=-6;n<=Xn;n++){let r=n*n+t*t;if(r>=s||!e.isValidCoord(i+n,a+t))continue;let c=e.ref(i+n,a+t);e.isLand(c)&&(o=c,s=r)}return o})}var I=3;function Qn(e,t,n){let r=t%n-e%n,i=(t-t%n)/n-(e-e%n)/n;return r===0?0:+(i===0)}function $n(e,t,n,r){let i=e%r,a=(e-i)/r,o=t%r,s=(t-o)/r,c=n%r,l=(n-c)/r,u=o-i,d=s-a,f=c-o,p=l-s;if(u===f&&d===p)return u===0?0:1;if(u===0&&f!==0||u!==0&&f===0){if(u===0&&f===1&&d===-1)return 5;if(u===0&&f===-1&&d===-1)return 4;if(u===0&&f===1&&d===1)return 3;if(u===0&&f===-1&&d===1||u===1&&f===0&&p===-1)return 2;if(u===-1&&f===0&&p===-1)return 3;if(u===1&&f===0&&p===1)return 4;if(u===-1&&f===0&&p===1)return 5}return 0}function er(e,t){if(e.length===0)return[];if(e.length===1)return[{ref:e[0],type:0}];let n=[];n.push({ref:e[0],type:Qn(e[0],e[1],t)});for(let r=1;r<e.length-1;r++)n.push({ref:e[r],type:$n(e[r-1],e[r],e[r+1],t)});let r=e.length-1;return n.push({ref:e[r],type:Qn(e[r],e[r-1],t)}),n}var tr=class{constructor(e,t,n=!1){this.resumes=n,this.anims=new Map,this.tileRefCount=new Map,this.railroadDirty=!1,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.revealedRailTiles=[],this.mapW=e,this.railroadState=new Uint8Array(e*t)}apply(e){let t=e.updates[u.RailroadConstructionEvent]??[];for(let e of t)this.addRailroad(e.id,e.tiles,this.resumes);this.resumes=!1;let n=e.updates[u.RailroadSnapEvent]??[];for(let e of n)this.removeRailroad(e.originalId),this.addRailroad(e.newId1,e.tiles1,!0),this.addRailroad(e.newId2,e.tiles2,!0);let r=e.updates[u.RailroadDestructionEvent]??[];for(let e of r)this.removeRailroad(e.id);this.tickAnimations()}get animating(){for(let e of this.anims.values())if(!e.complete)return!0;return!1}clearDirty(){this.railroadDirty=!1,this.dirtyRowMin=1/0,this.dirtyRowMax=-1}write(e,t){this.railroadState[e]=t;let n=Math.floor(e/this.mapW);n<this.dirtyRowMin&&(this.dirtyRowMin=n),n>this.dirtyRowMax&&(this.dirtyRowMax=n)}getRailroadTileRefs(e){let t=[];for(let n of e){let e=this.anims.get(n);if(e)for(let n of e.tiles)t.push(n.ref)}return t}getRailroads(){let e=new Map;for(let[t,n]of this.anims)e.set(t,n.tiles.map(e=>e.ref));return e}reset(){this.anims.clear(),this.tileRefCount.clear(),this.railroadState.fill(0),this.clearDirty()}addRailroad(e,t,n){let r=er(t,this.mapW),i={tiles:r,headIndex:n?r.length:0,tailIndex:n?0:r.length,complete:n};this.anims.set(e,i);for(let e of r)this.tileRefCount.set(e.ref,(this.tileRefCount.get(e.ref)??0)+1);if(n){for(let e of r)this.write(e.ref,e.type+1);this.railroadDirty=!0}}removeRailroad(e){let t=this.anims.get(e);if(t){for(let e of t.tiles){let t=(this.tileRefCount.get(e.ref)??1)-1;t<=0?(this.tileRefCount.delete(e.ref),this.write(e.ref,0)):this.tileRefCount.set(e.ref,t)}this.anims.delete(e),this.railroadDirty=!0}}tickAnimations(){this.revealedRailTiles.length=0;for(let e of this.anims.values())if(!e.complete)if(e.tailIndex-e.headIndex<=2*I){for(let t=e.headIndex;t<e.tailIndex;t++){let n=e.tiles[t];this.write(n.ref,n.type+1),this.revealedRailTiles.push(n.ref)}e.headIndex=e.tailIndex,e.complete=!0,this.railroadDirty=!0}else{for(let t=e.headIndex;t<e.headIndex+I;t++){let n=e.tiles[t];this.write(n.ref,n.type+1),this.revealedRailTiles.push(n.ref)}for(let t=e.tailIndex-I;t<e.tailIndex;t++){let n=e.tiles[t];this.write(n.ref,n.type+1),this.revealedRailTiles.push(n.ref)}e.headIndex+=I,e.tailIndex-=I,e.headIndex>=e.tailIndex&&(e.complete=!0),this.railroadDirty=!0}}},nr=2*Math.PI,rr=4,ir=8,ar=2,or=class{constructor(e){this.params=new Map,this.ribbonsById=new Map,this.ribbonList=[],this.mapW=e}setParams(e,t){this.params.set(e,{radius:t.radius,strands:Math.min(Math.max(Math.round(t.strands),1),8),rotationSpeed:t.rotationSpeed,colors:t.colors})}clearParams(e){this.params.delete(e)}getRibbons(){return this.ribbonList}reset(){this.ribbonsById.clear(),this.ribbonList.length=0}update(e,t){let n=!1;for(let t of this.ribbonsById.keys())e.has(t)||(this.ribbonsById.delete(t),n=!0);for(let r of t){let t=e.get(r);if(!t||!he.has(t.unitType)||t.unitType===`MIRV Warhead`)continue;let i=this.ribbonsById.get(r);if(!i){let e=this.params.get(t.ownerID);if(!e)continue;i=this.newRibbon(r,e,t.lastPos),this.ribbonsById.set(r,i),n=!0}t.lastPos!==i.lastPos&&this.advance(i,t.lastPos)}if(n){this.ribbonList.length=0;for(let e of this.ribbonsById.values())this.ribbonList.push(e)}}newRibbon(e,t,n){let r=Math.max(t.radius*rr,ir);return{id:e,radius:t.radius,strands:t.strands,twist:nr/r,rotationSpeed:t.rotationSpeed,colors:t.colors,headDist:0,sampleCount:0,samples:new Float32Array(256*5),lastPos:n,dirX:0,dirY:0,hasDir:!1}}advance(e,t){let n=this.mapW,r=e.lastPos%n,i=(e.lastPos-r)/n,a=t%n,o=(t-a)/n;e.lastPos=t;let s=a-r,c=o-i,l=Math.hypot(s,c);if(l===0)return;let u=s/l,d=c/l,f=e.hasDir?e.dirX:u,p=e.hasDir?e.dirY:d,m=e=>{let t=f+(u-f)*e,n=p+(d-p)*e,r=Math.hypot(t,n);return r<1e-6?[u,d]:[t/r,n/r]};if(e.sampleCount===0){let[t,n]=m(0);this.pushSample(e,r,i,-n,t,0)}let h=Math.ceil(l*ar);for(let t=1;t<=h;t++){let n=t/h,[a,o]=m(n);this.pushSample(e,r+s*n,i+c*n,-o,a,e.headDist+l*n)}e.dirX=u,e.dirY=d,e.hasDir=!0,e.headDist+=l}pushSample(e,t,n,r,i,a){let o=e.sampleCount*5;if(o+5>e.samples.length){let t=new Float32Array(e.samples.length*2);t.set(e.samples),e.samples=t}e.samples[o]=t,e.samples[o+1]=n,e.samples[o+2]=r,e.samples[o+3]=i,e.samples[o+4]=a,e.sampleCount++}},sr=32;function cr(e){return e.map(e=>i(e)).filter(e=>e.isValid()).slice(0,8).map(e=>{let{r:t,g:n,b:r}=e.toRgb();return[t/255,n/255,r/255]})}function lr(e,t){let n=cr(e.colors),r,i,a;e.type===`transition`?(r=1,i=e.frequency,a=0):e.type===`spiral`?(r=2,i=e.rotationSpeed,a=0):(r=0,i=e.colorSize,a=e.movementSpeed);let o=[n.length,r,i,a];for(let e=0;e<8;e++){let r=e*4,i=n[e];t[r]=i?i[0]:0,t[r+1]=i?i[1]:0,t[r+2]=i?i[2]:0,t[r+3]=o[e]??0}}var ur=b(),dr=150/255,fr=[...o,`structures`,`warship`,`train`,`railroad`];function pr(e,t,n,r){let i=n.toRgb(),a=t*4;e[a]=i.r/255,e[a+1]=i.g/255,e[a+2]=i.b/255,e[a+3]=dr;let o=r.toRgb(),s=ur*4+t*4;e[s]=o.r/255,e[s+1]=o.g/255,e[s+2]=o.b/255,e[s+3]=1}function mr(e,t,n,r){let i=n*4;if(e.fill(0,i,i+4),r?.patternData)try{let a=l(r.patternData,s);e[i]=1,e[i+1]=a.width,e[i+2]=a.height,e[i+3]=a.scale,t.set(a.bytes.slice(3),n*1024)}catch(e){console.warn(`Failed to decode territory pattern`,e)}}function hr(t,r,i){let a=r?.[i];if(!a)return;let o=n(t,i,a.name);if(!(!o||o.effectType!==i)&&!(!e(o)&&o.effectType!==`structures`&&o.effectType!==`warship`&&o.effectType!==`train`&&o.effectType!==`railroad`))return o.attributes}function gr(e,t,n,r){let i=n*8,a=!1;for(let n=0;n<8;n++){let o=((i+n)*ur+t)*4;for(let t=0;t<4;t++){let i=r===null?0:r[n*4+t];e[o+t]!==i&&(e[o+t]=i,a=!0)}}return a}var _r=new Float32Array(sr);function vr(e,t,n,r){let i=!1;return fr.forEach((a,o)=>{let s=n(a);if(a===`nukeTrail`){let e=s?.type===`spiral`?cr(s.colors):[];s?.type===`spiral`&&e.length>0?r.setNukeTrailSpiral(t,{radius:s.radius,strands:s.strands,rotationSpeed:s.rotationSpeed,colors:e}):r.clearNukeTrailSpiral(t)}let c=null;s!==void 0&&(lr(s,_r),c=_r),gr(e,t,o,c)&&(i=!0)}),i}var yr=i(`#767b82`),br=i(`#2e3237`),xr=61,Sr=47,Cr=.44,wr=-1;function Tr(e=xr,t=Sr){let n=20261222,r=Array.from({length:e*t},()=>(n=Math.imul(n,48271)+11>>>0,n/4294967296));for(let n=0;n<3;n++)r=r.map((n,i)=>{let a=i%e,o=Math.floor(i/e),s=0;for(let n=-1;n<=1;n++){let i=(o+n+t)%t*e;for(let t=-2;t<=2;t++)s+=r[i+(a+t+e)%e]}return s});let i=[...r].sort((e,t)=>t-e)[Math.floor(r.length*Cr)];return r.map(e=>e>i)}var Er=null;function Dr(e,t,n){if(Er===null){let e=new Uint8Array(Math.ceil(xr*Sr/8));Tr().forEach((t,n)=>{t&&(e[n>>3]|=1<<(n&7))}),Er=e}e.set([1,xr,Sr,wr],n*4),t.set(Er,n*(t.length/ur))}function Or(e,t,n){return t<=0?e:e+Math.floor(e*t*n/100)}var kr=new WeakMap;function Ar(e){let t=kr.get(e);return t===void 0&&(t=new jr(e),kr.set(e,t)),t}var jr=class{constructor(e){this.gl=e,this.bytes=0,this.peakBytes=0,this.sizes=new WeakMap,this.wrap()}reset(){this.bytes=0,this.sizes=new WeakMap}set(e,t,n){if(e===null)return;let r=this.sizes.get(e);r===void 0&&(r=new Map,this.sizes.set(e,r)),this.bytes+=n-(r.get(t)??0),r.set(t,n),this.bytes>this.peakBytes&&(this.peakBytes=this.bytes)}release(e){if(e===null)return;let t=this.sizes.get(e);if(t!==void 0){for(let e of t.values())this.bytes-=e;this.sizes.delete(e)}}boundTexture(e){let t=this.gl,n=e===t.TEXTURE_2D?t.TEXTURE_BINDING_2D:e===t.TEXTURE_2D_ARRAY?t.TEXTURE_BINDING_2D_ARRAY:e===t.TEXTURE_3D?t.TEXTURE_BINDING_3D:e>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z?t.TEXTURE_BINDING_CUBE_MAP:null;return n===null?null:t.getParameter(n)}boundBuffer(e){let t=this.gl,n=e===t.ARRAY_BUFFER?t.ARRAY_BUFFER_BINDING:e===t.ELEMENT_ARRAY_BUFFER?t.ELEMENT_ARRAY_BUFFER_BINDING:e===t.UNIFORM_BUFFER?t.UNIFORM_BUFFER_BINDING:e===t.PIXEL_PACK_BUFFER?t.PIXEL_PACK_BUFFER_BINDING:e===t.PIXEL_UNPACK_BUFFER?t.PIXEL_UNPACK_BUFFER_BINDING:null;return n===null?null:t.getParameter(n)}wrap(){let e=this.gl,t=(t,n)=>{let r=e[t];typeof r==`function`&&(e[t]=(...t)=>{let i=r.apply(e,t);try{n(...t)}catch{}return i})};t(`texImage2D`,(t,n,...r)=>{let i=r[0],a,o,s;if(r.length>=6)a=r[1],o=r[2],s=r[5];else{let e=r[3];a=Nr(e?.naturalWidth,e?.videoWidth,e?.width),o=Nr(e?.naturalHeight,e?.videoHeight,e?.height),s=r[2]}this.set(this.boundTexture(t),`${t}:${n}`,a*o*L(e,i,s))}),t(`texImage3D`,(t,n,r,i,a,o,s,c,l)=>{this.set(this.boundTexture(t),`${t}:${n}`,i*a*o*L(e,r,l))}),t(`texStorage2D`,(t,n,r,i,a)=>{let o=0;for(let t=0;t<n;t++)o+=Math.max(1,i>>t)*Math.max(1,a>>t)*L(e,r);this.set(this.boundTexture(t),`${t}:storage`,o)}),t(`texStorage3D`,(t,n,r,i,a,o)=>{let s=0;for(let t=0;t<n;t++)s+=Math.max(1,i>>t)*Math.max(1,a>>t)*o*L(e,r);this.set(this.boundTexture(t),`${t}:storage`,s)}),t(`deleteTexture`,e=>this.release(e)),t(`bufferData`,(e,t)=>{let n=typeof t==`number`?t:t?.byteLength??0;this.set(this.boundBuffer(e),`data`,n)}),t(`deleteBuffer`,e=>this.release(e));let n=(t,n,r,i=1)=>{this.set(e.getParameter(e.RENDERBUFFER_BINDING),`storage`,n*r*Math.max(1,i)*L(e,t))};t(`renderbufferStorage`,(e,t,r,i)=>n(t,r,i)),t(`renderbufferStorageMultisample`,(e,t,r,i,a)=>n(r,i,a,t)),t(`deleteRenderbuffer`,e=>this.release(e))}};function L(e,t,n){switch(t){case e.ALPHA:case e.LUMINANCE:return Mr(e,n);case e.LUMINANCE_ALPHA:return 2*Mr(e,n);case e.RGB:return 3*Mr(e,n);case e.RGBA:return 4*Mr(e,n);case e.R8:case e.R8UI:case e.R8I:return 1;case e.RG8:case e.RG8UI:case e.RG8I:case e.R16F:case e.R16UI:case e.R16I:case e.DEPTH_COMPONENT16:return 2;case e.RGB8:return 3;case e.RGB16F:return 6;case e.RG32F:case e.RG32UI:case e.RG32I:case e.RGBA16F:case e.RGBA16UI:case e.RGBA16I:case e.DEPTH32F_STENCIL8:return 8;case e.RGB32F:return 12;case e.RGBA32F:case e.RGBA32UI:case e.RGBA32I:return 16;default:return 4}}function Mr(e,t){switch(t){case e.FLOAT:return 4;case e.HALF_FLOAT:case e.UNSIGNED_SHORT:return 2;default:return 1}}function Nr(...e){return e.find(e=>e!==void 0&&e>0)??0}var Pr=b(),Fr=/swiftshader|llvmpipe|software/i,Ir=/caused context loss and was blocked/i;function Lr(e,t){let n=``,r=e=>{n=e.statusMessage??``};e.addEventListener(`webglcontextcreationerror`,r);try{return{gl:e.getContext(`webgl2`,t),statusMessage:n}}finally{e.removeEventListener(`webglcontextcreationerror`,r)}}function Rr(e,t={}){let{gl:n,statusMessage:r}=Lr(e,{...t,failIfMajorPerformanceCaveat:!0});if(n){let e=Je(n);if(Fr.test(e))return{gl:null,status:`software`,renderer:e,statusMessage:``};let t=Number(n.getParameter(n.MAX_TEXTURE_SIZE));return Ar(n),t<Pr?{gl:n,status:`limited`,renderer:e,maxTextureSize:t}:{gl:n,status:`ok`,renderer:e}}let{gl:i,statusMessage:a}=Lr(document.createElement(`canvas`),{}),o=r||a;return i?{gl:null,status:`software`,renderer:Je(i),statusMessage:o}:{gl:null,status:Ir.test(o)?`blocked`:`unsupported`,renderer:``,statusMessage:o}}var zr=class extends Error{constructor(e,t,n=``){super(`WebGL2 unavailable: ${e}`),this.glStatus=e,this.renderer=t,this.statusMessage=n,this.name=`GLUnavailableError`}};function Br(e){let{status:t,renderer:n,maxTextureSize:i,statusMessage:a}=e;window.gtag?.(`event`,`gl_init`,{status:t,renderer:t===`ok`?``:n,...i!==void 0&&{max_texture_size:i}}),r(`gl_init`,{status:t,renderer:n,...i!==void 0&&{maxTextureSize:String(i)},...a&&{statusMessage:a}})}function Vr(e){document.querySelector(`webgl-gate`)||c(async()=>{let{WebGLGate:e}=await import(`./WebGLGate-xdB5ngol.js`);return{WebGLGate:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url).then(({WebGLGate:t})=>{if(document.querySelector(`webgl-gate`))return;let n=new t;n.status=e,document.body.appendChild(n)})}var Hr=1;function Ur(){return Hr}function Wr(e){Hr=e}function R(){return Math.min(window.devicePixelRatio||2,2)}function Gr(){return R()*Hr}var Kr=.2,qr=20,Jr=.7,Yr=3,Xr=class{constructor(e,t){this.canvasW=1,this.canvasH=1,this.mat=new Float32Array(9),this.dirty=!0,this.needsInitialFit=!0,this.mapW=e,this.mapH=t,this.offsetX=e/2,this.offsetY=t/2,this.zoom=1}resize(e,t){let n=Gr();this.canvasW=Math.round(e*n),this.canvasH=Math.round(t*n),this.needsInitialFit&&this.fitMap(),this.dirty=!0}get minZoom(){let e=Math.min(this.canvasW/this.mapW,this.canvasH/this.mapH)*.9;return Math.min(Kr,e)}fitMap(){this.offsetX=this.mapW/2,this.offsetY=this.mapH/2;let e=this.canvasW/this.mapW,t=this.canvasH/this.mapH;this.zoom=Math.min(e,t)*.9,this.dirty=!0,this.needsInitialFit=!1}focusBBox(e,t,n,r,i=1.4){this.offsetX=(e+n+1)/2,this.offsetY=(t+r+1)/2;let a=n-e+1,o=r-t+1,s=this.canvasW/a,c=this.canvasH/o;this.zoom=Math.max(Jr,Math.min(Yr,Math.min(s,c)/i)),this.clampOffset(),this.dirty=!0}panTo(e,t){this.offsetX=e,this.offsetY=t,this.clampOffset(),this.dirty=!0}panBy(e,t){this.offsetX+=e,this.offsetY+=t,this.clampOffset(),this.dirty=!0}setCameraState(e,t,n){this.offsetX=e,this.offsetY=t,this.zoom=n,this.needsInitialFit=!1,this.dirty=!0}zoomBy(e){this.zoom=Math.max(this.minZoom,Math.min(qr,this.zoom*e)),this.clampOffset(),this.dirty=!0}zoomTo(e){this.zoom=Math.max(this.minZoom,Math.min(qr,e)),this.clampOffset(),this.dirty=!0}zoomAtScreen(e,t,n){let r=this.screenToWorld(t,n);this.zoom=Math.max(this.minZoom,Math.min(qr,this.zoom*e));let i=this.screenToWorld(t,n);this.offsetX+=r.x-i.x,this.offsetY+=r.y-i.y,this.clampOffset(),this.dirty=!0}getMatrix(){if(this.dirty){let e=this.zoom*2/this.canvasW,t=this.zoom*-2/this.canvasH,n=-this.offsetX*e,r=-this.offsetY*t,i=this.mat;i[0]=e,i[1]=0,i[2]=0,i[3]=0,i[4]=t,i[5]=0,i[6]=n,i[7]=r,i[8]=1,this.dirty=!1}return this.mat}screenToWorld(e,t){let n=Gr(),r=e*n/this.canvasW*2-1,i=-(t*n/this.canvasH*2-1),a=this.zoom*2/this.canvasW,o=this.zoom*-2/this.canvasH;return{x:(r- -this.offsetX*a)/a,y:(i- -this.offsetY*o)/o}}worldToScreen(e,t){let n=Gr();return{x:this.zoom*(e-this.offsetX)/n+this.canvasW/(2*n),y:this.zoom*(t-this.offsetY)/n+this.canvasH/(2*n)}}getWorldBounds(e=0,t){let n=this.canvasW/(2*this.zoom)+e,r=this.canvasH/(2*this.zoom)+e,i=Math.max(0,Math.floor(this.offsetX-n)),a=Math.max(0,Math.floor(this.offsetY-r)),o=Math.min(this.mapW,Math.ceil(this.offsetX+n)),s=Math.min(this.mapH,Math.ceil(this.offsetY+r));return t?(t.minX=i,t.minY=a,t.maxX=o,t.maxY=s,t):{minX:i,minY:a,maxX:o,maxY:s}}clampOffset(){let e=this.canvasW/(2*this.zoom),t=this.canvasH/(2*this.zoom);this.offsetX=Math.max(-e,Math.min(this.mapW+e,this.offsetX)),this.offsetY=Math.max(-t,Math.min(this.mapH+t,this.offsetY))}},Zr=b()-1,Qr=32,$r=7,ei=26,ti=44,ni=100,ri=[[-1.6,.84],[3.4,.92],[-6.2,.95],[7.6,1]],ii=[[0,.92],[-7,.99]],ai=14;function oi(e){let t=e.length;return e.map((n,r)=>n+.6*(e[(r+1)%t]+e[(r+t-1)%t])+.3*(e[(r+2)%t]+e[(r+t-2)%t]))}function si(e){let t=0;for(let n=1;n<e.length;n++)e[n]>e[t]&&(t=n);return t}var ci=e=>e/Qr*Math.PI*2;function li(e,t,n,r){let[i,a]=[Math.cos(r),Math.sin(r)],o=r=>e.isLand(Math.round(t+i*r),Math.round(n+a*r)),s=1;for(;s<=$r&&o(s);)s++;if(s>$r)return 0;let c=s;for(;c<ti&&!o(c);)c++;return c-s}function ui(e,t,n,r){let i=Array.from({length:Qr},(e,t)=>t),a=i.map(r=>li(e,t,n,ci(r))),o=si(oi(a).map((e,t)=>a[t]<ei?0:e));if(a[o]>=ei){let r=ri.flatMap(([r,i])=>{let a=di(e,t,n,ci(o),r,i);return a===null?[]:[a]});if(r.length>0)return{by:`sea`,ways:r}}let s=ci(si(oi(i.map(i=>{let a=0;for(let o=3;o<60;o+=3){let s=[Math.cos(ci(i))*o+t,Math.sin(ci(i))*o+n];e.ownerAt(Math.round(s[0]),Math.round(s[1]))!==r&&a++}return a})))),[c,l]=[Math.cos(s),Math.sin(s)];return{by:`air`,ways:ii.map(([e,r])=>({fromX:t+c*ni-l*e,fromY:n+l*ni+c*e,toX:t-l*e*.55,toY:n+c*e*.55,lands:100*r}))}}function di(e,t,n,r,i,a){let[o,s]=[Math.cos(r),Math.sin(r)],c=e=>[t+o*e-s*i,n+s*e+o*i],l=t=>{let[n,r]=c(t);return!e.isLand(Math.round(n),Math.round(r))},u=-7;for(;u<$r*2&&!l(u);)u+=.5;let d=u;for(let e=u;e<ti;e++)l(e)||(d=e+1);if(d>$r*2)return null;let[f,p]=c(ti),[m,h]=c(d);return{fromX:f,fromY:p,toX:m,toY:h,lands:100*a}}var fi=class{constructor(e,t){this.ground=e,this.mapW=t,this.live=[],this.landed=new Set,this.tick=-1/0}forget(){this.live=[]}set(e){let t=new Map(this.live.map(e=>[e.visual.id,e.convoy]));this.live=e.filter(e=>e.kind===`mercenaries`&&e.tile!==null&&e.endedTick===null).map(e=>{let n=e.tile%this.mapW,r=Math.floor(e.tile/this.mapW);return{visual:e,convoy:t.get(e.id)??ui(this.ground,n,r,e.target)}}),this.live.length===0&&this.landed.clear()}at(e){let t=[],n=[],r=this.tick;this.tick=e;for(let{visual:i,convoy:a}of this.live){let o=e-i.startTick;o<0||o>105||a.ways.forEach((s,c)=>{let l=this.unitOf(i.id,c,a.by,s,o);if(o<s.lands){t.push({unit:l,there:Math.min(1,(o+1)/ai)});return}this.landed.has(l.id)||(this.landed.add(l.id),!(e-r>5||r>e)&&n.push({unitID:l.id,unitType:l.unitType,pos:l.pos,reachedTarget:!0,ownerSmallID:Zr,heading:Math.atan2(s.toY-s.fromY,s.toX-s.fromX)}))})}return{guests:t,landed:n}}unitOf(e,t,n,r,i){let a=e=>{let t=Math.min(1,Math.max(0,e/r.lands)),n=Math.round(r.fromX+(r.toX-r.fromX)*t),i=Math.round(r.fromY+(r.toY-r.fromY)*t);return Math.max(0,i)*this.mapW+Math.max(0,n)};return{id:-(e*8+t+1),unitType:n===`sea`?fe:oe,ownerID:Zr,lastOwnerID:null,pos:a(i),lastPos:a(i-1),isActive:!0,reachedTarget:!1,retreating:!1,targetable:!0,waitTicks:0,markedForDeletion:!1,health:null,underConstruction:!1,targetUnitId:null,targetTile:null,troops:0,missileTimerQueue:[],level:1,veterancy:0,hasTrainStation:!1,trainType:null,loaded:null,constructionStartTick:null,samUpgradeStartTick:null,samUpgradeStartRange:null,samUpgradeTargetLevel:null,samUpgradeDuration:null}}};function pi(e,t){let n=Or(t.unitInfo(e.unitType).maxHealth??1,e.veterancy,t.warshipVeterancyHealthBonus());return Math.min(1,(e.health??n)/n)}function mi(e){return e>=.88?0:e>=.6?1:e>=.3?2:3}var hi=`#version 300 es
precision highp float;

// SovNation: whether a square of SHORE_SQUARE tiles holds any land near water
// (shores.frag.glsl). The coastal ramparts are drawn on those
// squares only (coastal-wall.vert.glsl).

uniform sampler2D uShores;

out vec4 fragColor;

void main() {
  ivec2 from = ivec2(gl_FragCoord.xy) * SHORE_SQUARE;
  ivec2 to = min(from + SHORE_SQUARE, textureSize(uShores, 0));
  for (int y = from.y; y < to.y; y++) {
    for (int x = from.x; x < to.x; x++) {
      if (texelFetch(uShores, ivec2(x, y), 0).r > 0.25) {
        fragColor = vec4(1.0);
        return;
      }
    }
  }
  fragColor = vec4(0.0);
}
`,gi=`#version 300 es
precision highp float;

// Whether each tile is land within two tiles of water, for the coastal
// ramparts (coastal-wall.frag.glsl), which stand nowhere else: 1 by the sea
// or a lake, 0.5 along a river. Worked out once per tile (R8), and again only
// where the land changes.

uniform sampler2D uTerrain; // alpha = kind/height tag (ColorUtils.ts)

out vec4 fragColor;

const float TAG_DEEP = 32.0;
const float TAG_SHORE = 64.0;
const float TAG_LAND = 128.0;
// How far from its banks the middle of a river is at most, tiles.
const float NARROW = 3.0;

float tagAt(ivec2 t) {
  ivec2 size = textureSize(uTerrain, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) return 255.0;
  return floor(texelFetch(uTerrain, t, 0).a * 255.0 + 0.5);
}

bool isWaterAt(ivec2 t) { return tagAt(t) < TAG_LAND; }

/** Any water one or two tiles away straight, or one tile away diagonally. */
bool nearShore(ivec2 t) {
  for (int k = 1; k <= 2; k++) {
    if (
      isWaterAt(t + ivec2(-k, 0)) || isWaterAt(t + ivec2(k, 0)) ||
      isWaterAt(t + ivec2(0, -k)) || isWaterAt(t + ivec2(0, k))
    ) return true;
  }
  return
    isWaterAt(t + ivec2(-1, -1)) || isWaterAt(t + ivec2(1, 1)) ||
    isWaterAt(t + ivec2(1, -1)) || isWaterAt(t + ivec2(-1, 1));
}

/** Water too far from any bank to be a river's. */
bool nearSea(ivec2 t) {
  for (int j = -6; j <= 6; j++) {
    for (int i = -6; i <= 6; i++) {
      float tag = tagAt(t + ivec2(i, j));
      if (tag >= TAG_DEEP + NARROW && tag < TAG_SHORE) return true;
    }
  }
  return false;
}

void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  float shore = 0.0;
  if (!isWaterAt(t) && nearShore(t)) shore = nearSea(t) ? 1.0 : 0.5;
  fragColor = vec4(shore, 0.0, 0.0, 1.0);
}
`,_i=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;

// The map: the painted world (paint.frag.glsl), and what moves on it, all in
// pixels of a tile or half a one. The sea has wind, crests and glints of sun,
// waves that break on the coast, rivers that run and ice that comes and goes
// with the season; the land has its snow and its autumn. Every step is a few
// frames a second, like pixel art, and fades out when it is too small to see.

uniform sampler2D uTerrain; // alpha = kind and height (ColorUtils.ts)
uniform sampler2D uPaint;   // the world as painted, alpha = land and its peaks, river
uniform sampler2D uNoise;   // RGBA8, four soft noises that tile, 64 x 64
uniform usampler2D uTiles;  // R16UI, owner in the low bits
uniform float uTime;        // seconds
uniform float uZoom;        // screen pixels per tile
uniform float uLively;      // 0 when nothing on the sea may move
uniform float uPlain;       // 1 for shades only
// The first temperate row and the one after the last: no farm stands beyond.
uniform vec2 uTemperateRows;
// The ice that was broken (BrokenIce.ts): R8, a texel to 2 x 2 tiles.
uniform sampler2D uBroken;
uniform float uCracked;             // 1 once some was: until then nothing is read
uniform vec4 uOpenings[OPENINGS];   // holes that open: middle, how far, how far at last

#include_season

in vec2 vUV;
out vec4 fragColor;

const float TAG_DEEP = 32.0;
const float TAG_SHORE = 64.0;

float hash(ivec2 p) {
  uvec2 q = uvec2(p + 65536);
  uint h = q.x * 0x9E3779B1u + q.y * 0x85EBCA77u;
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  return float((h ^ (h >> 12)) >> 8) / 16777216.0;
}

float luma(vec3 c) { return dot(c, vec3(0.3, 0.55, 0.15)); }

// How high a peak has to be (paint.frag.glsl) to be white now.
float peakLine(float north) { return mix(0.88, 0.52, winterAt(north)); }

// The edge of the snow wanders: the engine's can be a straight line across a
// whole continent. Read from land only, water has a frost of its own.
float snowFrostAt(ivec2 t) {
  vec4 far = texture(uNoise, vec2(t) / 157.0), near = texture(uNoise, vec2(t) / 41.0);
  ivec2 at = t + ivec2((far.ag - 0.5) * vec2(30.0, 44.0) + (near.ga - 0.5) * 14.0);
  at = clamp(at, ivec2(0), textureSize(uPaint, 0) - 1);
  return frostAt(texelFetch(uPaint, at, 0).a > 0.5 ? at : t);
}

// \`held\`: under a country's colour the light and the shade are wanted, and only
// a trace of what grows there. Snow is a veil that thickens slowly behind its
// ragged edge: a clean line between light and dark would read as an army. Where
// it lies is where armies are slowed (\`frost\`); the white of the peaks (\`peak\`)
// is for the eye only, and lets the rock show.
vec3 landscape(vec3 c, float peak, float frost, float north, ivec2 t, float row, bool held) {
  float l = luma(c);
  // Autumn: broad leaves turn, one grove after another.
  float turning = turningAt(north);
  if (turning > 0.0 && c.g > c.r && c.g > c.b * 1.25) {
    vec4 grove = texture(uNoise, vec2(t) / 71.0);
    if (grove.a * 0.8 + 0.2 * hash(t) < turning * 0.62) {
      c = l * (grove.g > 0.56 ? vec3(1.38, 0.82, 0.52) : vec3(1.34, 1.04, 0.54));
    }
  }
  float line = peakLine(north);
  float depth = depthOf(uSnow, snowFrostAt(t), row);
  if (held) {
    c = (mix(c, vec3(luma(c)), 0.74) * 1.2 - 0.165) * vec3(1.02, 1.0, 0.88);
    // The shade of the mountains is held back: what is dark on a country's
    // land is its army.
    c += max(0.0, 0.31 - luma(c)) * 0.65;
    float veil = 0.7 * smoothstep(line - 0.02, line + 0.13, peak);
    if (depth >= 0.0) veil = max(veil, 0.36 + 0.54 * smoothstep(0.0, 34.0, depth));
    if (veil > 0.0) c = mix(c, vec3(0.62, 0.66, 0.74) + (l - 0.45) * 1.1, veil);
    // Drifts, so that it is snow and not only a paler colour.
    if (depth >= 0.0 && uZoom > 1.5) {
      float drift = texture(uNoise, vec2(t) / 43.0).a;
      if (hash(t + 5) < 0.05 + 0.42 * smoothstep(0.5, 0.72, drift)) {
        c = mix(c, vec3(0.97, 0.98, 1.0), 0.62);
      }
    }
  } else if (depth >= 0.0 || peak > line) {
    vec3 snow = vec3(0.83, 0.88, 0.95) + (l - 0.5) * vec3(0.62, 0.55, 0.42);
    float veil = depth >= 5.0 ? 0.92 : depth >= 0.0 ? 0.62 : peak > line + 0.035 ? 0.8 : 0.5;
    c = mix(c, min(snow, vec3(1.0)), veil);
  }
  // Frozen for good: a cold glaze and frost in lines, so that the land that
  // armies avoid can be told at a glance.
  if (uPolar > 0.5 && (uForever < 0.0
      ? row < uTemperateRows.x || row >= uTemperateRows.y
      : frost <= uForever)) {
    c = mix(c, vec3(0.84, 0.9, 1.0), 0.28);
    if ((t.x + t.y) % 9 == 0) c = mix(c, vec3(0.55, 0.7, 0.92), 0.26);
  }
  return c;
}

// How open the ice is there, 0..1: its edge is where it passes RIM.
const float RIM = 0.3;

float openAt(vec2 at) {
  if (uCracked < 0.5) return 0.0;
  float open = texture(uBroken, at * 0.5 / vec2(textureSize(uBroken, 0))).r;
  if (open <= 0.0) return 0.0;
  for (int i = 0; i < OPENINGS; i++) {
    vec4 hole = uOpenings[i];
    float d = distance(at, hole.xy);
    if (d < hole.w && d > hole.z) return 0.0;
  }
  return open;
}

// The middle of a cell's floe, in cells.
vec2 floeOf(ivec2 n) { return vec2(n) + 0.15 + 0.7 * vec2(hash(n), hash(n + 97)); }

// The sea in a hole: dark after all that white, with what is left of the ice
// afloat, thick along the rim and rare in the middle, rocking on its own spot.
vec3 brash(vec3 c, vec2 at) {
  float round_ = 0.0;
  for (int i = 0; i < 4; i++) {
    float side = i < 2 ? 5.0 : -5.0;
    round_ += min(openAt(at + ((i & 1) == 0 ? vec2(side, 0.0) : vec2(0.0, side))) / RIM, 1.0);
  }
  // The current gathers it: whole stretches of open water, then a drift.
  float drift = texture(uNoise, at / 73.0).g * 0.6 + texture(uNoise, at / 31.0).b * 0.4;
  float thick = mix(0.8, 0.5 * smoothstep(0.5, 0.68, drift), round_ * 0.25);
  c *= vec3(0.68, 0.76, 0.84);
  float ft = floor(uTime * 6.0) / 6.0;
  vec2 p = at / 4.0;
  ivec2 i = ivec2(floor(p));
  bool shade = false;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      ivec2 n = i + ivec2(x, y);
      float r1 = hash(n + 211);
      if (r1 > thick) continue;
      float r2 = hash(n + 53);
      float beat = ft * (0.35 + 0.3 * r2) + r1 * 40.0;
      vec2 mid = vec2(n) + 0.5 + 0.24 * vec2(sin(beat), cos(beat * 0.8 + r2 * 9.0));
      // A chip of ice: four or five uneven sides.
      vec2 d = p - mid;
      float turn = r2 * 6.28;
      vec2 q = vec2(d.x * cos(turn) + d.y * sin(turn), d.y * cos(turn) - d.x * sin(turn));
      q.x *= 0.7 + 0.5 * r2;
      // Most are small, a few are slabs.
      float r3 = hash(n + 7);
      float wide = 0.12 + 0.32 * r3 * r3;
      float far = max(max(abs(q.x), abs(q.y)), dot(abs(q), vec2(0.72)));
      if (far < wide) {
        bool low = d.x + d.y > wide * 0.75;
        return vec3(0.86, 0.93, 0.98) * (low ? 0.78 : 0.95 + 0.05 * r2);
      }
      if (far < wide + 0.13 && d.x + d.y > 0.0) shade = true;
    }
  }
  return shade ? c * 0.72 : c;
}

// Water that is ice for the engine too.
bool stopsShips(ivec2 at) {
  at = clamp(at, ivec2(0), textureSize(uPaint, 0) - 1);
  return texelFetch(uPaint, at, 0).a < 0.25 && iceAt(at, float(at.y)) >= 0.0;
}

// Share of the floes that are there: where the ice begins, and beside it.
const float PACKED = 0.82;
const float DRIFTING = 0.3;

// Broken ice: the colder, the closer the floes. \`loose\`: open water beside the
// ice. \`open\`: a bomb or a ship made a hole there, the sea is seen.
vec3 ice(vec3 c, vec2 at, float much, float north, bool loose, out bool open) {
  open = false;
  if (uZoom < 2.6) {
    // From afar a white veil, with leads of open water in it. Laid as on the
    // ball of the Earth, or the globe would show it in petals round the pole.
    if (uCracked > 0.5) {
      vec2 sway = texture(uNoise, at / 29.0).rg - 0.5;
      if (openAt(at + sway * 5.0) > RIM) {
        open = true;
        bool chip = hash(ivec2(floor(at)) + 3) < 0.1;
        return chip ? mix(c, vec3(0.74, 0.83, 0.9), 0.7) : c * vec3(0.72, 0.8, 0.87);
      }
    }
    float lon = at.x / float(textureSize(uTerrain, 0).x) * 6.28318;
    vec2 cap = vec2(cos(lon), sin(lon)) * (90.0 - abs(north)) * 11.4 + 700.0;
    float lead = texture(uNoise, cap / 131.0).g * 1.2 + texture(uNoise, cap / 67.0).b * 0.8;
    float veil = smoothstep(0.5, 1.0, much * 1.5 + 0.3 - lead * 0.55);
    return mix(c, vec3(0.74, 0.83, 0.9), floor(veil * 3.0 + 0.5) / 3.0 * 0.84);
  }
  vec2 p = at / 7.0;
  ivec2 i = ivec2(floor(p));
  float best = 9.0, next = 9.0;
  ivec2 mine = i;
  vec2 to = vec2(0.0);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      ivec2 n = i + ivec2(x, y);
      vec2 d = floeOf(n) - p;
      float far = dot(d, d);
      if (far < best) { next = best; best = far; mine = n; to = d; }
      else if (far < next) next = far;
    }
  }
  float gap = sqrt(next) - sqrt(best);
  bool cracked = false;
  if (uCracked > 0.5) {
    // The ice breaks along its floes: a floe whose middle is gone is gone
    // whole. A ship too narrow for that cuts its way through them.
    vec2 torn = texture(uNoise, at / 11.0).ba - 0.5;
    if (max(openAt(floeOf(mine) * 7.0), openAt(at + torn * 2.2)) > RIM) {
      open = true;
      return brash(c, at);
    }
    // Cracks run into what still holds, along its folds.
    if (gap < 0.075) {
      for (int k = 0; k < 4 && !cracked; k++) {
        float side = (k < 2 ? 1.0 : -1.0) * (3.0 + 9.0 * hash(mine + 61));
        cracked = openAt(at + ((k & 1) == 0 ? vec2(side, 0.0) : vec2(0.0, side))) > 0.0;
      }
    }
  }
  // The ice ends with its floes, whole ones, not with the climate's squares.
  if (loose && stopsShips(ivec2(floeOf(mine) * 7.0))) much = PACKED;
  float here = hash(mine + 31);
  if (here > much) return c;
  // Loose floes have water between them, packed ones a fold of snow.
  bool packed = here < much * 1.6 - 0.75;
  if (cracked) return c * vec3(0.72, 0.8, 0.88);
  if (gap < (packed ? 0.05 : 0.2)) return packed ? mix(c, vec3(0.74, 0.84, 0.92), 0.8) : c;
  bool shaded = to.x + to.y <= 0.0 && gap < (packed ? 0.12 : 0.3);
  float lit = shaded ? 0.84 : 0.97 + 0.05 * hash(mine + 7);
  return mix(c, vec3(0.86, 0.93, 0.98) * lit, 0.86);
}

// A river under the ice: pale and still, cracked here and there.
vec3 frozen(vec3 c, ivec2 q) {
  float crack = texture(uNoise, vec2(q) / 37.0).b;
  bool line = abs(crack - 0.5) < 0.035;
  return mix(c, line ? vec3(0.55, 0.7, 0.82) : vec3(0.78, 0.87, 0.94), 0.82);
}

vec3 water(vec3 c, vec2 pos, ivec2 t, float tag, bool river, float north, float detail) {
  // Six frames a second, and half a tile to a pixel up close.
  float ft = floor(uTime * 6.0) / 6.0;
  float fine = uZoom >= 4.0 ? 2.0 : 1.0;
  ivec2 q = ivec2(floor(pos * fine));
  float off = tag >= TAG_SHORE ? 0.0 : tag - TAG_DEEP + 1.0;
  // Ice wherever it stops a ship; a few loose floes tell that it is near.
  float depth = iceAt(t, float(t.y));
  // Never less of it than the engine's, or a ship would be stopped by open
  // water, and hardly more, or an army would seem to have a way across. Some
  // tiles beyond, here more, there less, floes drift with water between them.
  bool loose = false;
  if (depth < 0.0 && depth > -40.0 && !river) {
    float reach = 2.0 + 6.0 * texture(uNoise, vec2(t) / 61.0).b +
      4.0 * texture(uNoise, vec2(t) / 19.0).r;
    for (int i = 0; i < 8 && !loose; i++) {
      float a = float(i) * 0.7854;
      loose = stopsShips(t + ivec2(round(reach * vec2(cos(a), sin(a)))));
    }
  }

  if (river) {
    if (depth >= 0.0) return openAt(pos) > RIM ? brash(c, floor(pos * fine) / fine) : frozen(c, q);
    if (uLively < 0.5) return c;
    // It runs: glints follow one another down the stream.
    int lane = (q.x + 3 * q.y) & 7;
    float run = fract(hash(ivec2(lane, (q.x - q.y) / 9)) + ft * 0.35 - float(q.x + q.y) / 18.0);
    if (run < 0.1) c = mix(c, vec3(0.86, 0.95, 0.96), 0.42 * detail);
    return c;
  }

  // The wind goes over it in patches.
  float wind = 0.45;
  if (uLively > 0.5) {
    vec4 a = texture(uNoise, pos / 410.0 + vec2(ft * 0.0030, ft * 0.0011));
    vec4 b = texture(uNoise, pos / 173.0 - vec2(ft * 0.0047, -ft * 0.0021));
    wind = clamp((a.r + b.g - 1.0) * 1.6 + 0.5, 0.0, 1.0);
    c *= 1.0 + (floor(wind * 5.0) / 5.0 - 0.45) * 0.11;
  }

  if (loose || depth > -9.0) {
    float much = loose
      ? DRIFTING
      : depth < 0.0
        ? 0.22 * (1.0 + depth / 9.0)
        : PACKED + 0.165 * smoothstep(0.0, 14.0, depth);
    bool open;
    vec3 floes = ice(c, floor(pos * fine) / fine, much, north, loose, open);
    if (open || floes != c) return floes;
  }

  if (off < 4.0) {
    // Waves come in, break and draw back, each stretch of coast in its time.
    float place = texture(uNoise, pos / 97.0).b;
    float phase = fract(ft * 0.16 + place * 3.0);
    float at = mix(3.6, -0.6, phase);
    float broken = texture(uNoise, pos / 23.0 + 0.37).a;
    float near = abs(off + (broken - 0.5) * 1.6 - at);
    float strong = smoothstep(0.0, 0.35, phase) * smoothstep(1.0, 0.86, phase);
    if (near < 0.55 && broken > 0.44) {
      c = mix(c, vec3(0.9, 0.96, 0.95), 0.5 * strong * detail);
    }
    // What is left of the last one.
    if (off < 1.0 && hash(q + ivec2(floor(ft * 0.7 + place * 9.0)) * 13) > 0.72) {
      c = mix(c, vec3(0.9, 0.96, 0.95), 0.26 * detail);
    }
    return c;
  }
  if (detail * uLively <= 0.0) return c;

  // Crests roll down the wind: one to a cell, up and gone again.
  ivec2 size = ivec2(26, 11);
  int turn = int(floor(ft * 0.22));
  ivec2 cell = q / size;
  float r1 = hash(cell);
  float life = fract(ft * 0.22 + r1);
  int again = turn + (life < fract(ft * 0.22) ? 1 : 0);
  float r2 = hash(cell + ivec2(again * 7, 41));
  float r3 = hash(cell + ivec2(17, again * 5));
  if (r2 < 0.25 + wind * 0.75 && life < 0.62) {
    float grown = min(life, 0.62 - life) / 0.31;
    int wide = 2 + int(floor(grown * (2.0 + 6.0 * wind)));
    ivec2 in_ = q - cell * size;
    int x = in_.x - int(r3 * float(size.x - 13)) - 6 - int(life * 5.0);
    int y = in_.y - 2 - int(hash(cell + 77) * float(size.y - 5));
    // A bow: its two ends fall back.
    int bow = abs(x) * 2 > wide ? 1 : 0;
    if (abs(x) <= wide / 2 + 1) {
      if (y == bow) c = mix(c, vec3(0.8, 0.92, 0.96), (bow == 0 ? 0.5 : 0.3) * detail);
      else if (y == bow + 1) c *= 1.0 - 0.13 * detail;
    }
  }
  // Glints of sun where the wind ruffles it.
  float spark = hash(q + ivec2(floor(ft * 2.0 + hash(q / 5) * 8.0)) * 29);
  if (spark > 0.9992 - 0.0022 * wind) c = mix(c, vec3(1.0, 0.98, 0.9), 0.62 * detail);
  return c;
}

void main() {
  vec2 size = vec2(textureSize(uTerrain, 0));
  vec2 pos = vUV * size;
  ivec2 t = ivec2(floor(pos));
  float tag = floor(texelFetch(uTerrain, t, 0).a * 255.0 + 0.5);
  float data = floor(texelFetch(uPaint, t, 0).a * 255.0 + 0.5);
  // Softened from afar, tile by tile up close.
  vec3 c = texture(uPaint, vUV).rgb;
  float detail = clamp((uZoom - 0.6) / 1.4, 0.0, 1.0);
  float row = float(t.y);
  float north = northOf(pos.y);

  if (data > 253.5) {
    // Neither land nor sea.
  } else if (data >= 128.0) {
    float frost = frostAt(t);
    bool held = (texelFetch(uTiles, t, 0).r & uint(OWNER_MASK)) != 0u;
    c = landscape(c, (data - 128.0) / 125.0, frost, north, t, row, held);
  } else {
    c = water(c, pos, t, tag, data >= 64.0, north, detail);
  }

  if (uPlain > 0.5) c = mix(c, vec3(luma(c)), 0.8);

  // The polar circles: a dotted ice-blue line across land and sea. With the
  // seasons, the cold draws its own edge.
  if (
    uPolar > 0.5 && uForever < 0.0 &&
    (abs(row - (uTemperateRows.x - 1.0)) < 1.5 ||
      abs(row - uTemperateRows.y) < 1.5) &&
    t.x % 8 < 5
  ) {
    c = mix(c, vec3(0.75, 0.9, 1.0), 0.7);
  }
  fragColor = vec4(c, 1.0);
}
`,vi=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;

out vec2 vUV;

void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  // aPos ranges [0, mapW] × [0, mapH] — normalize to [0,1] UV
  // (mapSize is baked into the quad vertices, so we pass it as a uniform)
  vUV = aPos / vec2(float(MAP_W), float(MAP_H));
}
`,yi=255,bi=class{constructor(e,t,n){this.gl=e,this.tex=null,this.cells=new Uint8Array,this.openings=[],this.told=new Float32Array(24),this.w=Math.ceil(t/2),this.h=Math.ceil(n/2)}texture(){return this.tex}add(e,t,n){let{w:r,h:i}=this;this.make();let[a,o,s,c]=[r,i,-1,-1],l=0;for(let n of e){let e=n%r,u=Math.floor(n/r);u>=i||(this.cells[n]=yi,a=Math.min(a,e),s=Math.max(s,e),o=Math.min(o,u),c=Math.max(c,u),t!==null&&(l=Math.max(l,Math.hypot((e+.5)*2-t.x,(u+.5)*2-t.y))))}return s<0||(this.upload(a,o,s-a+1,c-o+1),t===null)?0:(this.openings.push({...t,reach:l+2,from:n+t.quiet*1e3}),this.openings.length>6&&this.openings.shift(),l)}set(e){if(!(this.tex===null&&e.size===0)){this.make(),this.cells.fill(0);for(let t of e)this.cells[t]=yi;this.upload(0,0,this.w,this.h)}}opening(e){if(this.told.fill(0),this.openings.length===0)return this.told;let t=e=>e.from+e.spread*1e3;return this.openings=this.openings.filter(n=>t(n)>e),this.openings.forEach((t,n)=>{let r=Math.max(0,e-t.from)/(t.spread*1e3);this.told.set([t.x,t.y,r*t.reach,t.reach],n*4)}),this.told}dispose(){this.tex!==null&&this.gl.deleteTexture(this.tex),this.tex=null}make(){if(this.tex!==null)return;let{gl:e,w:t,h:n}=this;this.cells=new Uint8Array(t*n),e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.tex=C(e,{width:t,height:n,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:this.cells,filter:e.LINEAR})}upload(e,t,n,r){let{gl:i}=this;i.bindTexture(i.TEXTURE_2D,this.tex),i.pixelStorei(i.UNPACK_ALIGNMENT,1),i.pixelStorei(i.UNPACK_ROW_LENGTH,this.w),i.texSubImage2D(i.TEXTURE_2D,0,e,t,n,r,i.RED,i.UNSIGNED_BYTE,this.cells,t*this.w+e),i.pixelStorei(i.UNPACK_ROW_LENGTH,0)}},xi=`// The seasons, as the whole map sees them (utils/Season.ts). They only exist
// on the Earth. Where there is ice and snow is what the engine says: a place
// has its frost, how deep the winter must be to reach it (0..255), and the
// season a level for each side of the equator.

uniform float uSeason;    // 0..1, the year from January to December
uniform float uPolar;     // 1 on the Earth
uniform float uRows;      // tiles from the top of the map to its bottom
uniform sampler2D uFrost; // a texel to 2 x 2 tiles: its frost, and how
                          // much a cold wave freezes it (utils/Frost.ts)
uniform vec2 uSnow;       // land of that frost or less is under snow: north, south
uniform vec2 uIce;        // water of that frost or less is ice
uniform float uForever;   // land of that frost or less is always under snow

const float NO_FROST = 254.5;
const float NEVER = -999.0;

// Degrees north of the equator, for a row of the map.
float northOf(float row) {
  return uPolar > 0.5 ? 90.3 - row / uRows * 175.5 : 0.0;
}

// 0 in summer, 1 in the middle of the winter of this side of the Earth.
float winterAt(float north) {
  float w = 0.5 + 0.5 * cos(uSeason * 6.28318);
  return north > 0.0 ? w : 1.0 - w;
}

float frostAt(ivec2 tile) {
  if (uPolar < 0.5) return 255.0;
  return floor(texelFetch(uFrost, tile >> 1, 0).r * 255.0 + 0.5);
}

// How far beyond what it takes the winter is: nothing there under 0. \`levels\`
// is uSnow or uIce.
float depthOf(vec2 levels, float frost, float row) {
  if (frost > NO_FROST) return NEVER;
  return (row < uRows * 266.0 / 515.0 ? levels.x : levels.y) - frost + 0.01;
}

// The same for the water there: by this winter, or by a cold wave. Loose floes
// come with the first, solid ice in the middle of it.
float iceAt(ivec2 tile, float row) {
  if (uPolar < 0.5) return NEVER;
  vec2 f = texelFetch(uFrost, tile >> 1, 0).rg;
  float depth = depthOf(uIce, floor(f.r * 255.0 + 0.5), row);
  return f.g > 0.0 ? max(depth, f.g * 24.0 - 10.0) : depth;
}

// How thick the snow lies on the plains there, 0..1.
float snowAt(ivec2 tile) {
  float depth = depthOf(uSnow, frostAt(tile), float(tile.y));
  return depth < 0.0 ? 0.0 : 0.5 + 0.5 * smoothstep(0.0, 14.0, depth);
}

// How many of the broad leaves have turned there, 0..1.
float turningAt(float north) {
  float away = abs(north);
  float when = fract(uSeason + (north > 0.0 ? 0.0 : 0.5));
  return smoothstep(0.68, 0.8, when) * smoothstep(0.98, 0.88, when) *
    smoothstep(28.0, 38.0, away) * smoothstep(66.0, 56.0, away);
}
`,Si={year:.4,snow:[ee,ee],ice:[-4,-4],forever:-1},Ci={...Si,earth:!1,rows:1,frost:null};function wi(e,t=0){if(e===null)return Si;let n=g(e,t),r=g(Math.max(0,e-250),t),i=g(e+250,t),a=_(e,t)%250/250,o=e=>{let t=t=>{let[o,s,c]=[r[e][t],n[e][t],i[e][t]];return Math.max(o+(s-o)*a,s+(c-s)*a)};return[t(0),t(1)]};return{year:p(e,t),snow:o(`snow`),ice:o(`ice`),forever:ee}}function Ti(e){return e.replace(`#include_season`,xi)}function Ei(e,t,{year:n,earth:r,rows:i,snow:a,ice:o,forever:s,frost:c},l,u){e.uniform1f(t(`uSeason`),n),e.uniform1f(t(`uPolar`),r&&c!==null?1:0),e.uniform1f(t(`uRows`),i),e.uniform2f(t(`uSnow`),a[0],a[1]),e.uniform2f(t(`uIce`),o[0],o[1]),e.uniform1f(t(`uForever`),s),e.activeTexture(e.TEXTURE0+l),e.bindTexture(e.TEXTURE_2D,c??u),e.uniform1i(t(`uFrost`),l)}var Di=64,Oi=[8,16,8,32],ki=6,Ai=class{constructor(e,t,n,r,i,a){this.gl=e,this.terrainSource=t,this.lively=!0,this.tileTex=null,this.startMs=performance.now(),this.rgbaScratch=new Uint8Array,this.mapW=r,this.mapH=i,this.terrainColors=a,this.program=S(e,w(vi,{MAP_W:r,MAP_H:i}),w(Ti(_i),{...N,OPENINGS:6}),`TerrainPass`),this.brokenIce=new bi(e,r,i);let o=this.uniforms=T(e,this.program);e.useProgram(this.program),[`uTerrain`,`uPaint`,`uNoise`,`uTiles`].forEach((t,n)=>e.uniform1i(o(t),n)),this.tex=C(e,{width:r,height:i,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:Ke(n,r,i,a),filter:e.NEAREST}),this.vao=tt(e,r,i),this.paint=new _t(e,this.tex,r,i),this.paint.setColors(a),this.noiseTex=C(e,{width:Di,height:Di,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:ji(Di,Oi),filter:e.LINEAR,wrap:e.REPEAT}),this.noTiles=C(e,{width:1,height:1,internalFormat:e.R16UI,format:e.RED_INTEGER,type:e.UNSIGNED_SHORT,data:new Uint16Array(1),filter:e.NEAREST}),this.nearProgram=S(e,y,gi,`TerrainPass.shores`),this.nearTex=C(e,{width:r,height:i,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.nearFbo=this.framebufferOf(this.nearTex),this.shoreProgram=S(e,y,w(hi,{SHORE_SQUARE:16}),`TerrainPass.shoreSquares`),this.shoreTex=C(e,{width:Math.ceil(r/16),height:Math.ceil(i/16),internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.shoreFbo=this.framebufferOf(this.shoreTex),this.fullQuad=Ze(e),this.findShores([{x:0,y:0,w:r,h:i}])}framebufferOf(e){let t=this.gl,n=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,n),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),t.bindFramebuffer(t.FRAMEBUFFER,null),n}findShores(e){let t=this.gl,n=e.map(e=>({x:Math.max(0,e.x-ki),y:Math.max(0,e.y-ki),right:Math.min(this.mapW,e.x+e.w+ki),bottom:Math.min(this.mapH,e.y+e.h+ki)}));t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE0),t.bindVertexArray(this.fullQuad),t.bindFramebuffer(t.FRAMEBUFFER,this.nearFbo),t.viewport(0,0,this.mapW,this.mapH),t.useProgram(this.nearProgram),t.uniform1i(t.getUniformLocation(this.nearProgram,`uTerrain`),0),t.bindTexture(t.TEXTURE_2D,this.tex);for(let e of n)t.scissor(e.x,e.y,e.right-e.x,e.bottom-e.y),t.drawArrays(t.TRIANGLES,0,6);t.bindFramebuffer(t.FRAMEBUFFER,this.shoreFbo),t.viewport(0,0,Math.ceil(this.mapW/16),Math.ceil(this.mapH/16)),t.useProgram(this.shoreProgram),t.uniform1i(t.getUniformLocation(this.shoreProgram,`uShores`),0),t.bindTexture(t.TEXTURE_2D,this.nearTex);for(let e of n){let n=Math.floor(e.x/16),r=Math.floor(e.y/16);t.scissor(n,r,Math.ceil(e.right/16)-n,Math.ceil(e.bottom/16)-r),t.drawArrays(t.TRIANGLES,0,6)}t.disable(t.SCISSOR_TEST),t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null)}setTerrainColors(e){this.terrainColors=e;let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.tex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.mapW,this.mapH,t.RGBA,t.UNSIGNED_BYTE,Ke(this.terrainSource(),this.mapW,this.mapH,e)),this.paint.setColors(e)}applyTerrainRects(e,t){if(e.length===0)return;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.tex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=0;for(let i of e){let e=i.w*i.h;this.rgbaScratch.length<e*4&&(this.rgbaScratch=new Uint8Array(e*4));for(let n=0;n<e;n++)Ge(t[r+n],this.rgbaScratch,n*4,this.terrainColors);n.texSubImage2D(n.TEXTURE_2D,0,i.x,i.y,i.w,i.h,n.RGBA,n.UNSIGNED_BYTE,this.rgbaScratch,0),r+=e}this.findShores(e),this.paint.paint(e)}texture(){return this.tex}shores(){return this.nearTex}shoreSquares(){return this.shoreTex}setTiles(e){this.tileTex=e}setLively(e){this.lively=e}prepare(){this.paint.flush()}draw(e,t,n,r){let{gl:i,uniforms:a}=this;i.useProgram(this.program),i.uniformMatrix3fv(a(`uCamera`),!1,e),i.uniform1f(a(`uTime`),(performance.now()-this.startMs)/1e3),i.uniform1f(a(`uZoom`),t),Ei(i,a,n,4,this.noiseTex);let o=d(this.mapH);i.uniform2f(a(`uTemperateRows`),o.from,o.to),i.uniform1f(a(`uLively`),+!!this.lively),i.uniform1f(a(`uPlain`),+!!r);let s=this.brokenIce.texture();if(i.uniform1f(a(`uCracked`),s===null?0:1),s!==null){let e=this.brokenIce.opening(performance.now());i.uniform4fv(a(`uOpenings[0]`),e)}i.uniform1i(a(`uBroken`),5),i.activeTexture(i.TEXTURE5),i.bindTexture(i.TEXTURE_2D,s??this.noiseTex),[this.tex,this.paint.texture(),this.noiseTex,this.tileTex??this.noTiles].forEach((e,t)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,e)}),i.activeTexture(i.TEXTURE0),i.bindVertexArray(this.vao),i.drawArrays(i.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.tex),this.paint.dispose(),this.brokenIce.dispose(),e.deleteTexture(this.noiseTex),e.deleteTexture(this.noTiles),e.deleteProgram(this.nearProgram),e.deleteFramebuffer(this.nearFbo),e.deleteTexture(this.nearTex),e.deleteProgram(this.shoreProgram),e.deleteFramebuffer(this.shoreFbo),e.deleteTexture(this.shoreTex),e.deleteVertexArray(this.fullQuad)}};function ji(e,t){let n=new Uint8Array(e*e*4);return t.forEach((t,r)=>{let i=(e,n)=>O((e+t)%t,(n+t)%t,200+r);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let[s,c]=Mi(o*t/e),[l,u]=Mi(a*t/e),d=i(s,l)*(1-c)+i(s+1,l)*c,f=i(s,l+1)*(1-c)+i(s+1,l+1)*c;n[(a*e+o)*4+r]=255*(d*(1-u)+f*u)}}),n}function Mi(e){let t=Math.floor(e),n=e-t;return[t,n*n*(3-2*n)]}var Ni=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

uniform mat3 uCamera;

out vec2 vWorldPos;

void main() {
  vec3 clip = uCamera * vec3(aPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vWorldPos = aPos;
}
`,z=class{constructor(e,t,n,r){this.gl=e,this.buf=t,this.floatsPerInstance=r,this.capacity=n,this.data=new Float32Array(n*r),this.bytes=new Uint8Array(this.data.buffer),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW)}ensureCapacity(e){if(e<=this.capacity)return;for(;this.capacity<e;)this.capacity*=2;let t=new Float32Array(this.capacity*this.floatsPerInstance);t.set(this.data),this.data=t,this.bytes=new Uint8Array(t.buffer);let n=this.gl;n.bindBuffer(n.ARRAY_BUFFER,this.buf),n.bufferData(n.ARRAY_BUFFER,this.data.byteLength,n.DYNAMIC_DRAW)}get float32(){return this.data}get uint8(){return this.bytes}get buffer(){return this.buf}dispose(){this.buf!==null&&this.buf!==void 0&&this.gl.deleteBuffer(this.buf)}},Pi=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
out vec2 vUV;
void main() {
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
  vUV = aPos;
}
`,Fi=`#version 300 es
precision highp float;

// SovNation landing marker: where your transport will put its troops ashore.
// A pixel-art planted banner (bordeaux pennant on a gold pole) inside a ring
// of eight gold diamonds that turns in steps. Everything snaps to a GRID×GRID
// pixel grid so it matches the rest of the pixel-art UI; motion is stepped.

uniform float uTime;        // seconds
uniform float uRingWidth;   // unused (kept for the shared uniform setup)

in vec2  vLocalPos;         // -1..1, +y = down on screen
flat in float vAlpha;

out vec4 fragColor;

const float GRID = 22.0;
const float PI = 3.14159265;

const vec3 INK      = vec3(0.110, 0.078, 0.141); // #1C1424
const vec3 GOLD     = vec3(0.843, 0.706, 0.416); // #d7b46a
const vec3 GOLD_LT  = vec3(0.953, 0.890, 0.690);
const vec3 GOLD_DK  = vec3(0.580, 0.443, 0.204);
const vec3 BORDEAUX = vec3(0.420, 0.067, 0.157);
const vec3 BORD_LT  = vec3(0.620, 0.157, 0.267);
const vec3 CREAM    = vec3(0.953, 0.925, 0.882); // #F3ECE1

void main() {
  // Pixel cell, centred: c in [-GRID/2, GRID/2), one unit per art pixel.
  vec2 c = floor((vLocalPos * 0.5 + 0.5) * GRID) - GRID * 0.5 + 0.5;
  float steps = floor(uTime * 4.0); // 4 animation frames per second

  vec4 col = vec4(0.0);

  // --- Ring of eight diamonds, rotating one sixteenth of a turn per step ---
  float rot = steps * (PI / 16.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * (PI / 4.0) + rot;
    vec2 d = floor(vec2(cos(a), sin(a)) * 8.5 + 0.5);
    float md = abs(c.x - d.x) + abs(c.y - d.y);
    if (md <= 1.0) {
      col = vec4(md < 0.5 ? GOLD_LT : GOLD, 1.0);
    } else if (md <= 2.0 && col.a < 1.0) {
      col = vec4(INK, 0.85);
    }
  }

  // --- Banner: pole, finial and a pennant that waves in two frames ---
  float wave = mod(steps, 2.0); // 0 or 1
  // Pole: x = -3, from y = -6 to y = 5 (screen down).
  bool pole = c.x == -3.0 && c.y >= -5.5 && c.y <= 5.5;
  bool poleEdge = (abs(c.x + 3.0) == 1.0) && c.y >= -5.5 && c.y <= 5.5;
  // Finial diamond on top of the pole.
  float fm = abs(c.x + 3.0) + abs(c.y + 7.0);
  // Pennant: rows y = -5..-1, swallow-tailed, growing to the right.
  float py = c.y + 3.0;            // -2..2 across the pennant
  float len = 6.0 - abs(py) * 0.5; // longer in the middle
  float px = c.x + 2.0;            // 0 at the pole's right edge
  float shift = (wave > 0.5 && abs(py) < 1.5) ? 1.0 : 0.0;
  bool flagBody = abs(py) <= 2.0 && px >= 0.0 && px <= len + shift - 1.0
    && !(abs(py) < 0.5 && px > len + shift - 2.5); // swallow-tail notch
  bool flagEdge = !flagBody && abs(py) <= 3.0 && px >= 0.0 && px <= len + shift;
  // Base: a little mound of sand where the troops land.
  bool mound = c.y >= 5.5 && c.y <= 6.5 && abs(c.x + 3.0) <= 3.0;
  bool moundTop = c.y >= 4.5 && c.y <= 5.5 && abs(c.x + 3.0) <= 1.0 && !pole;

  if (flagBody) {
    vec3 fc = py < -0.5 ? BORD_LT : BORDEAUX;
    if (abs(py) < 0.5 && px >= 1.0 && px <= 2.0) fc = CREAM; // emblem dot
    col = vec4(fc, 1.0);
  } else if (pole) {
    col = vec4(c.y < -2.5 ? GOLD_LT : GOLD, 1.0);
  } else if (fm <= 1.0) {
    col = vec4(fm < 0.5 ? GOLD_LT : GOLD, 1.0);
  } else if (mound || moundTop) {
    col = vec4(c.y > 5.5 ? GOLD_DK : GOLD, 1.0);
  } else if (flagEdge || poleEdge || fm <= 2.0 ||
             (c.y >= 4.5 && c.y <= 7.5 && abs(c.x + 3.0) <= 4.0)) {
    if (col.a < 1.0) col = vec4(INK, 0.9);
  }

  if (col.a < 0.01) discard;
  fragColor = vec4(col.rgb, col.a * vAlpha);
}
`,Ii=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in vec3 aInstData; // x, y, alpha

uniform mat3 uCamera;
uniform float uTilesPerPx;
// Quad half-size in screen px; visible outer ring = 0.8× (frag OUTER_R),
// the rest is headroom for SDF AA.
uniform float uRingScreenPx;

out vec2  vLocalPos;
flat out float vAlpha;

void main() {
  vec2 center = vec2(aInstData.x + 0.5, aInstData.y + 0.5);
  vAlpha = aInstData.z;

  float worldRadius = uRingScreenPx * uTilesPerPx;
  vec2 worldPos = center + (aPos - 0.5) * worldRadius * 2.0;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vLocalPos = (aPos - 0.5) * 2.0;
}
`,Li=3,Ri=200,zi=300,Bi=class{constructor(e,t){this.ringCount=0,this.active=[],this.gl=e,this.settings=t,this.program=S(e,Ii,Fi,`FxAttackRingPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uTilesPerPx=e.getUniformLocation(this.program,`uTilesPerPx`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uRingWidth=e.getUniformLocation(this.program,`uRingWidth`),this.uRingScreenPx=e.getUniformLocation(this.program,`uRingScreenPx`);let n=e.createBuffer();this.instanceBuf=new z(e,n,8,Li),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}update(e){let t=performance.now(),n=new Set;for(let t of e)n.add(t.unitId);for(let e of this.active)!e.fadingOut&&!n.has(e.unitId)&&(e.fadingOut=!0,e.transitionMs=t);for(let n of e){let e=this.active.find(e=>e.unitId===n.unitId);e?(e.x=n.x,e.y=n.y,e.fadingOut&&(e.fadingOut=!1,e.transitionMs=t)):this.active.push({unitId:n.unitId,x:n.x,y:n.y,transitionMs:t,fadingOut:!1})}}tick(){if(this.active.length===0)return;let e=performance.now();for(let t=this.active.length-1;t>=0;t--){let n=this.active[t];n.fadingOut&&e-n.transitionMs>=zi&&(this.active[t]=this.active[this.active.length-1],this.active.pop())}let t=this.active.length;this.instanceBuf.ensureCapacity(t);let n=this.instanceBuf.float32;for(let r=0;r<t;r++){let t=this.active[r],i=e-t.transitionMs,a=t.fadingOut?Math.max(0,1-i/zi):Math.min(1,i/Ri),o=r*Li;n[o+0]=t.x,n[o+1]=t.y,n[o+2]=a}this.ringCount=t}draw(e,t){if(this.ringCount===0)return;let n=this.gl;n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform1f(this.uTilesPerPx,1/t),n.uniform1f(this.uTime,performance.now()/1e3),n.uniform1f(this.uRingWidth,this.settings.fx.shockwaveRingWidth),n.uniform1f(this.uRingScreenPx,this.settings.fx.attackRingScreenPx),n.bindBuffer(n.ARRAY_BUFFER,this.instanceBuf.buffer),n.bufferSubData(n.ARRAY_BUFFER,0,this.instanceBuf.float32,0,this.ringCount*Li),n.bindVertexArray(this.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,this.ringCount)}clear(){this.active.length=0,this.ringCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao)}};function Vi(e,t){switch(t){case ve:return e.nukeRadiusAtom;case re:return e.nukeRadiusHydro;case Ce:return e.nukeRadiusMirv;default:return}}var Hi=`#version 300 es
precision highp float;

uniform float uRingWidth;
uniform float uTime;      // seconds — animates procedural styles

in vec2  vLocalPos;
flat in float vAlpha;   // 1 - lifetime progress (fades out over the effect)
flat in float vLife;    // lifetime fade with hoisted flicker
flat in float vStyle;   // 0 = classic ring, 1 = EMP pulse, 2 = sparkles, 3 = embers
flat in vec3  vColor0;  // cosmetic: palette color 0
flat in vec3  vColor1;  // cosmetic: palette color 1
flat in vec3  vColor2;  // cosmetic: palette color 2 (pads repeat the last color)
flat in vec3  vColor3;  // cosmetic: palette color 3 (pads repeat the last color)
flat in float vColorCount; // active palette size (1..4)
flat in float vSpeed;   // cosmetic: animation-speed multiplier
flat in float vTransSpeed; // cosmetic: palette step rate (colors/s)
flat in float vThickness; // ring band thickness / avg sparkle size (world tiles)
flat in float vCell;    // sparkles: grid pitch (front-normalized); embers: keep-fraction
flat in float vRadius;  // current front radius (world tiles)

// Palette lookup by (already-wrapped) index.
vec3 colorAt(float i) {
  if (i < 0.5) return vColor0;
  if (i < 1.5) return vColor1;
  if (i < 2.5) return vColor2;
  return vColor3;
}

out vec4 fragColor;

// --- cheap 1D value noise -------------------------------------------------
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float vnoise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash11(i), hash11(i + 1.0), u);
}

// Classic expanding white ring (SAM, and nuke style 0).
void classicRing(float dist) {
  float ringDist = abs(dist - 1.0);
  float ring = 1.0 - smoothstep(0.0, uRingWidth, ringDist);
  if (ring < 0.01) discard;
  fragColor = vec4(1.0, 1.0, 1.0, ring * vAlpha);
}

// EMP energy pulse — a jagged, crackling ring with rotating lightning arcs and
// a faint trailing energy fill. Colored by the firing player's cosmetic.
void empPulse(float dist) {
  float ang = atan(vLocalPos.y, vLocalPos.x); // -pi..pi
  float tt = uTime * vSpeed;                   // speed-scaled animation time

  // Jagged front: perturb the ideal r=1.0 ring by angular + time noise.
  float n = vnoise(ang * 6.0 + tt * 6.0)
          + 0.5 * vnoise(ang * 17.0 - tt * 11.0);
  float ringR = 0.95 + n * 0.05;
  float ringDist = abs(dist - ringR);

  // Band half-width in local units (dist 1.0 = vRadius world tiles), so the
  // cosmetic's thickness stays constant in tiles while the ring expands.
  // Per-angle flicker (averages ~1.0×) keeps it feeling electric.
  float halfW = 0.5 * vThickness / max(vRadius, 0.001);
  float w = halfW * (0.7 + 0.6 * vnoise(ang * 9.0 + tt * 20.0));
  float ring = 1.0 - smoothstep(0.0, w, ringDist);

  // Distinct rotating wave bases:
  float b1 = 0.5 + 0.5 * sin(ang * 5.0 - tt * 8.0);
  float b2 = 0.5 + 0.5 * sin(ang * 8.0 + tt * 13.0);

  // Unroll pow(b1, 8.0):
  float b1_2 = b1 * b1;
  float b1_4 = b1_2 * b1_2;
  float arc1 = b1_4 * b1_4;

  // Unroll pow(b2, 12.0):
  float b2_2 = b2 * b2;
  float b2_4 = b2_2 * b2_2;
  float b2_8 = b2_4 * b2_4;
  float arc2 = b2_8 * b2_4;

  float arc = arc1 + arc2;

  // Faint inner energy fill trailing behind the front.
  float inner = (1.0 - smoothstep(0.0, ringR, dist)) * 0.12
              * (0.6 + 0.4 * vnoise(ang * 20.0 + tt * 25.0));

  float glow = ring * (0.8 + arc) + inner;
  if (glow < 0.01) discard;

  // Base color cycles through the whole palette (color0 → color1 → … → wrap)
  // at transitionSpeed steps/s, like the trail shader's transition (0 →
  // static color0, negative → reverse cycle). Arcs flare toward white.
  float idx = uTime * vTransSpeed;
  vec3 base = mix(
    colorAt(mod(floor(idx), vColorCount)),
    colorAt(mod(floor(idx) + 1.0, vColorCount)),
    fract(idx));
  // Padded slots repeat a real color, so this max spans the active palette.
  vec3 bright = max(max(vColor0, vColor1), max(vColor2, vColor3));
  vec3 hot = mix(bright, vec3(1.0), 0.4);
  vec3 col = mix(base, hot, clamp(arc * 0.8, 0.0, 1.0));

  // Whole-ring flicker on top of the lifetime fade (hoisted to vertex shader).
  float life = vLife;
  fragColor = vec4(col, clamp(glow, 0.0, 1.0) * life);
}

// Sparkles — a firework burst: glints start at the center and ride outward
// with the expanding front (fixed positions in front-normalized space, so
// world position = normalized position · radius), reaching the cosmetic's
// full size at fade-out. One candidate glint per normalized grid cell
// (jittered but confined to its cell so each fragment samples only its own
// cell; the pitch vCell comes from the cosmetic's density). Glints keep a
// constant world size (hash-varied ±50% around vThickness, so thickness is
// the average sparkle size) once the burst outgrows the grid; while it's
// young they're capped to their cell, so the early burst reads as a dense
// compact cluster. Each glint twinkles on a hashed phase and takes a hashed
// palette color; the palette cycle advances at transitionSpeed steps/s on
// top of that offset.
void sparkles() {
  float cell = max(vCell, 0.001); // grid pitch (front-normalized units)
  // Rotate the grid off the world axes so the young, dense burst doesn't
  // read as a lattice (the disc cull below is rotation-invariant).
  const mat2 ROT = mat2(0.8253, -0.5646, 0.5646, 0.8253);
  vec2 gp = ROT * vLocalPos;
  vec2 cid = floor(gp / cell);
  float h1 = hash11(dot(cid, vec2(157.0, 113.0)) + 41.7);
  float h2 = hash11(h1 * 251.0 + 7.3);
  float h3 = hash11(h2 * 199.0 + 3.1);
  float h4 = hash11(h3 * 173.0 + 11.3);
  float h5 = hash11(h4 * 149.0 + 5.7);

  // Drop ~1/3 of cells — an organic scatter, not one glint per cell.
  if (h3 < 0.33) discard;

  // Glint radius: constant world size, hash-varied ±50% per glint so
  // vThickness is the AVERAGE sparkle size, and capped to its cell. The
  // jitter amplitude is fixed (cap + jitter = half a cell exactly) so glint
  // positions don't drift as the cap relaxes with the growing radius.
  float rs = min(
    0.5 * vThickness * (0.5 + h5) / max(vRadius, 0.001),
    0.35 * cell);
  vec2 center = (cid + 0.5) * cell + (vec2(h1, h2) - 0.5) * 0.3 * cell;

  // Glints outside the unit disc are culled so the burst stays circular.
  if (length(center) > 1.0) discard;

  // Hashed birth stagger so glints pop in over the first fifth of the life
  // instead of the whole disc appearing at once.
  float lifeT = 1.0 - vAlpha;
  float birth = smoothstep(h4 * 0.2, h4 * 0.2 + 0.08, lifeT);
  if (birth <= 0.0) discard;

  // Solid glint core with a thin anti-aliased rim — glints render fully
  // opaque (the twinkle modulates color brightness, not alpha), holding full
  // opacity through life and fading only over the last quarter.
  float g = clamp((1.0 - length(gp - center) / max(rs, 1e-4)) * 3.0, 0.0, 1.0);
  float tt = uTime * vSpeed;
  float sVal = 0.5 + 0.5 * sin(6.2832 * (h3 + tt * (1.5 + h1)));
  float tw = 0.35 + 0.65 * (sVal * sVal);
  float endFade = smoothstep(0.0, 0.25, vAlpha);

  float glow = g * birth * endFade;
  if (glow < 0.01) discard;

  // Whole palette steps per glint (floor) keep static colors exact; the cycle
  // blends between steps at transitionSpeed steps/s (0 = static hashed color,
  // negative = reverse), like the EMP base color.
  float idx = uTime * vTransSpeed + floor(h2 * vColorCount);
  vec3 base = mix(
    colorAt(mod(floor(idx), vColorCount)),
    colorAt(mod(floor(idx) + 1.0, vColorCount)),
    fract(idx));
  // Twinkle lives in the color: peaks flare toward white, troughs dim the
  // base — alpha stays saturated so the glints read solid.
  vec3 col = mix(base * (0.7 + 0.3 * tw), vec3(1.0), 0.5 * tw);

  fragColor = vec4(col, clamp(glow, 0.0, 1.0));
}

// Pixel ember splash (style 3). Top-down: chunky embers scattered on a stable
// world-space grid, thrown outward as the blast expands and cooling through the
// palette over the effect. A 2D grid (not angular sectors) — reads as a field
// of pixels, never radial rays. vThickness = ember block size (world tiles);
// vCell = keep-fraction (density-derived: the share of grid cells that light up).
void emberScatter() {
  float R = max(vRadius, 0.001);
  vec2 worldPos = vLocalPos * R; // tiles from the blast centre (grid is stable)
  float block = max(vThickness, 0.5); // chunky pixel size, world tiles
  // Rotate the grid off the world axes so it never reads as a lattice.
  const mat2 ROT = mat2(0.8253, -0.5646, 0.5646, 0.8253);
  vec2 cid = floor((ROT * worldPos) / block);
  float h1 = hash11(dot(cid, vec2(157.0, 113.0)) + 41.7);
  float h2 = hash11(h1 * 251.0 + 7.3);
  // Sparse: keep only a fraction of cells as embers (vCell = keep-fraction).
  if (h1 > clamp(vCell, 0.02, 1.0)) discard;

  // This cell's distance from the centre, front-normalised (0 = centre, 1 = rim).
  vec2 blockCentre = (cid + 0.5) * block;
  float distN = length(blockCentre) / R;
  if (distN > 1.0) discard;

  // Thrown outward as the blast expands: a cell only appears once the eased
  // front has reached its hashed range, so embers spread over the effect.
  float lifeT = 1.0 - vAlpha;
  float ease = 1.0 - (1.0 - lifeT) * (1.0 - lifeT);
  float reach = (0.15 + 0.85 * h2) * ease;
  if (distN > reach) discard;

  float a = smoothstep(0.0, 0.22, vAlpha); // fade over the last fifth of life
  if (a < 0.01) discard;

  // Cooling: hot (color 0) at birth -> cool (last color) as the blast ages,
  // posterised (one palette entry, no blend), with transitionSpeed cycling.
  float coolStep = lifeT * (vColorCount - 1.0);
  float idx = floor(coolStep + uTime * vTransSpeed);
  vec3 col = colorAt(mod(idx, vColorCount));
  fragColor = vec4(col, a);
}

void main() {
  float dist = length(vLocalPos);
  if (vStyle > 2.5) {
    emberScatter();
  } else if (vStyle > 1.5) {
    sparkles();
  } else if (vStyle > 0.5) {
    empPulse(dist);
  } else {
    classicRing(dist);
  }
}
`,Ui=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in vec4 aInstData; // x, y, radius, alpha
layout(location = 2) in float aStyle;   // 0 = classic ring, 1 = EMP pulse, 2 = sparkles
layout(location = 3) in vec3 aColor0;   // EMP: palette color 0
layout(location = 4) in vec3 aColor1;   // EMP: palette color 1
layout(location = 5) in vec3 aColor2;   // EMP: palette color 2
layout(location = 6) in vec3 aColor3;   // EMP: palette color 3
layout(location = 7) in float aColorCount; // active palette size (1..4)
layout(location = 8) in float aSpeed;   // animation-speed multiplier
layout(location = 9) in float aTransSpeed; // palette step rate (colors/s)
layout(location = 10) in float aThickness; // EMP: ring band thickness (world tiles)
layout(location = 11) in float aCell;   // sparkles: grid pitch (front-normalized)

uniform mat3 uCamera;
uniform float uTime;

out vec2  vLocalPos;
flat out float vAlpha;
flat out float vLife;
flat out float vStyle;
flat out vec3  vColor0;
flat out vec3  vColor1;
flat out vec3  vColor2;
flat out vec3  vColor3;
flat out float vColorCount;
flat out float vSpeed;
flat out float vTransSpeed;
flat out float vThickness;
flat out float vCell;
flat out float vRadius;  // current ring radius (world tiles) — converts
                         // absolute thickness into local ring units

// --- cheap 1D value noise -------------------------------------------------
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float vnoise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash11(i), hash11(i + 1.0), u);
}

// Extra margin so the ring's outer feathering isn't clipped at the quad edge.
const float MARGIN = 1.1; // 10% beyond ring radius

void main() {
  vec2 center = vec2(aInstData.x + 0.5, aInstData.y + 0.5);
  float r = aInstData.z;
  vAlpha = aInstData.w;
  float tt = uTime * aSpeed;
  float flicker = (aStyle > 0.5 && aStyle < 1.5) ? (0.75 + 0.25 * vnoise(tt * 30.0)) : 1.0;
  vLife = aInstData.w * flicker;
  vStyle = aStyle;
  vColor0 = aColor0;
  vColor1 = aColor1;
  vColor2 = aColor2;
  vColor3 = aColor3;
  vColorCount = aColorCount;
  vSpeed = aSpeed;
  vTransSpeed = aTransSpeed;
  vThickness = aThickness;
  vCell = aCell;
  vRadius = r;

  // Quad extent: ring radius plus the full band thickness. The band is
  // absolute (world tiles), so while the ring is young it can be wider than
  // the radius itself — a pure percentage margin would clip it into a box.
  // aThickness is 0 for the classic style, giving the original r * MARGIN.
  float extent = (r + aThickness) * MARGIN;
  vec2 worldPos = center + (aPos - 0.5) * 2.0 * extent;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  // vLocalPos stays normalized to the ring radius (dist 1.0 = radius r), so
  // scale by extent/r instead of the fixed margin.
  vLocalPos = (aPos - 0.5) * 2.0 * (extent / max(r, 0.001));
}
`,Wi=new Float32Array([.2929,0,.7071,0,.2929,1,.7071,0,.7071,1,.2929,1,0,.2929,.2929,0,.2929,1,0,.2929,.2929,1,0,.7071,.7071,0,1,.2929,.7071,1,1,.2929,1,.7071,.7071,1]),Gi=22,B=Gi*4;function Ki(e,t){if(!e)return t;let n=e.maxRadius*2;return Math.min(Math.max(n/Math.max(e.speed,.001)*1e3,100),15e3)}var qi=class{constructor(e,t){this.gl=e,this.settings=t,this.shockwaveCount=0,this.active=[],this.timeFn=()=>performance.now(),this.program=S(e,Ui,Hi,`FxShockwavePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uRingWidth=e.getUniformLocation(this.program,`uRingWidth`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quadVbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadVbo),e.bufferData(e.ARRAY_BUFFER,Wi,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,8,0);let n=e.createBuffer();this.instanceBuf=new z(e,n,64,Gi),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,B,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,B,16),e.vertexAttribDivisor(2,1);for(let t=0;t<4;t++){let n=3+t;e.enableVertexAttribArray(n),e.vertexAttribPointer(n,3,e.FLOAT,!1,B,20+t*12),e.vertexAttribDivisor(n,1)}e.enableVertexAttribArray(7),e.vertexAttribPointer(7,1,e.FLOAT,!1,B,68),e.vertexAttribDivisor(7,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,1,e.FLOAT,!1,B,72),e.vertexAttribDivisor(8,1),e.enableVertexAttribArray(9),e.vertexAttribPointer(9,1,e.FLOAT,!1,B,76),e.vertexAttribDivisor(9,1),e.enableVertexAttribArray(10),e.vertexAttribPointer(10,1,e.FLOAT,!1,B,80),e.vertexAttribDivisor(10,1),e.enableVertexAttribArray(11),e.vertexAttribPointer(11,1,e.FLOAT,!1,B,84),e.vertexAttribDivisor(11,1),e.bindVertexArray(null)}pushNukeShockwave(e,t,n,r){let i=this.settings.fx,a=Ki(r,i.nukeShockwaveDurationMs),o=i.nukeShockwaveDurationMs/a,s=0;if(r?.type===`sparkles`||r?.type===`embers`){let e=r.density??50,t=Math.min(Math.max(Number.isFinite(e)?e:50,2),5e3);s=r.type===`sparkles`?Math.sqrt(2*Math.PI/3/t):Math.min(Math.max(t/500,.04),.6)}this.active.push({x:e,y:t,startMs:this.timeFn(),durationMs:a,maxRadius:r?.maxRadius??n*i.nukeShockwaveRadiusFactor,style:r?r.type===`sparkles`?2:r.type===`embers`?3:1:0,colors:r?.colors??[ae],speed:o,transitionSpeed:r?.transitionSpeed??0,thickness:r?r.thickness??4:0,cell:s})}tick(){if(this.active.length===0)return;let e=this.timeFn();for(let t=this.active.length-1;t>=0;t--)e-this.active[t].startMs>=this.active[t].durationMs&&(this.active[t]=this.active[this.active.length-1],this.active.pop());this.rebuildInstances(e)}rebuildInstances(e){let t=this.active.length;this.instanceBuf.ensureCapacity(t);let n=this.instanceBuf.float32;for(let r=0;r<t;r++){let t=this.active[r],i=(e-t.startMs)/t.durationMs,a=r*Gi;n[a+0]=t.x,n[a+1]=t.y,n[a+2]=i*t.maxRadius,n[a+3]=1-i,n[a+4]=t.style;for(let e=0;e<4;e++){let r=t.colors[Math.min(e,t.colors.length-1)],i=a+5+e*3;n[i]=r[0],n[i+1]=r[1],n[i+2]=r[2]}n[a+17]=Math.min(t.colors.length,4),n[a+18]=t.speed,n[a+19]=t.transitionSpeed,n[a+20]=t.thickness,n[a+21]=t.cell}this.shockwaveCount=t}draw(e){if(this.shockwaveCount===0)return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform1f(this.uRingWidth,this.settings.fx.shockwaveRingWidth),t.uniform1f(this.uTime,this.timeFn()*.001),t.bindBuffer(t.ARRAY_BUFFER,this.instanceBuf.buffer),t.bufferSubData(t.ARRAY_BUFFER,0,this.instanceBuf.float32,0,this.shockwaveCount*Gi),t.bindVertexArray(this.vao),t.drawArraysInstanced(t.TRIANGLES,0,18,this.shockwaveCount)}setTimeFn(e){this.timeFn=e}clear(){this.active.length=0,this.shockwaveCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),e.deleteVertexArray(this.vao),e.deleteBuffer(this.quadVbo)}},V=()=>{},Ji={pushNukeShockwave:V,tick:V,draw:V,setTimeFn:V,clear:V,dispose:V},Yi={update:V,tick:V,draw:V,clear:V,dispose:V};function Xi(e,t){try{return e()}catch(e){if(e instanceof qe)throw e;return console.error(e),t}}var Zi=class{constructor(e,t,n){this.timeFn=()=>performance.now(),this.mapW=t.mapWidth,this.settings=n,this.shockwavePass=Xi(()=>new qi(e,n),Ji),this.attackRingPass=Xi(()=>new Bi(e,n),Yi)}applyDeadUnits(e){for(let t of e){if(t.explosion===void 0||!t.reachedTarget)continue;let e=Vi(this.settings.fx,t.unitType);if(e===void 0)continue;let n=t.pos%this.mapW;this.shockwavePass.pushNukeShockwave(n,(t.pos-n)/this.mapW,e,t.explosion)}}updateAttackRings(e){this.attackRingPass.update(e)}tick(){this.shockwavePass.tick(),this.attackRingPass.tick()}draw(e,t){this.shockwavePass.draw(e),this.attackRingPass.draw(e,t)}setTimeFn(e){this.timeFn=e,this.shockwavePass.setTimeFn(e)}clear(){this.shockwavePass.clear(),this.attackRingPass.clear()}dispose(){this.shockwavePass.dispose(),this.attackRingPass.dispose()}},Qi=`#version 300 es
precision highp float;

// overlay.vert.glsl over some rectangles of the map only (utils/MapChunks.ts).

layout(location = 0) in vec2 aCorner; // [0,1]²
layout(location = 1) in vec4 aRect;   // per instance: x0, y0, x1, y1 in tiles

uniform mat3 uCamera;

out vec2 vWorldPos;

void main() {
  vec2 pos = mix(aRect.xy, aRect.zw, aCorner);
  vec3 clip = uCamera * vec3(pos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vWorldPos = pos;
}
`,$i=`#version 300 es
precision highp float;
precision highp usampler2D;

uniform usampler2D uRailroadTex;     // R8UI — rail type per tile (0=none, 1-6)
uniform usampler2D uGhostRailTex;    // R8UI — ghost rail type per tile (0=none, 1-6)
uniform usampler2D uTileTex;         // R16UI — tile state (for owner lookup)
uniform sampler2D  uPalette;         // RGBA32F — player colors
uniform usampler2D uTerrainTex;      // R8UI — terrain bytes (bit 7 = isLand)
uniform sampler2D  uEffect;          // RGBA32F — shared effect palette, keyed by
                                     //   ownerID. The railroad block starts at
                                     //   row RAILROAD_EFFECT_ROW_BASE; same
                                     //   layout as trail.frag.glsl (row r =
                                     //   color r's rgb; row 0.a = count,
                                     //   1.a = styleId, 2.a = scalar0,
                                     //   3.a = scalar1)

uniform vec2 uMapSize;
uniform float uZoom;
uniform float uTime;                 // seconds, for animated effect styles
uniform float uRailDetailZoom;
uniform float uRailAlpha;
uniform float uRailFade;             // Zoom-based fade multiplier (0..1)
uniform float uRailThickness;        // Track width multiplier (1 = default)
uniform float uGhostOwnerID;         // Player smallID for ghost rail color
uniform float uLocalPlayerID;        // Local player smallID (0 = none)
uniform vec3 uLocalRailColor;        // Rail color for the local player's rails
uniform float uHoverOwner;           // Hovered territory's owner smallID (0 = none)
uniform float uRevealAll;            // 1 while placing or picking a building: every rail shows
uniform float uHasGhost;             // 1 while uGhostRailTex holds anything
uniform float uRestAlpha;            // How much of the local player's rails shows the rest of the time
uniform float uNear;                 // 0..1: how much of every track shows up close

in vec2 vWorldPos;
out vec4 fragColor;

// Where p (0..1 in its tile) is from the middle of a rail of type rt: how far
// beside it, and how far along it (0..1). Corners are quarters of a circle.
vec2 alongRail(uint rt, vec2 p) {
  if (rt == 1u) return vec2(p.x - 0.5, p.y);
  if (rt == 2u) return vec2(p.y - 0.5, p.x);
  vec2 centre = vec2((rt == 3u || rt == 5u) ? 0.0 : 1.0,
                     (rt == 3u || rt == 4u) ? 0.0 : 1.0);
  vec2 q = abs(p - centre);
  return vec2(length(q) - 0.5, atan(q.y, q.x) / 1.5708);
}

bool isRail(uint rt) { return rt >= 1u && rt <= 6u; }

bool isWater(ivec2 t) {
  return (texelFetch(uTerrainTex, t, 0).r & 0x80u) == 0u;
}

const vec3 BALLAST = vec3(0.36, 0.33, 0.31);
const vec3 SLEEPER = vec3(0.27, 0.19, 0.14);
const vec3 STEEL = vec3(0.72, 0.73, 0.76);
const vec3 GIRDER = vec3(0.70, 0.27, 0.25);

// The track up close, in pixels of a quarter or an eighth of a tile: two
// rails on their sleepers, in gravel. \`tint\` colours the rails.
vec4 track(uint rt, vec2 f, vec3 tint, float tinted, ivec2 tc) {
  float n = uZoom >= 9.0 ? 8.0 : 4.0;
  vec2 at = alongRail(rt, (floor(f * n) + 0.5) / n);
  float d = abs(at.x) / uRailThickness;
  int k = int(floor(at.y * n));
  if (d > 0.5) return vec4(0.0);
  // Old steel, unless someone looks at it.
  vec3 steel = mix(STEEL * 0.8, tint, tinted);
  if (n < 8.0) {
    if (d > 0.25) return vec4(steel, 1.0);
    return vec4((k & 1) == 0 ? SLEEPER : BALLAST, 0.92);
  }
  if (d > 0.25 && d < 0.375) {
    // Worn bright by the wheels, a little less in places.
    float worn = ((tc.x * 5 + tc.y * 3 + k) & 7) == 0 ? 0.86 : 1.0;
    return vec4(steel * worn * (at.x < 0.0 ? 1.08 : 0.92), 1.0);
  }
  if ((k & 3) < 2) return vec4(SLEEPER * ((k & 1) == 0 ? 1.15 : 0.9), 0.95);
  float stone = float((tc.x * 7 + tc.y * 13 + k * 5 + int(d * 8.0) * 3) & 3) * 0.05;
  return vec4(BALLAST + stone, d > 0.4 ? 0.6 : 0.88);
}

// From further away, what maps draw for a railway: a dark line with light
// dashes. Wide enough to be seen, thin enough to leave the land alone.
vec4 mapLine(uint rt, vec2 f, vec3 tint, float tinted, ivec2 tc) {
  float px = 1.0 / uZoom;
  float d = abs(alongRail(rt, f).x);
  float wide = 0.5 * min(0.95, max(0.3, 1.5 * px)) * uRailThickness;
  float line = 1.0 - smoothstep(wide - 0.5 * px, wide + 0.5 * px, d);
  bool dash = (((tc.x + tc.y) >> 1) & 1) == 0;
  vec3 c = dash ? mix(vec3(0.86, 0.84, 0.8), tint, tinted) : mix(vec3(0.2, 0.17, 0.18), tint * 0.45, tinted);
  return vec4(c, line);
}

// A bridge: a red girder on either side of the track, with its posts, and its
// shadow on the water. It is wider than its tile: the ones around look too.
vec4 bridge(ivec2 tc, vec2 f) {
  for (int k = 0; k < 5; k++) {
    ivec2 o = k == 0 ? ivec2(0) : k == 1 ? ivec2(1, 0) : k == 2 ? ivec2(-1, 0) : k == 3 ? ivec2(0, 1) : ivec2(0, -1);
    ivec2 t = tc + o;
    if (t.x < 0 || t.y < 0 || t.x >= int(uMapSize.x) || t.y >= int(uMapSize.y)) continue;
    uint rt = texelFetch(uRailroadTex, t, 0).r;
    if (!isRail(rt) || (k > 0 && !isWater(t))) continue;
    float n = uZoom >= 9.0 ? 8.0 : 4.0;
    vec2 p = (floor(f * n) + 0.5) / n - vec2(o);
    if (rt <= 2u && (rt == 1u ? (p.y < 0.0 || p.y > 1.0) : (p.x < 0.0 || p.x > 1.0))) continue;
    vec2 at = alongRail(rt, p);
    float d = abs(at.x);
    if (d > 0.5 && d < 0.75) {
      bool post = (int(floor(at.y * n)) & 3) == 0;
      return vec4(GIRDER * (post ? 1.25 : at.x < 0.0 ? 1.0 : 0.78), 1.0);
    }
    if (at.x > 0.0 && d >= 0.75 && d < 1.0) return vec4(0.05, 0.12, 0.2, 0.3);
  }
  return vec4(0.0);
}

// The owner's railroad cosmetic color, if equipped. Reads the railroad block
// of the shared effect palette with trail semantics (rails are static map
// geometry like trails): the gradient/transition math mirrors trail.frag.glsl
// so the same catalog attributes look identical on both. Returns false when
// the owner has no railroad effect (count 0).
bool railroadEffectColor(int owner, out vec3 color) {
  const int rowBase = RAILROAD_EFFECT_ROW_BASE;
  int count = int(texelFetch(uEffect, ivec2(owner, rowBase), 0).a + 0.5);
  if (count <= 0) return false;
  if (count == 1) {
    // Single color — flat recolor.
    color = texelFetch(uEffect, ivec2(owner, rowBase), 0).rgb;
  } else if (int(texelFetch(uEffect, ivec2(owner, rowBase + 1), 0).a + 0.5) == 1) {
    // transition — the whole track is one color at a time, cross-fading
    // through the list. frequency = color changes per second.
    float frequency = texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a;
    float t = uTime * frequency;
    int i = int(t) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(t));
  } else {
    // gradient — cyclic gradient banded across the map (world-space
    // diagonal), scrolling over time so the colors travel along the track.
    // colorSize = band width in tiles; movementSpeed = tiles/sec the bands
    // travel.
    float colorSize = max(texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a, 0.001);
    float movementSpeed = texelFetch(uEffect, ivec2(owner, rowBase + 3), 0).a;
    float cycle = colorSize * float(count);
    float phase =
      fract((vWorldPos.x + vWorldPos.y - uTime * movementSpeed) / cycle);
    float f = phase * float(count);
    int i = int(f) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(f));
  }
  return true;
}

void main() {
  ivec2 tc = ivec2(floor(vWorldPos));
  if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y))
    discard;

  uint railType = texelFetch(uRailroadTex, tc, 0).r;
  uint ghostRailType =
    uHasGhost > 0.5 ? texelFetch(uGhostRailTex, tc, 0).r : 0u;
  vec2 f = fract(vWorldPos);
  bool detailMode = uZoom >= uRailDetailZoom;
  uint owner = texelFetch(uTileTex, tc, 0).r & uint(OWNER_MASK);

  if (!isRail(railType)) {
    if (isRail(ghostRailType)) {
      vec3 ghost = uGhostOwnerID <= 0.0
        ? vec3(0.75)
        : (uGhostOwnerID == uLocalPlayerID
          ? uLocalRailColor
          : texture(uPalette, vec2((uGhostOwnerID + 0.5) / float(PALETTE_SIZE), 0.75)).rgb);
      vec4 c = detailMode ? track(ghostRailType, f, ghost, 1.0, tc) : mapLine(ghostRailType, f, ghost, 1.0, tc);
      fragColor = vec4(c.rgb, c.a * 0.5 * uRailAlpha * uRailFade);
      return;
    }
    // A pixel of land without a rail stops here.
    if (!detailMode || !isWater(tc)) discard;
    vec4 c = bridge(tc, f);
    fragColor = vec4(c.rgb, c.a * max(uNear * 1.3, uRevealAll) * uRailFade);
    return;
  }

  // Up close every track lies there, in its own steel and wood. From further
  // away only the ones that matter now, in their country's colour: those of
  // the country under the cursor, all of them while a building is placed,
  // and mine, faintly, the rest of the time.
  bool mine = owner != 0u && owner == uint(uLocalPlayerID);
  bool looked = uRevealAll > 0.5 || (owner != 0u && owner == uint(uHoverOwner + 0.5));
  float shown = looked ? 1.0 : mine ? max(uRestAlpha, uNear * 1.3) : uNear;
  if (shown <= 0.0) discard;

  vec3 tint = owner == 0u
    ? vec3(0.75)
    : mine
      ? uLocalRailColor
      : texture(uPalette, vec2((float(owner) + 0.5) / float(PALETTE_SIZE), 0.75)).rgb;
  float tinted = looked ? (detailMode ? 0.6 : 1.0) : 0.0;
  // The owner's railroad cosmetic replaces that colour, for whoever looks at
  // its country and for its owner always.
  vec3 effectRGB;
  if ((mine || (owner != 0u && owner == uint(uHoverOwner + 0.5))) &&
      railroadEffectColor(int(owner), effectRGB)) {
    tint = effectRGB;
    tinted = 1.0;
  }
  // A track that a planned one would follow.
  if (ghostRailType == 7u) {
    tint = vec3(0.2, 0.85, 0.3);
    tinted = shown = 1.0;
  }

  vec4 c = detailMode ? track(railType, f, tint, tinted, tc) : mapLine(railType, f, tint, tinted, tc);
  if (detailMode && c.a < 0.95 && isWater(tc)) {
    vec4 under = bridge(tc, f);
    if (c.a <= 0.0) c = under;
    else c = vec4(mix(BALLAST * 0.8, c.rgb, c.a), 1.0);
  }
  if (c.a <= 0.0) discard;
  fragColor = vec4(c.rgb, c.a * shown * uRailAlpha * uRailFade);
}
`,ea=class{constructor(e,t){this.gl=e,this.chunks=t,this.count=0,this.version=-1,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.corners=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.corners),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.rects=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.rects),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1),e.bindVertexArray(null)}prepare(){if(this.version!==this.chunks.version){this.version=this.chunks.version;let e=new Float32Array(this.chunks.rects());if(this.count=e.length/4,this.count>0){let t=this.gl;t.bindBuffer(t.ARRAY_BUFFER,this.rects),t.bufferData(t.ARRAY_BUFFER,e,t.DYNAMIC_DRAW)}}return this.count>0}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLES,0,6,this.count)}dispose(){let e=this.gl;e.deleteVertexArray(this.vao),e.deleteBuffer(this.corners),e.deleteBuffer(this.rects)}},H=5,ta=class{constructor(e,t,n=0){this.mapW=e,this.mapH=t,this.margin=n,this.version=0,this.across=Math.ceil(e/32),this.down=Math.ceil(t/32),this.held=new Uint8Array(this.across*this.down)}mark(e,t){let n=this.margin,r=Math.min(this.mapW-1,e+n)>>H,i=Math.min(this.mapH-1,t+n)>>H;for(let a=Math.max(0,t-n)>>H;a<=i;a++)for(let t=Math.max(0,e-n)>>H;t<=r;t++){let e=a*this.across+t;this.held[e]!==1&&(this.held[e]=1,this.version++)}}markAll(){this.held.fill(1),this.version++}readRows(e,t=0,n=this.mapH-1){let{mapW:r,mapH:i,margin:a,across:o,held:s}=this,c=Math.max(0,t-a)>>H,l=Math.min(i-1,n+a)>>H;if(l<c)return;let u=new Uint8Array((l-c+1)*o),d=Math.max(0,(c<<H)-a),f=Math.min(i-1,(l+1<<H)-1+a),p=4/e.BYTES_PER_ELEMENT,m=r%p===0&&e.byteOffset%4==0?new Uint32Array(e.buffer,e.byteOffset,r*i/p):null;for(let t=d;t<=f;t++){let n=t*r,i=Math.max(c,Math.max(0,t-a)>>H),s=Math.min(l,t+a>>H);for(let t=0;t<r;t++){if(m!==null&&t%p===0&&m[(n+t)/p]===0){t+=p-1;continue}if(e[n+t]===0)continue;let l=Math.min(r-1,t+a)>>H;for(let e=i;e<=s;e++)for(let n=Math.max(0,t-a)>>H;n<=l;n++)u[(e-c)*o+n]=1}}s.set(u,c*o),this.version++}prune(e){for(let t=0;t<this.held.length;t++)this.held[t]===1&&this.isEmpty(e,t)&&(this.held[t]=0,this.version++)}isEmpty(e,t){let{mapW:n,mapH:r,margin:i,across:a}=this,o=t%a,s=(t-o)/a,c=Math.max(0,(o<<H)-i),l=Math.min(n,(o+1<<H)+i),u=Math.min(r,(s+1<<H)+i);for(let t=Math.max(0,(s<<H)-i);t<u;t++){let r=t*n;for(let t=r+c;t<r+l;t++)if(e[t]!==0)return!1}return!0}rects(){let e=[];for(let t=0;t<this.down;t++)for(let n=0;n<this.across;n++){if(this.held[t*this.across+n]===0)continue;let r=n;for(;n+1<this.across&&this.held[t*this.across+n+1]===1;)n++;e.push(r<<H,t<<H,Math.min(this.mapW,n+1<<H),Math.min(this.mapH,t+1<<H))}return e}},na={from:4,hint:.3,hintAt:5.5,full:14,most:.72};function ra(e){let t=(t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t))),{from:n,hint:r,hintAt:i,full:a,most:o}=na;return r*t(n,i)+(o-r)*t(i,a)}var ia=0,aa=1,oa=2,sa=3,ca=4,la=5;function ua(e,t,n){let r=t%n-e%n,i=(t-t%n)/n-(e-e%n)/n;return r===0?ia:i===0?aa:ia}function da(e,t,n,r){let i=e%r,a=(e-i)/r,o=t%r,s=(t-o)/r,c=n%r,l=(n-c)/r,u=o-i,d=s-a,f=c-o,p=l-s;if(u===f&&d===p)return u===0?ia:aa;if(u===0&&f!==0||u!==0&&f===0){if(u===0&&f===1&&d===-1)return la;if(u===0&&f===-1&&d===-1)return ca;if(u===0&&f===1&&d===1)return sa;if(u===0&&f===-1&&d===1||u===1&&f===0&&p===-1)return oa;if(u===-1&&f===0&&p===-1)return sa;if(u===1&&f===0&&p===1)return ca;if(u===-1&&f===0&&p===1)return la}return ia}var fa=class{constructor(e,t,n,r,i,a,o,s){this.gl=e,this.revealAll=!1,this.liveRailroadRef=null,this.railroadDirty=!1,this.railRowMin=1/0,this.railRowMax=-1,this.ghostChunksDirty=!1,this.ghostTiles=new Map,this.dirtyMinX=1/0,this.dirtyMinY=1/0,this.dirtyMaxX=-1/0,this.dirtyMaxY=-1/0,this.ghostOwnerID=0,this.lastGhostRailPaths=null,this.lastOverlappingRailroads=null,this.localPlayerID=0,this.localRailColor=[.75,.75,.75],this.hoverOwner=0,this.ownsTerrainTex=!0,this.startTime=performance.now(),this.mapW=t,this.mapH=n,this.tileTex=r,this.paletteTex=i,this.effectTex=a,this.settings=s,this.ghostRailData=new Uint8Array(t*n),this.program=S(e,Qi,w($i,{PALETTE_SIZE:b(),RAILROAD_EFFECT_ROW_BASE:40,...N}),`RailroadPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uZoom=e.getUniformLocation(this.program,`uZoom`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uRailDetailZoom=e.getUniformLocation(this.program,`uRailDetailZoom`),this.uRailAlpha=e.getUniformLocation(this.program,`uRailAlpha`),this.uRailFade=e.getUniformLocation(this.program,`uRailFade`),this.uRailThickness=e.getUniformLocation(this.program,`uRailThickness`),this.uGhostOwnerID=e.getUniformLocation(this.program,`uGhostOwnerID`),this.uLocalPlayerID=e.getUniformLocation(this.program,`uLocalPlayerID`),this.uLocalRailColor=e.getUniformLocation(this.program,`uLocalRailColor`),this.uHoverOwner=e.getUniformLocation(this.program,`uHoverOwner`),this.uRevealAll=e.getUniformLocation(this.program,`uRevealAll`),this.uRestAlpha=e.getUniformLocation(this.program,`uRestAlpha`),this.uHasGhost=e.getUniformLocation(this.program,`uHasGhost`),this.uNear=e.getUniformLocation(this.program,`uNear`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uRailroadTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),1),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),2),e.uniform1i(e.getUniformLocation(this.program,`uTerrainTex`),3),e.uniform1i(e.getUniformLocation(this.program,`uGhostRailTex`),4),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),5),e.uniform1f(this.uGhostOwnerID,0),o instanceof Uint8Array?(this.terrainTex=C(e,{width:t,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:o,filter:e.NEAREST}),this.ownsTerrainTex=!0):(this.terrainTex=o,this.ownsTerrainTex=!1),this.railroadTex=C(e,{width:t,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.ghostRailTex=C(e,{width:t,height:n,internalFormat:e.R8UI,format:e.RED_INTEGER,type:e.UNSIGNED_BYTE,data:null,filter:e.NEAREST}),this.chunks=new ta(t,n,1),this.quads=new ea(e,this.chunks)}uploadRailroadState(e,t=0,n=this.mapH-1){let r=this.liveRailroadRef===e;this.liveRailroadRef=e,this.railroadDirty=!0,this.railRowMin=Math.min(this.railRowMin,r?t:0),this.railRowMax=Math.max(this.railRowMax,r?n:this.mapH-1)}railAt(e,t){return(this.liveRailroadRef?.[t*this.mapW+e]??0)!==0}setLocalPlayer(e){this.localPlayerID=e}setLocalRailColor(e,t,n){this.localRailColor=[e,t,n]}setHighlightOwner(e){this.hoverOwner=e}applyTerrainRects(e,t){if(e.length===0)return;let n=this.gl;n.bindTexture(n.TEXTURE_2D,this.terrainTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=0;for(let i of e)n.texSubImage2D(n.TEXTURE_2D,0,i.x,i.y,i.w,i.h,n.RED_INTEGER,n.UNSIGNED_BYTE,t,r),r+=i.w*i.h}updateGhostPreview(e){if(e!==null&&e.ghostRailPaths===this.lastGhostRailPaths&&e.overlappingRailroads===this.lastOverlappingRailroads){this.ghostOwnerID=e.ownerID;return}if(e===null&&this.lastGhostRailPaths===null&&this.lastOverlappingRailroads===null){this.ghostOwnerID=0;return}let t=new Map;if(e){let n=this.mapW*this.mapH;for(let r of e.ghostRailPaths){if(r.length===0)continue;let e=this.computePathOrientations(r);for(let r of e)r.ref>=0&&r.ref<n&&t.set(r.ref,r.type+1)}for(let r of e.overlappingRailroads)r>=0&&r<n&&t.set(r,7);this.ghostOwnerID=e.ownerID,this.lastGhostRailPaths=e.ghostRailPaths,this.lastOverlappingRailroads=e.overlappingRailroads}else this.ghostOwnerID=0,this.lastGhostRailPaths=null,this.lastOverlappingRailroads=null;for(let e of this.ghostTiles.keys())if(!t.has(e)){this.ghostRailData[e]=0;let t=e%this.mapW,n=(e-t)/this.mapW;this.dirtyMinX=Math.min(this.dirtyMinX,t),this.dirtyMaxX=Math.max(this.dirtyMaxX,t),this.dirtyMinY=Math.min(this.dirtyMinY,n),this.dirtyMaxY=Math.max(this.dirtyMaxY,n)}for(let[e,n]of t)if(this.ghostTiles.get(e)!==n){this.ghostRailData[e]=n;let t=e%this.mapW,r=(e-t)/this.mapW;this.dirtyMinX=Math.min(this.dirtyMinX,t),this.dirtyMaxX=Math.max(this.dirtyMaxX,t),this.dirtyMinY=Math.min(this.dirtyMinY,r),this.dirtyMaxY=Math.max(this.dirtyMaxY,r)}this.ghostTiles=t,this.ghostChunksDirty=!0}setRevealAll(e){this.revealAll=e}draw(e,t){let n=this.gl,r=this.settings.railroad;this.flushGhostOps();let i=Math.max(r.railFadeRange,0),a=r.railMinZoom-i,o=i<=0?+(t>=r.railMinZoom):Math.min(1,Math.max(0,(t-a)/i));o<=0||(this.flushRailroads(),this.quads.prepare()&&(n.useProgram(this.program),n.uniformMatrix3fv(this.uCamera,!1,e),n.uniform2f(this.uMapSize,this.mapW,this.mapH),n.uniform1f(this.uZoom,t),n.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),n.uniform1f(this.uRailDetailZoom,r.railDetailZoom),n.uniform1f(this.uRailAlpha,r.railAlpha),n.uniform1f(this.uRailFade,o),n.uniform1f(this.uRailThickness,r.railThickness),n.uniform1f(this.uGhostOwnerID,this.ghostOwnerID),n.uniform1f(this.uLocalPlayerID,this.localPlayerID),n.uniform1f(this.uHoverOwner,this.hoverOwner),n.uniform1f(this.uRevealAll,+!!this.revealAll),n.uniform1f(this.uRestAlpha,r.railRestAlpha),n.uniform1f(this.uNear,ra(t)),n.uniform1f(this.uHasGhost,+(this.ghostTiles.size>0)),n.uniform3f(this.uLocalRailColor,this.localRailColor[0],this.localRailColor[1],this.localRailColor[2]),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.railroadTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.tileTex),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,this.paletteTex),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,this.terrainTex),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,this.ghostRailTex),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,this.effectTex),this.quads.draw(),n.activeTexture(n.TEXTURE0)))}flushRailroads(){let e=this.liveRailroadRef;if(this.railroadDirty&&e!==null){let t=Math.max(0,this.railRowMin),n=Math.min(this.mapH-1,this.railRowMax)-t+1;if(n>0){let r=this.gl;r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.railroadTex),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage2D(r.TEXTURE_2D,0,0,t,this.mapW,n,r.RED_INTEGER,r.UNSIGNED_BYTE,e,t*this.mapW),this.chunks.readRows(e,t,t+n-1),this.ghostTiles.size>0&&(this.ghostChunksDirty=!0)}this.railroadDirty=!1,this.railRowMin=1/0,this.railRowMax=-1}if(this.ghostChunksDirty){this.ghostChunksDirty=!1,this.ghostTiles.size===0&&e!==null&&this.chunks.prune(e);for(let e of this.ghostTiles.keys()){let t=e%this.mapW;this.chunks.mark(t,(e-t)/this.mapW)}}}flushGhostOps(){if(this.dirtyMinX<=this.dirtyMaxX){let e=this.dirtyMaxX-this.dirtyMinX+1,t=this.dirtyMaxY-this.dirtyMinY+1,n=this.dirtyMinY*this.mapW+this.dirtyMinX,r=this.gl;r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,this.ghostRailTex),r.pixelStorei(r.UNPACK_ROW_LENGTH,this.mapW),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage2D(r.TEXTURE_2D,0,this.dirtyMinX,this.dirtyMinY,e,t,r.RED_INTEGER,r.UNSIGNED_BYTE,this.ghostRailData,n),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.activeTexture(r.TEXTURE0),this.dirtyMinX=1/0,this.dirtyMaxX=-1/0,this.dirtyMinY=1/0,this.dirtyMaxY=-1/0}}computePathOrientations(e){if(e.length===0)return[];if(e.length===1)return[{ref:e[0],type:ia}];let t=this.mapW,n=[];n.push({ref:e[0],type:ua(e[0],e[1],t)});for(let r=1;r<e.length-1;r++)n.push({ref:e[r],type:da(e[r-1],e[r],e[r+1],t)});let r=e.length-1;return n.push({ref:e[r],type:ua(e[r],e[r-1],t)}),n}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteTexture(this.railroadTex),e.deleteTexture(this.ghostRailTex),this.ownsTerrainTex&&e.deleteTexture(this.terrainTex),this.quads.dispose()}},pa=function(e){return e[e.None=0]=`None`,e[e.Flood=1]=`Flood`,e[e.Dry=2]=`Dry`,e[e.Fire=3]=`Fire`,e}({}),ma=32,ha=3,U=7,ga=5,_a=256,va={0:0,1:6,2:6,3:90},ya=class{constructor(e,t){this.climate=e,this.hasLand=t,this.cells=null,this.changed=null,this.held=new Map,this.version=0,this.settledAt=-1,this.unsettled=new Set,this.alight=new Set,this.frosts=null,this.rows=0,this.across=Math.ceil(e.width/16),this.down=Math.ceil(e.height/16)}between(e,t){if(t[0]<=e[0]&&t[1]<=e[1])return[];let{frosts:n}=this;if(n===null||!this.charted)return[];let{across:r,down:i,climate:a}=this,o=[];for(let s=0;s<i;s++){let i=s*16<a.equator,c=(s+1)*16>a.equator;for(let a=0;a<r;a++){let l=s*r+a;(i&&this.has(n,l,e[0],t[0])||c&&this.has(n,l,e[1],t[1]))&&o.push(l)}}return o}has(e,t,n,r){let i=Math.min(254,Math.floor(r));for(let r=Math.max(0,Math.floor(n)+1);r<=i;r++)if(e[t*32+(r>>3)]&1<<(r&7))return!0;return!1}get charted(){return this.rows>=this.climate.height}chart(e){let{climate:t,across:n,down:r}=this;if(this.charted)return!1;let i=this.frosts??=new Uint8Array(n*r*32),a=Math.min(t.height,this.rows+e);for(let e=this.rows;e<a;e++){let r=Math.floor(e/16)*n;for(let n=0;n<t.width;n++){let a=t.frost[e*t.width+n];a===255||!this.hasLand(n,e)||(i[(r+Math.floor(n/16))*32+(a>>3)]|=1<<(a&7))}}return this.rows=a,this.charted}at(e){let t=this.cells?.[e*2]??0;return t&8?0:t&U}lay(e,t,n,r){let i=this.cells??=new Uint8Array(this.climate.width*this.climate.height*2);for(let a of t){let t=i[a*2];if((t&15)===e)continue;(t&U)!==e&&(t!==0&&this.count(a,t&U,-1),this.count(a,e,1));let o=e===3?r?.(a)??7:0;this.set(a,e|o<<ga,n)}}kindsOf(e){let t=this.held.get(e),n=0;return t?.forEach((e,t)=>{e>0&&(n|=1<<t)}),n}lift(e,t){let n=this.cells;if(n!==null)for(let r of e){let e=n[r*2];e===0||e&8||this.set(r,e&-17|8,t)}}burning(e,t){let n=this.cells,r=new Set;if(n===null)return r;let{width:i}=this.climate;for(let a of this.alight){if((n[a*2]&15)!=3||(Math.floor(e)-n[a*2+1]&_a-1)>t)continue;let o=a%i,s=(a-o)/i;r.add(Math.floor(s/16)*this.across+Math.floor(o/16))}return r}settle(e,t=1/0){let n=Math.floor(e);if(n===this.settledAt)return;let r=!0;for(let n of[this.unsettled,this.alight]){let i=t;for(let t of n){if(i--<=0){r=!1;break}if(!this.settles(t,e))break;n.delete(t)}}r&&(this.settledAt=n)}settles(e,t){let n=this.cells,r=n[e*2],i=Math.floor(t)-n[e*2+1]&_a-1;if(r&8){if(i<=6)return!1;n[e*2]=0,this.count(e,r&U,-1)}else{if(i<=va[r&U])return!1;n[e*2]=r|16}return this.touch(e),!0}set(e,t,n){let r=this.cells;r[e*2]=t,r[e*2+1]=Math.floor(n)&_a-1,this.unsettled.delete(e),this.alight.delete(e),(t&U)===3?this.alight.add(e):this.unsettled.add(e),this.touch(e)}touch(e){let t=e%this.climate.width,n=(e-t)/this.climate.width,r=this.changed??=[t,n,t+1,n+1];r[0]=Math.min(r[0],t),r[1]=Math.min(r[1],n),r[2]=Math.max(r[2],t+1),r[3]=Math.max(r[3],n+1)}count(e,t,n){let r=e%this.climate.width,i=(e-r)/this.climate.width,a=Math.max(0,Math.floor((r-ha)/16)),o=Math.min(this.across-1,Math.floor((r+ha)/16)),s=Math.max(0,Math.floor((i-ha)/16)),c=Math.min(this.down-1,Math.floor((i+ha)/16));for(let e=s;e<=c;e++)for(let r=a;r<=o;r++){let i=e*this.across+r,a=this.held.get(i);a===void 0&&this.held.set(i,a=new Uint16Array(4)),a[t]+=n,a[t]===+(n>0)&&(this.version++,n<0&&a.every(e=>e===0)&&this.held.delete(i))}}},W=1024,ba=class{constructor(e,t,n){if(this.layers=new Map,this.disposed=!1,this.canvas=null,this.ctx=null,this.gl=e,this.onLayerReady=n,t.length===0){this.tex=this.makeTex(1,1,1);return}this.tex=this.makeTex(W,W,t.length),t.forEach((e,t)=>{this.layers.set(e,t),this.load(e,t)})}get texture(){return this.tex}getLayer(e){return this.layers.get(e)??-1}load(e,t){let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>{this.disposed||this.uploadImage(n,t)&&this.onLayerReady(e,t)},n.onerror=()=>{console.warn(`Skin image failed to load:`,e)},n.src=e}uploadImage(e,t){if(!this.ctx&&(this.canvas=document.createElement(`canvas`),this.canvas.width=this.canvas.height=W,this.ctx=this.canvas.getContext(`2d`,{willReadFrequently:!1}),!this.ctx))return this.canvas=null,!1;this.ctx.clearRect(0,0,W,W);let n=Math.min(1,W/e.naturalWidth,W/e.naturalHeight),r=e.naturalWidth*n|0,i=e.naturalHeight*n|0,a=(W-r)/2|0,o=(W-i)/2|0;this.ctx.drawImage(e,a,o,r,i);let s=this.gl;return s.bindTexture(s.TEXTURE_2D_ARRAY,this.tex),s.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,t,W,W,1,s.RGBA,s.UNSIGNED_BYTE,this.canvas),s.generateMipmap(s.TEXTURE_2D_ARRAY),!0}makeTex(e,t,n){let r=this.gl,i=r.createTexture();return r.bindTexture(r.TEXTURE_2D_ARRAY,i),r.texStorage3D(r.TEXTURE_2D_ARRAY,xa(e,t),r.RGBA8,e,t,n),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D_ARRAY,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),i}dispose(){this.disposed=!0,this.gl.deleteTexture(this.tex),this.layers.clear(),this.canvas=this.ctx=null}};function xa(e,t){return Math.floor(Math.log2(Math.max(e,t)))+1}var Sa=`#version 300 es
precision highp float;

// Composite the reduced-resolution spiral halo buffer over the scene. The
// buffer holds premultiplied color; the composite blends ADDITIVELY
// (ONE, ONE) so the halo reads as emitted light, and bilinear upsampling
// keeps it soft. The sharp core ribbons draw above this at full resolution.

uniform sampler2D uTex;

in vec2 vUV;
out vec4 fragColor;

void main() {
  fragColor = texture(uTex, vUV);
}
`,Ca=`#version 300 es
precision highp float;

// Spiral ribbon shading — a 3D vortex projected onto the map. Spin the helix
// angle with time and derive color (position around the circumference →
// palette, cross-faded) plus a depth cue (cos: segments facing the viewer
// bright, receding ones dark).
//
// Drawn twice per strand (see SpiralRibbonPass) for a glow look — a sharp
// bright core over a soft halo:
//   uCorePass 1: the core ribbon, full resolution, straight alpha into the
//     scene; facing segments get a white-hot center (neon-tube look).
//   uCorePass 0: the halo only, into the reduced-resolution buffer
//     (premultiplied); it is bilinearly upsampled and composited
//     ADDITIVELY over the scene, so it reads as emitted light.

uniform float uTime;       // seconds
uniform float uRotSpeed;   // vortex spin, radians/sec
uniform float uTrailAlpha;
uniform int uColorCount;   // 1..MAX_TRAIL_COLORS colors
uniform vec3 uColors[8];   // palette, wrapped once around the circumference
uniform int uCorePass;     // 1 = full-res core, 0 = low-res glow halo

in float vTheta;
in float vLateral;
out vec4 fragColor;

const float TAU = 6.28318530718;

// Core ribbon profile: opaque within RIB_IN of the strand centerline,
// fading out by RIB_OUT (half-width in tiles). The smoothstep edge doubles
// as anti-aliasing at full resolution.
const float RIB_IN = 0.55;
const float RIB_OUT = 1.0;
// Halo: quadratic falloff to GLOW_OUT tiles with GLOW_STRENGTH peak alpha.
// Composited additively, so crossings and the vortex interior brighten.
const float GLOW_OUT = 3.0;
const float GLOW_STRENGTH = 0.4;
// Core brightness: alpha boost over the plain-trail alpha (a glow's core
// reads as a light source, not a translucent breadcrumb).
const float CORE_ALPHA_BOOST = 1.5;

void main() {
  float d = abs(vLateral);
  float theta = vTheta - uTime * uRotSpeed;
  float f = fract(theta / TAU) * float(uColorCount);
  int i = int(f) % uColorCount;
  int j = (i + 1) % uColorCount;
  float depth = 0.5 + 0.5 * cos(theta);
  vec3 base = mix(uColors[i], uColors[j], fract(f)) * mix(0.55, 1.1, depth);

  if (uCorePass == 1) {
    float core = 1.0 - smoothstep(RIB_IN, RIB_OUT, d);
    if (core <= 0.003) discard;
    // White-hot center, strongest on segments facing the viewer.
    float hot = (1.0 - smoothstep(0.0, RIB_IN, d)) * mix(0.15, 0.55, depth);
    vec3 color = mix(base, vec3(1.0), hot);
    float a = min(uTrailAlpha * CORE_ALPHA_BOOST, 1.0) * core;
    fragColor = vec4(color, a); // straight alpha — scene default blending
  } else {
    float glowFall = 1.0 - smoothstep(0.0, GLOW_OUT, d);
    float glow = GLOW_STRENGTH * glowFall * glowFall;
    if (glow <= 0.003) discard;
    float a = uTrailAlpha * glow;
    fragColor = vec4(base * a, a); // premultiplied — halo buffer
  }
}
`,wa=`#version 300 es
precision highp float;

// Spiral ribbon strip — one strand of a spiral nuke trail. Vertices are
// centerline samples expanded to a fixed-width strip (aSide = ±1); this
// shader swings each sample sideways along its perpendicular by the helix
// offset, so the strip follows the strand. Amplitude ramps 0 → uRadius over
// one pitch behind the head (the cone that converges into the missile) —
// evaluated here from uHeadDist so appended vertices never need rewriting.

layout(location = 0) in vec2 aCenter; // centerline sample (world tiles)
layout(location = 1) in vec2 aPerp;   // unit perpendicular of the path there
layout(location = 2) in float aDist;  // cumulative centerline distance
layout(location = 3) in float aSide;  // ±1 — which edge of the strip

uniform mat3 uCamera;
uniform float uHeadDist;  // cumulative distance at the nuke's head
uniform float uConeLen;   // cone length = one helix pitch, tiles
uniform float uRadius;    // helix amplitude, tiles
uniform float uTwist;     // helix phase advance, radians per tile
uniform float uPhase0;    // this strand's phase offset around the axis
uniform float uHalfWidth; // strip half-width, tiles (covers core + glow)

out float vTheta;   // helix angle at this point (un-spun)
out float vLateral; // signed distance from the strand centerline, tiles

const float HALF_PI = 1.57079632679;

void main() {
  float behind = clamp((uHeadDist - aDist) / uConeLen, 0.0, 1.0);
  float amp = uRadius * sin(HALF_PI * behind);
  float theta = aDist * uTwist + uPhase0;
  float off = amp * sin(theta);

  // Strand tangent = centerline direction + lateral swing rate, so the strip
  // stays perpendicular to the strand even on steep swings and in the cone.
  // d(amp)/d(dist) via behind' = -1/uConeLen inside the cone, 0 past it.
  float ampDeriv = behind < 1.0
      ? -uRadius * HALF_PI * cos(HALF_PI * behind) / uConeLen
      : 0.0;
  float offDeriv = ampDeriv * sin(theta) + amp * uTwist * cos(theta);
  // aPerp = (-dirY, dirX), so the centerline direction is (aPerp.y, -aPerp.x).
  vec2 dir = vec2(aPerp.y, -aPerp.x);
  vec2 tangent = dir + aPerp * offDeriv; // never zero: |dir|=1, aPerp ⊥ dir
  vec2 n = normalize(vec2(-tangent.y, tangent.x));

  vec2 world = aCenter + aPerp * off + n * (aSide * uHalfWidth);
  vec3 clip = uCamera * vec3(world, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vTheta = theta;
  vLateral = aSide * uHalfWidth;
}
`,Ta=6,Ea=1.2,Da=3.2,Oa=2*Math.PI,ka=class{constructor(e,t){this.fbo=null,this.fboTex=null,this.fboW=0,this.fboH=0,this.ribbons=[],this.buffers=new Map,this.vertScratch=new Float32Array(512*2*Ta),this.colorScratch=new Float32Array(24),this.startTime=performance.now(),this.gl=e,this.settings=t,this.program=S(e,wa,Ca,`SpiralRibbonPass.program`);let n=t=>e.getUniformLocation(this.program,t);this.uCamera=n(`uCamera`),this.uHeadDist=n(`uHeadDist`),this.uConeLen=n(`uConeLen`),this.uRadius=n(`uRadius`),this.uTwist=n(`uTwist`),this.uPhase0=n(`uPhase0`),this.uHalfWidth=n(`uHalfWidth`),this.uTime=n(`uTime`),this.uRotSpeed=n(`uRotSpeed`),this.uTrailAlpha=n(`uTrailAlpha`),this.uColorCount=n(`uColorCount`),this.uColors=n(`uColors`),this.uCorePass=n(`uCorePass`),this.compositeProgram=S(e,Pi,Sa,`SpiralRibbonPass.compositeProgram`),e.useProgram(this.compositeProgram),e.uniform1i(e.getUniformLocation(this.compositeProgram,`uTex`),0),this.fsQuadVao=e.createVertexArray(),e.bindVertexArray(this.fsQuadVao);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null)}updateRibbons(e){this.ribbons=e;let t=new Set;for(let n of e)t.add(n.id),this.uploadRibbon(n);for(let[e,n]of this.buffers)t.has(e)||(this.gl.deleteVertexArray(n.vao),this.gl.deleteBuffer(n.vbo),this.buffers.delete(e))}uploadRibbon(e){let t=this.gl,n=this.buffers.get(e.id);if(!n){let r=t.createBuffer(),i=t.createVertexArray();t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,r);let a=Ta*4;t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,a,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,a,8),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,a,16),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,1,t.FLOAT,!1,a,20),t.bindVertexArray(null),n={vao:i,vbo:r,capacityVerts:0,uploadedSamples:0},this.buffers.set(e.id,n)}if(e.sampleCount<=n.uploadedSamples)return;let r=e.sampleCount*2;if(t.bindBuffer(t.ARRAY_BUFFER,n.vbo),r>n.capacityVerts){let e=Math.max(n.capacityVerts,512);for(;e<r;)e*=2;t.bufferData(t.ARRAY_BUFFER,e*Ta*4,t.DYNAMIC_DRAW),n.capacityVerts=e,n.uploadedSamples=0}let i=n.uploadedSamples,a=e.sampleCount-i,o=this.expandSamples(e.samples,i,a);t.bufferSubData(t.ARRAY_BUFFER,i*2*Ta*4,o),n.uploadedSamples=e.sampleCount}expandSamples(e,t,n){let r=n*2*Ta;if(this.vertScratch.length<r){let e=this.vertScratch.length;for(;e<r;)e*=2;this.vertScratch=new Float32Array(e)}let i=this.vertScratch,a=0;for(let r=0;r<n;r++){let n=(t+r)*5;for(let t=-1;t<=1;t+=2)i[a++]=e[n],i[a++]=e[n+1],i[a++]=e[n+2],i[a++]=e[n+3],i[a++]=e[n+4],i[a++]=t}return i.subarray(0,r)}draw(e){let t=!1;for(let e of this.ribbons)if(e.sampleCount>=2){t=!0;break}t&&(this.renderBuffer(e),this.composite(),this.drawCores(e))}ensureTarget(e,t){if(this.fbo!==null&&e===this.fboW&&t===this.fboH)return;let n=this.gl;this.fboTex===null&&(this.fboTex=n.createTexture(),this.fbo=n.createFramebuffer()),n.bindTexture(n.TEXTURE_2D,this.fboTex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,this.fbo),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.fboTex,0),n.bindFramebuffer(n.FRAMEBUFFER,null),this.fboW=e,this.fboH=t}renderBuffer(e){let t=this.gl,n=this.settings.mapOverlay.spiralResolutionScale,r=Math.max(1,Math.round(t.drawingBufferWidth*n)),i=Math.max(1,Math.round(t.drawingBufferHeight*n));this.ensureTarget(r,i);let a=t.getParameter(t.FRAMEBUFFER_BINDING),o=t.getParameter(t.VIEWPORT);t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,r,i),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.drawStrips(e,0,Da),t.bindFramebuffer(t.FRAMEBUFFER,a),t.viewport(o[0],o[1],o[2],o[3]),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA)}drawStrips(e,t,n){let r=this.gl;r.useProgram(this.program),r.uniformMatrix3fv(this.uCamera,!1,e),r.uniform1i(this.uCorePass,t),r.uniform1f(this.uHalfWidth,n),r.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),r.uniform1f(this.uTrailAlpha,this.settings.mapOverlay.trailAlpha);for(let e of this.ribbons){if(e.sampleCount<2)continue;let t=this.buffers.get(e.id);if(!t)continue;r.uniform1f(this.uHeadDist,e.headDist),r.uniform1f(this.uConeLen,Oa/e.twist),r.uniform1f(this.uRadius,e.radius),r.uniform1f(this.uTwist,e.twist),r.uniform1f(this.uRotSpeed,e.rotationSpeed);let n=Math.min(e.colors.length,8);for(let t=0;t<n;t++)this.colorScratch[t*3]=e.colors[t][0],this.colorScratch[t*3+1]=e.colors[t][1],this.colorScratch[t*3+2]=e.colors[t][2];r.uniform1i(this.uColorCount,n),r.uniform3fv(this.uColors,this.colorScratch),r.bindVertexArray(t.vao);let i=Math.min(e.sampleCount,t.uploadedSamples)*2;for(let t=0;t<e.strands;t++)r.uniform1f(this.uPhase0,t*Oa/e.strands),r.drawArrays(r.TRIANGLE_STRIP,0,i)}}composite(){let e=this.gl;e.useProgram(this.compositeProgram),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.fboTex),e.blendFunc(e.ONE,e.ONE),e.bindVertexArray(this.fsQuadVao),e.drawArrays(e.TRIANGLES,0,6),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA)}drawCores(e){this.drawStrips(e,1,Ea)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteProgram(this.compositeProgram),e.deleteVertexArray(this.fsQuadVao);for(let t of this.buffers.values())e.deleteVertexArray(t.vao),e.deleteBuffer(t.vbo);this.buffers.clear(),this.fbo&&e.deleteFramebuffer(this.fbo),this.fboTex&&e.deleteTexture(this.fboTex)}},Aa=`// How big the token of a building is on the screen, where it lies and whether
// there is room for it: read by the token itself and by the level written
// beside it. Sizes and zooms are in CSS pixels.
//
// A late game has over a thousand buildings: the map comes first. From afar a
// building is a pip of its country's dark shade; nearer, a small pin at the
// foot of its picture. No two of them ever overlap: the one that matters less
// waits until the map is close enough for both.

uniform float uZoom;                 // screen pixels a tile
uniform float uDpr;                  // screen pixels a CSS pixel
uniform float uIconSize;
uniform float uPipScale;
uniform float uPinScale;
uniform vec2  uPinZooms;             // where a pip begins to become a pin, and is one
uniform float uQuiet;                // empty space kept round other countries' pips
uniform float uTokenScales[ATLAS_COLS];
uniform float uLocalPlayerID;
uniform float uHoverOwner;           // whose land the cursor is on (0: nobody's)
uniform float uEvery;                // 1: all of them, room or not

// Tiles from a building's own tile to the foot of its picture (Plan.ts).
const float TOKEN_FOOT = 1.7;

// 0: a pip over its building; 1: a pin at its foot, out of the picture's way.
float tokenPinned() {
  return smoothstep(uPinZooms.x, uPinZooms.y, uZoom / uDpr);
}

// Mine, or of the country the cursor is on.
bool tokenLookedAt(float owner) {
  return abs(owner - uLocalPlayerID) < 0.5 || (uHoverOwner > 0.5 && abs(owner - uHoverOwner) < 0.5);
}

// Screen pixels across. A great city's is larger than a village's.
float tokenSize(int col, float level) {
  float grown = 1.0 + (col == 0 ? 0.3 : 0.15) * (1.0 - 1.0 / (1.0 + max(level - 1.0, 0.0) * 0.22));
  float pin = uPinScale * mix(1.0, uTokenScales[col], 0.6) * (1.0 + 0.3 * smoothstep(8.0, 16.0, uZoom / uDpr));
  float pip = uPipScale * uTokenScales[col];
  return uIconSize * uDpr * grown * mix(pip, pin, tokenPinned());
}

// 0..1: whether it shows, \`room\` tiles away from the nearest that matters more.
float tokenShown(float size, float room, float owner) {
  if (uEvery > 0.5) return 1.0;
  float quiet = tokenLookedAt(owner) ? 1.0 : mix(uQuiet, 3.0, smoothstep(1.2, 4.0, uZoom / uDpr));
  return smoothstep(0.94, 1.06, room * uZoom / (size + quiet * uDpr));
}

// Tiles from the middle of the building's tile to the middle of its token.
vec2 tokenOffset(float size) {
  return vec2(0.0, tokenPinned() * (TOKEN_FOOT + (size * 0.5 + 1.0) / uZoom));
}
`,G=[Te,le,Me,me,ie,ne,we,ge,xe,...Se],K=G.length,ja=e=>G.indexOf(e),Ma=[ge,...Se,me,xe,Me,le,ie,we,ne,Te].map(ja),Na=G.map((e,t)=>Ma.indexOf(t));function Pa(e){return new Map(e.map(e=>[e,ja(e)]).filter(([,e])=>e>=0))}function Fa(e){return e.replace(`//#token`,Aa)}function Ia(e,t){let n=T(e,t),r=new Float32Array(K);return(t,{zoom:i,mine:a,hovered:o,every:s})=>{G.forEach((e,n)=>{r[n]=(t.shapes[e]??t.shapes.Resource).scale}),e.uniform1f(n(`uZoom`),i),e.uniform1f(n(`uDpr`),R()),e.uniform1f(n(`uIconSize`),t.iconSize),e.uniform1f(n(`uPipScale`),t.pipScale),e.uniform1f(n(`uPinScale`),t.pinScale),t.crowdControl?e.uniform2f(n(`uPinZooms`),t.pinFromZoom,t.pinAtZoom):e.uniform2f(n(`uPinZooms`),-2,-1),e.uniform1f(n(`uQuiet`),t.quiet),e.uniform1fv(n(`uTokenScales`),r),e.uniform1f(n(`uLocalPlayerID`),a),e.uniform1f(n(`uHoverOwner`),o),e.uniform1f(n(`uEvery`),s||!t.crowdControl?1:0)}}var La=1.7,Ra=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},za=(e,t,n)=>e+(t-e)*n;function Ba(e,{zoom:t,mine:n,hovered:r,every:i},{column:a,level:o,owner:s,room:c}){let l=G[a],u=(e.shapes[l]??e.shapes.Resource).scale,[d,f]=e.crowdControl?[e.pinFromZoom,e.pinAtZoom]:[-2,-1],p=Ra(d,f,t),m=1+(a===0?.3:.15)*(1-1/(1+Math.max(o-1,0)*.22)),h=e.pinScale*za(1,u,.6)*(1+.3*Ra(8,16,t)),g=e.iconSize*m*za(e.pipScale*u,h,p),_=p*(La+(g*.5+1)/t),ee=i||!e.crowdControl,te=s===n||r>0&&s===r;if(ee)return{size:g,down:_,shown:!0};if(t<e.worldZoom&&!te&&n!==0)return{size:g,down:_,shown:!1};let v=te?1:za(e.quiet,3,Ra(1.2,4,t));return{size:g,down:_,shown:c*t>=g+v}}var q=16;function Va(e){let t=new Float32Array(e.length).fill(96),n=1,r=1;for(let{x:t,y:i}of e)n=Math.max(n,Math.floor(t/q)+1),r=Math.max(r,Math.floor(i/q)+1);let i=new Int32Array(n*r),a=new Int32Array(e.length),o=Math.ceil(96/q);return e.forEach(({x:s,y:c},l)=>{let u=Math.floor(s/q),d=Math.floor(c/q),f=9216;for(let t=0;t<=o;t++){let o=(t-1)*q;if(t>1&&o*o>=f)break;let l=Math.min(r-1,d+t);for(let r=Math.max(0,d-t);r<=l;r++){let o=r===d-t||r===d+t?1:Math.max(1,2*t);for(let l=u-t;l<=u+t;l+=o)if(!(l<0||l>=n))for(let t=i[r*n+l];t!==0;t=a[t-1]){let n=s-e[t-1].x,r=c-e[t-1].y;f=Math.min(f,n*n+r*r)}}}t[l]=Math.sqrt(f);let p=d*n+u;a[l]=i[p],i[p]=l+1}),t}var Ha=`#version 300 es
precision highp float;

uniform sampler2D uPalette;
uniform sampler2D uAtlas;
uniform sampler2D uAffiliation;   // 256×2 RGBA8 — row 1 = unit affiliation
uniform sampler2D uEffect;        // RGBA32F — shared effect palette, keyed by
                                  //   ownerID. The structures block starts at row
                                  //   STRUCT_EFFECT_ROW_BASE; same layout as
                                  //   trail.frag.glsl (row r = color r's rgb;
                                  //   row 0.a = count, 1.a = styleId,
                                  //   2.a = scalar0, 3.a = scalar1)
uniform float uTime;              // seconds, for animated effect styles
uniform float uHoverOwner;        // smallID of the hovered territory's owner
                                  //   (0 = none) — gates the structures effect
uniform float uDpr;
uniform float uGhostAlpha;       // 1.0 = normal, <1.0 = ghost transparency
uniform vec3  uOutlineColor;     // ghost outline color (vec3(0) = no outline)
uniform int   uAltView;
uniform int   uHighlightMask;   // bitmask of atlas columns to highlight (0 = off)
uniform float uHighlightOutlineW; // outline width for highlighted structures
uniform float uHighlightDimAlpha; // alpha multiplier for non-highlighted structures
uniform float uFillDarken;      // HSV value multiplier on icon fill
uniform float uBorderDarken;    // HSV value multiplier on icon border
uniform float uIconAlpha;       // global multiplier on final icon alpha
uniform vec3  uIconColor;       // color of the inner icon glyph (was white)
uniform float uIconDarken;      // >0: glyph = darkened player color instead of uIconColor
uniform float uLocalPlayerID;

in vec2  vLocalPos;
in vec2  vAtlasUV;
flat in float vOwnerID;
flat in float vState;             // a kind of ring + how much of it is lit
                                  //   (StructureRings.ts)
flat in float vMarkedForDeletion;
flat in float vAtlasIdx;
flat in float vSize;
flat in float vPinned;
flat in float vPresence;         // its opacity, less for another country's

out vec4 fragColor;

vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

vec3 hsv2rgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}

vec3 darken(vec3 rgb, float vScale) {
  vec3 hsv = rgb2hsv(rgb);
  hsv.z *= vScale;
  return hsv2rgb(hsv);
}

// The owner's structures cosmetic color, if equipped. Reads the structures
// block of the shared effect palette; the gradient/transition math mirrors
// trail.frag.glsl so the same catalog attributes look identical on both.
// Returns false when the owner has no structures effect (count 0).
bool structuresEffectColor(int owner, out vec3 color) {
  const int rowBase = STRUCT_EFFECT_ROW_BASE;
  int count = int(texelFetch(uEffect, ivec2(owner, rowBase), 0).a + 0.5);
  if (count <= 0) return false;
  if (count == 1) {
    // Single color — flat recolor.
    color = texelFetch(uEffect, ivec2(owner, rowBase), 0).rgb;
  } else if (int(texelFetch(uEffect, ivec2(owner, rowBase + 1), 0).a + 0.5) == 1) {
    // transition — one color at a time, cross-fading through the list.
    // frequency = color changes per second.
    float frequency = texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a;
    float t = uTime * frequency;
    int i = int(t) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(t));
  } else {
    // gradient — the palette spans the icon's diagonal once, so the whole
    // gradient is visible across the shape (world-space banding like the
    // trail's would put the entire icon inside one band and read as a flat
    // color). It scrolls along the diagonal at the trail-equivalent pace:
    // one full slide every colorSize · count / movementSpeed seconds,
    // so both knobs keep their trail timing semantics.
    float colorSize = max(texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a, 0.001);
    float movementSpeed = texelFetch(uEffect, ivec2(owner, rowBase + 3), 0).a;
    float dn = (vLocalPos.x + vLocalPos.y) * 0.5; // icon diagonal, -0.5..0.5
    float phase =
      fract(dn - uTime * movementSpeed / (colorSize * float(count)));
    float f = phase * float(count);
    int i = int(f) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(f));
  }
  return true;
}

#define PI 3.14159265

const int BUILDING = 1;
const int OUTAGE = 2;
const int RELOADING = 3;
const int DEMOLITION = 4;
const int POWER_CUT = 5;
const int CLOSED = 6;

// Signed distance to regular polygon edge.
// R = circumradius (center-to-vertex), n = sides, rot = rotation in radians.
// Returns negative inside, positive outside.
float sdPolygon(vec2 p, float R, float n, float rot) {
  float an = PI / n;
  float a = atan(p.y, p.x) - rot;
  a = mod(a + an, 2.0 * an) - an;
  return length(p) * cos(a) - R * cos(an);
}

float sdBox(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

// A silhouette of its own for each kind of building, told apart when it is
// ten pixels wide and no icon shows. y grows downward.
// Atlas indices: 0=City, 1=Port, 2=Factory, 3=DefensePost, 4=SAM, 5=Silo,
// 6=Airport, 7=Farm, 8=Coastal battery, 9..17=resource sites.
float shapeSDF(vec2 p, float R) {
  int kind = int(vAtlasIdx + 0.5);
  if (kind == 0) return length(p) - R;                 // City: a full disc
  if (kind == 1) {                                     // Port: a hull
    vec2 q = vec2(p.x, p.y + R * 0.12);
    float hull = q.y < 0.0 ? sdBox(q + vec2(0.0, R * 0.32), vec2(R * 0.98, R * 0.32))
                           : length(q) - R * 0.98;
    return hull;
  }
  if (kind == 2) {                                     // Factory: a cog
    float teeth = smoothstep(-0.35, 0.35, cos(atan(p.y, p.x) * 8.0));
    return length(p) - R * mix(0.82, 1.02, teeth);
  }
  if (kind == 3) {                                     // Defense post: a shield
    vec2 q = vec2(abs(p.x), p.y + R * 0.1);
    return q.y < 0.0 ? sdBox(q + vec2(0.0, R * 0.38), vec2(R * 0.84, R * 0.4))
                     : length(q + vec2(R * 0.3, 0.0)) - R * 1.14;
  }
  if (kind == 4)                                       // SAM: a square, corners cut
    return max(sdBox(p, vec2(R * 0.88)), (abs(p.x) + abs(p.y)) * 0.7071 - R * 1.02);
  if (kind == 5)                                       // Silo: a warning triangle
    return max(sdPolygon(p - vec2(0.0, R * 0.2), R * 1.3, 3.0, -PI * 0.5), length(p) - R * 1.03);
  if (kind == 6)                                       // Airport: a wide pill
    return sdBox(p, vec2(R * 0.5, 0.0)) - R * 0.68;
  if (kind == 7) {                                     // Farm: a barn
    float walls = sdBox(p - vec2(0.0, R * 0.3), vec2(R * 0.82, R * 0.56));
    float roof = max(dot(vec2(abs(p.x), -p.y), vec2(0.5736, 0.8192)) - R * 0.78, p.y);
    return min(walls, roof);
  }
  if (kind == 8)                                       // Coastal battery: a dome
    return max(length(p - vec2(0.0, R * 0.36)) - R * 1.0, p.y - R * 0.6);
  return sdPolygon(p, R, 4.0, 0.0);                    // Resource site: a diamond
}

// The icon of each trade has its own light: the colour of what it makes.
vec3 tradeTint() {
  int kind = int(vAtlasIdx + 0.5);
  if (kind == 0) return vec3(1.0, 0.97, 0.88);
  if (kind == 1) return vec3(0.72, 0.87, 1.0);
  if (kind == 2) return vec3(1.0, 0.79, 0.6);
  if (kind == 3) return vec3(0.9, 0.93, 0.72);
  if (kind == 4) return vec3(0.8, 0.93, 0.62);
  if (kind == 5) return vec3(1.0, 0.68, 0.62);
  if (kind == 6) return vec3(0.8, 0.95, 1.0);
  if (kind == 7) return vec3(1.0, 0.88, 0.5);
  if (kind == 8) return vec3(0.9, 0.93, 0.72);
  return vec3(1.0, 0.92, 0.72);
}

void main() {
  int ring = int(vState);
  float dist = length(vLocalPos);
  float radius = 0.45;
  // Never less than a pixel and a half, never thicker than on a full token.
  float borderWidth = clamp(1.5 / vSize, 0.05, 0.12);

  float sdf = shapeSDF(vLocalPos, radius);
  float fw = fwidth(dist);

  // When highlight is active, expand the region to include the outer outline band.
  float highlightOutlineW = uHighlightMask != 0 ? max(uHighlightOutlineW, 2.5 / vSize) : 0.0;
  float outerAlpha = 1.0 - smoothstep(-fw, fw, sdf - highlightOutlineW);

  // SovNation 3D: each structure is a thick token standing on the map. Its
  // side shows below the face (y grows downward on screen) and it casts a
  // soft shadow to the lower right, away from the light.
  float th = 0.075;
  float sdfSide = min(shapeSDF(vLocalPos - vec2(0.0, th * 0.5), radius),
                      shapeSDF(vLocalPos - vec2(0.0, th), radius));
  float sideAlpha = 1.0 - smoothstep(-fw, fw, sdfSide);
  float sdfShadow = shapeSDF(vLocalPos - vec2(0.06, th + 0.05), radius);
  float shadowAlpha = 0.34 * (1.0 - smoothstep(-0.03, 0.09, sdfShadow));

  if (outerAlpha <= 0.0 && sideAlpha <= 0.0 && shadowAlpha <= 0.004) discard;

  float borderMask = 1.0 - smoothstep(-fw, fw, sdf + borderWidth);

  // Player color
  vec4 fillColor;
  vec4 borderColor;

  if (uAltView != 0 && ring != BUILDING) {
    vec3 ac = texelFetch(uAffiliation, ivec2(int(vOwnerID), 1), 0).rgb;
    fillColor = vec4(darken(ac, uFillDarken), 1.0);
    borderColor = vec4(darken(ac, uBorderDarken), 1.0);
  } else if (ring == BUILDING) {
    fillColor = vec4(198.0/255.0, 198.0/255.0, 198.0/255.0, 1.0);
    borderColor = vec4(127.0/255.0, 127.0/255.0, 127.0/255.0, 1.0);
  } else {
    int owner = int(vOwnerID + 0.5);
    int local = int(uLocalPlayerID);
    float u = (vOwnerID + 0.5) / float(PALETTE_SIZE);
    fillColor = texture(uPalette, vec2(u, 0.25));
    // if local player, use territory color because the border color is grey
    borderColor = texture(uPalette, vec2(u, owner == local ? 0.25 : 0.75));
    // Darken via HSV value so hue/saturation stay intact
    // vScale < 1.0 = darker, > 1.0 = brighter
    fillColor.rgb = darken(fillColor.rgb, uFillDarken);
    borderColor.rgb = darken(borderColor.rgb, uBorderDarken);
    fillColor.a = 1.0;
    borderColor.a = 1.0;
  }

  // structures cosmetic: recolor the fill with the owner's effect (raw catalog
  // colors, like trails — no darken) while their territory is hovered. The
  // local player's own effect always shows — touch devices never hover, and
  // buyers should see what they paid for. The border keeps the player color
  // so ownership stays readable. Skipped for alt view and construction gray.
  bool effectActive = false;
  if (uAltView == 0 && ring != BUILDING && ring != OUTAGE && ring < POWER_CUT) {
    int effOwner = int(vOwnerID + 0.5);
    if ((effOwner == int(uHoverOwner + 0.5) ||
         effOwner == int(uLocalPlayerID)) && effOwner > 0) {
      vec3 effectRGB;
      if (structuresEffectColor(effOwner, effectRGB)) {
        fillColor.rgb = effectRGB;
        effectActive = true;
      }
    }
  }

  bool off = ring == OUTAGE || ring == POWER_CUT;
  if (ring != BUILDING) fillColor.rgb *= 1.0 - 0.42 * vPinned;
  if (off) {
    // Switched off: no colour left but a trace of its owner's.
    fillColor.rgb = mix(vec3(dot(fillColor.rgb, vec3(0.299, 0.587, 0.114))), fillColor.rgb, 0.25) * 0.55;
  }

  if (ring == CLOSED) {
    // Nothing comes or goes: half its colour left.
    fillColor.rgb = mix(vec3(dot(fillColor.rgb, vec3(0.299, 0.587, 0.114))), fillColor.rgb, 0.5) * 0.8;
  }

  vec4 bgColor = mix(borderColor, fillColor, borderMask);
  // Lit from the upper left: the face brightens toward the top, the rim
  // catches light on its upper-left edge and falls dark on the lower right.
  vec2 nrm = dist > 1e-4 ? vLocalPos / dist : vec2(0.0);
  float rimLight = dot(nrm, normalize(vec2(-0.6, -0.8)));
  float onRim = 1.0 - borderMask;
  bgColor.rgb *= 1.0 + onRim * 0.28 * rimLight;
  bgColor.rgb *= 1.0 + (1.0 - onRim) * (-vLocalPos.y) * 0.32;

  // Sample icon from atlas (white on transparent)
  // Only on a token large enough for it to be read
  float iconAlpha = 0.0;
  float legible = smoothstep(9.0, 12.5, vSize / uDpr);
  if (legible > 0.0) {
    // Clamp UV to this atlas column to prevent bleeding into neighbours
    // when uIconFill shrinks the icon (expanding UV range beyond column).
    float colStart = vAtlasIdx / float(ATLAS_COLS);
    float colEnd = (vAtlasIdx + 1.0) / float(ATLAS_COLS);
    vec2 safeUV = vec2(clamp(vAtlasUV.x, colStart, colEnd), clamp(vAtlasUV.y, 0.0, 1.0));
    vec4 iconSample = texture(uAtlas, safeUV);
    // Zero out icon outside the valid UV region (clamped pixels would repeat the edge)
    float inBounds = step(colStart, vAtlasUV.x) * step(vAtlasUV.x, colEnd)
                   * step(0.0, vAtlasUV.y) * step(vAtlasUV.y, 1.0);
    // Clip to fill area so icon doesn't bleed into the border ring.
    iconAlpha = iconSample.a * borderMask * inBounds * legible;
  }

  // Composite: tinted icon over player-colored shape.
  // Classic icons (uIconDarken > 0) tint the glyph with a darkened player
  // color. When the shape itself is already dark, that darkened glyph blends
  // into the shape (and the dark territory behind it) and becomes unreadable —
  // so flip the glyph to the light icon color when the fill is too dark.
  // While the structures effect is animating the fill, the flip becomes a
  // smooth luminance fade so the glyph cross-fades instead of snapping;
  // without the effect this is the classic hard threshold, pixel-identical
  // to having no cosmetic equipped.
  vec3 glyphColor = uIconColor * tradeTint();
  if (off) glyphColor = vec3(0.62, 0.62, 0.7);
  else if (uIconDarken > 0.0) {
    float fillLum = dot(fillColor.rgb, vec3(0.299, 0.587, 0.114));
    if (effectActive) {
      float t = smoothstep(0.25, 0.45, fillLum); // 0 = dark fill → light glyph
      glyphColor = mix(uIconColor, darken(fillColor.rgb, uIconDarken), t);
    } else {
      glyphColor =
        fillLum < 0.25 ? uIconColor : darken(fillColor.rgb, uIconDarken);
    }
  }
  // On something as small as a pin, only light on dark can be read.
  if (!off) glyphColor = mix(glyphColor, tradeTint(), vPinned);
  vec3 finalRGB = mix(bgColor.rgb, glyphColor, iconAlpha);

  // SovNation: a captured structure converting: a gold ring sweeps round
  // it as it comes over, over a darker track.
  if (vMarkedForDeletion >= 2.0) {
    float p = vMarkedForDeletion - 2.0;
    float ringR = radius * 0.82;
    float ringW = max(radius * 0.11, fw * 1.5);
    float onRing = 1.0 - smoothstep(ringW - fw, ringW + fw, abs(dist - ringR));
    // Clockwise from the top.
    float a = atan(vLocalPos.x, -vLocalPos.y) / 6.2831853 + 0.5;
    float filled = step(a, p);
    vec3 ringColor = mix(vec3(0.18, 0.12, 0.22), vec3(0.95, 0.78, 0.38), filled);
    finalRGB = mix(finalRGB, ringColor, onRing * 0.95);
    // Shape dimmed a little: not yours to use yet.
    finalRGB *= 1.0 - 0.18 * (1.0 - onRing);
  }

  // What it counts: a ring along its edge that fills or runs out, clockwise
  // from the top.
  if (ring != 0 && ring < POWER_CUT) {
    vec3 color = ring == BUILDING ? vec3(1.0, 0.8, 0.26)
               : ring == OUTAGE ? vec3(0.62, 0.9, 1.0)
               : ring == RELOADING ? vec3(1.0, 0.56, 0.32) : vec3(1.0, 0.3, 0.28);
    float ringW = max(radius * 0.1, fw * 1.4);
    float onRing = 1.0 - smoothstep(ringW - fw, ringW + fw, abs(sdf + ringW * 1.3));
    float a = atan(vLocalPos.x, -vLocalPos.y) / 6.2831853;
    float lit = step(a < 0.0 ? a + 1.0 : a, fract(vState));
    finalRGB = mix(finalRGB, mix(vec3(0.16, 0.13, 0.22), color, lit), onRing * 0.95);
  }

  // Closed: a bordeaux bar right across it, cream at its edges.
  if (ring == CLOSED) {
    float across = abs(vLocalPos.x + vLocalPos.y) * 0.7071;
    float barW = max(radius * 0.17, fw * 1.1);
    float rimW = barW + max(radius * 0.1, fw * 0.9);
    finalRGB = mix(finalRGB, vec3(0.93, 0.88, 0.8), 1.0 - smoothstep(rimW - fw, rimW + fw, across));
    finalRGB = mix(finalRGB, vec3(0.5, 0.13, 0.22), 1.0 - smoothstep(barW - fw, barW + fw, across));
  }

  // Red X overlay for units marked for deletion
  if (vMarkedForDeletion > 0.5 && vMarkedForDeletion < 1.5) {
    float lineW = max(0.025, fw * 1.5);
    float d1 = abs(vLocalPos.x - vLocalPos.y) * 0.7071; // dist to y=x diagonal
    float d2 = abs(vLocalPos.x + vLocalPos.y) * 0.7071; // dist to y=-x diagonal
    float dMin = min(d1, d2);
    // Extend arms close to the circle edge
    float maskR = max(radius * 1.55, fw * 6.0);
    float mask = 1.0 - smoothstep(maskR - fw, maskR, dist);
    float xLine = (1.0 - smoothstep(lineW - fw, lineW + fw, dMin)) * mask;
    finalRGB = mix(finalRGB, vec3(1.0, 0.25, 0.25), xLine * 0.95);
  }

  // Ghost tint — blend entire surface toward uOutlineColor when non-zero
  float tintActive = step(0.01, dot(uOutlineColor, uOutlineColor));
  finalRGB = mix(finalRGB, uOutlineColor, tintActive * 0.5);

  float finalAlpha = bgColor.a * outerAlpha * uGhostAlpha * uIconAlpha;

  // Build-button hover highlight: white outline on matching types, dim the rest
  if (uHighlightMask != 0) {
    int bit = 1 << int(vAtlasIdx + 0.5);
    if ((uHighlightMask & bit) != 0) {
      // White outline band outside the shape edge (matches game's OutlineFilter)
      float shapeEdge = 1.0 - smoothstep(-fw, fw, sdf);           // 1 inside shape, 0 outside
      float expandedEdge = 1.0 - smoothstep(-fw, fw, sdf - highlightOutlineW); // includes outline band
      float outlineBand = expandedEdge - shapeEdge;                // 1 in outline region only
      finalRGB = mix(finalRGB, vec3(1.0), outlineBand);
      finalAlpha = max(finalAlpha, outlineBand);
    } else {
      finalAlpha *= uHighlightDimAlpha;
    }
  }

  // Under the face: the token's side (the rim colour in shade, a little
  // lighter toward its middle) over its cast shadow.
  float faceA = outerAlpha <= 0.0 ? 0.0 : finalAlpha;
  float underScale = uGhostAlpha * uIconAlpha *
      (uHighlightMask != 0 && (uHighlightMask & (1 << int(vAtlasIdx + 0.5))) == 0
           ? uHighlightDimAlpha : 1.0);
  vec3 sideRGB = borderColor.rgb * (0.5 + 0.18 * (1.0 - abs(vLocalPos.x) / radius));
  float sideA = sideAlpha * underScale;
  float shA = shadowAlpha * underScale * (1.0 - sideAlpha);
  vec3 underRGB = sideA > 0.0 ? sideRGB : vec3(0.05, 0.03, 0.08);
  float underA = max(sideA, shA);
  float outA = faceA + underA * (1.0 - faceA);
  if (outA <= 0.002) discard;
  vec3 outRGB = (finalRGB * faceA + underRGB * underA * (1.0 - faceA)) / outA;
  fragColor = vec4(outRGB, outA * vPresence);
}
`,Ua=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

layout(location = 1) in vec4 aInst0; // x, y, ownerID, state (see StructurePass.ts)
layout(location = 2) in vec4 aInst1; // atlasIdx, markedForDeletion, level, room (TokenRoom.ts)

uniform mat3  uCamera;

//#token

// SovNation: seen from this far, only my buildings and those of the country
// under the cursor are drawn (0: all of them).
uniform float uWorldZoom;
uniform float uIconFills[ATLAS_COLS];

out vec2  vLocalPos;
out vec2  vAtlasUV;
flat out float vOwnerID;
flat out float vState;
flat out float vMarkedForDeletion;
flat out float vAtlasIdx;
flat out float vSize;                // screen pixels across
flat out float vPinned;              // 0 a pip, 1 a pin
flat out float vPresence;            // its opacity

void main() {
  vOwnerID = aInst0.z;
  vState = aInst0.w;
  vMarkedForDeletion = aInst1.y;
  vAtlasIdx = aInst1.x;

  int col = int(aInst1.x);
  vSize = tokenSize(col, aInst1.z);
  float css = uZoom / uDpr;
  bool watched = tokenLookedAt(aInst0.z);
  float shown = tokenShown(vSize, aInst1.w, aInst0.z);
  // What is happening to it now is told whatever stands beside it: taken or
  // switched off, anybody's; its other rings, mine only.
  int ring = int(aInst0.w);
  bool told = (ring != 0 && ring < POWER_CUT) || aInst1.y > 0.0;
  if (aInst1.y >= 2.0 || ring == OUTAGE || (watched && told)) shown = 1.0;
  if (css < uWorldZoom && !watched) shown = 0.0;
  if (shown < 0.01) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // off screen
    return;
  }
  // The others' are quieter than what I look at.
  vPresence = shown * (watched || uEvery > 0.5 ? 1.0 : mix(0.75, 0.94, smoothstep(1.2, 3.5, css)));
  vPinned = tokenPinned();

  // SovNation: the quad is a little larger than the shape so the token's
  // side and its cast shadow fit (see the fragment shader).
  const float PAD = 1.36;
  vec2 center = aInst0.xy + 0.5 + tokenOffset(vSize);
  vec2 worldPos = center + (aPos - 0.5) * vSize / uZoom * PAD;

  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);

  vLocalPos = (aPos - 0.5) * PAD;

  // The icon fills this share of its token, a little more on a small pin.
  float fill = uIconFills[col] * mix(1.0, 1.12, tokenPinned());
  vec2 cell = 0.5 + (aPos - 0.5) * PAD / fill;
  vAtlasUV = vec2((aInst1.x + cell.x) / float(ATLAS_COLS), cell.y);
}
`,Wa=a(`atlases/icon-atlas.png`),J=8,Y=J*4,Ga=3,Ka=class{constructor(e,t,n,r,i,a){this.config=a,this.localPlayerID=0,this.startTime=performance.now(),this.hoverOwner=0,this.placing=!1,this.affiliationTex=null,this.altView=!1,this.instanceCount=0,this.highlightMask=0,this.ghost=null,this.ghostBuf=new Float32Array(J),this.under=(e,t)=>Ln.Nothing,this.ids=[],this.outages=new Map,this.rooms=new Map,this.roomsOf=``,this.gl=e,this.settings=i,this.mapW=t.mapWidth,this.paletteTex=n,this.effectTex=r,this.typeToAtlasCol=Pa(t.unitTypes),this.program=S(e,w(Fa(Ua),{ATLAS_COLS:K,OUTAGE:F.Outage,POWER_CUT:F.PowerCut,CLOSED:F.Closed}),w(Ha,{PALETTE_SIZE:b(),ATLAS_COLS:K,STRUCT_EFFECT_ROW_BASE:16}),`StructurePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.sendToken=Ia(e,this.program),this.uWorldZoom=e.getUniformLocation(this.program,`uWorldZoom`),this.uIconFills=e.getUniformLocation(this.program,`uIconFills`),this.uGhostAlpha=e.getUniformLocation(this.program,`uGhostAlpha`),this.uOutlineColor=e.getUniformLocation(this.program,`uOutlineColor`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),this.uHighlightMask=e.getUniformLocation(this.program,`uHighlightMask`),this.uHighlightOutlineW=e.getUniformLocation(this.program,`uHighlightOutlineW`),this.uHighlightDimAlpha=e.getUniformLocation(this.program,`uHighlightDimAlpha`),this.uFillDarken=e.getUniformLocation(this.program,`uFillDarken`),this.uBorderDarken=e.getUniformLocation(this.program,`uBorderDarken`),this.uIconAlpha=e.getUniformLocation(this.program,`uIconAlpha`),this.uIconColor=e.getUniformLocation(this.program,`uIconColor`),this.uIconDarken=e.getUniformLocation(this.program,`uIconDarken`),this.uTime=e.getUniformLocation(this.program,`uTime`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),0),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),2),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),3),e.uniform1f(this.uGhostAlpha,1),e.uniform3f(this.uOutlineColor,0,0,0),e.uniform1i(this.uHighlightMask,0),this.atlasTex=e.createTexture(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.atlasTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.loadAtlas();let o=e.createBuffer();this.instanceBuf=new z(e,o,2048,J),this.ghostInstanceBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.ghostInstanceBuf),e.bufferData(e.ARRAY_BUFFER,Y,e.DYNAMIC_DRAW),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.instanceBuf.buffer),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Y,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Y,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}async loadAtlas(){let e=new Image;e.crossOrigin=`anonymous`,e.src=Wa,await e.decode();let t=this.gl;t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.atlasTex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR)}setLocalPlayer(e){this.localPlayerID=e}setPlacing(e){this.placing=e}setHighlightOwner(e){this.hoverOwner=e}setUnder(e){this.under=e}updateStructures(e,t=0){this.outages.clear();let n=new Uint32Array(K+1);for(let t of mn(e)){let e=this.typeToAtlasCol.get(t.unitType);t.isActive&&e!==void 0&&n[Na[e]+1]++}for(let e=0;e<K;e++)n[e+1]+=n[e];let r=n[K];this.instanceBuf.ensureCapacity(r);for(let r of mn(e)){if(!r.isActive)continue;let e=this.typeToAtlasCol.get(r.unitType);if(e===void 0)continue;let i=n[Na[e]]++;this.ids[i]=r.id;let a=i*J,o=r.pos%this.mapW,s=(r.pos-o)/this.mapW;this.instanceBuf.float32[a+0]=o,this.instanceBuf.float32[a+1]=s,this.dress(r,i,t),this.instanceBuf.float32[a+4]=e,this.instanceBuf.float32[a+6]=r.level}this.instanceCount=r,this.makeRoom(e),this.send(0,r-1)}at(e,t,n,r=7){let i=this.instanceBuf.float32,a=this.settings.structure,o={zoom:n,mine:this.localPlayerID,hovered:this.hoverOwner,every:this.placing||this.highlightMask!==0},s=Math.max(r,a.iconSize)/n+8,c=null,l=1;for(let u=0;u<this.instanceCount;u++){let d=u*J,f=i[d]+.5-e,p=i[d+1]+.5-t;if(Math.abs(f)>s||Math.abs(p)>s)continue;let{size:m,down:h,shown:g}=Ba(a,o,{owner:i[d+2],column:i[d+4],level:i[d+6],room:i[d+7]});if(!g&&i[d+5]<2&&i[d+3]!==F.Outage)continue;let _=Math.hypot(f,p+h)*n/Math.max(r,m/2);_>l||(l=_,c=this.ids[u])}return c}roomOf(e){return this.rooms.get(e)??0}makeRoom(e){let{ids:t,instanceCount:n,localPlayerID:r}=this,i=this.instanceBuf.float32,a=r;for(let e=0;e<n;e++){let n=e*J,o=i[n+2]===r?7:3;a=Math.imul(a,31)+t[e]*o+i[n+6]|0}let o=`${n}:${a}`;if(o!==this.roomsOf){this.roomsOf=o;let e=Array.from({length:n},(e,n)=>{let a=n*J,o=(i[a+2]===r&&r!==0?1e6:0)+Na[i[a+4]]*1e3+i[a+6];return{x:i[a],y:i[a+1],id:t[n],rank:o}}).sort((e,t)=>t.rank-e.rank||e.id-t.id);this.rooms.clear(),Va(e).forEach((t,n)=>this.rooms.set(e[n].id,t))}for(let e=0;e<n;e++)i[e*J+7]=this.roomOf(t[e])}turnRings(e,t){let n=this.instanceBuf.float32,r=1/0,i=-1,a=!1;for(let o=0;o<this.instanceCount;o++){let s=o*J,c=this.outages.get(o)?.dark;if(n[s+3]===F.None&&n[s+5]<2&&c===void 0&&(o+t)%Ga!==0)continue;let l=e.get(this.ids[o]);l!==void 0&&(this.dress(l,o,t)&&(r=Math.min(r,o),i=o),(this.outages.get(o)?.dark??!1)!==(c??!1)&&(a=!0))}return this.send(r,i),a}dress(e,t,n){let r=this.instanceBuf.float32,i=t*J;Wn(e,n)?this.outages.set(t,{dark:n<(e.disabledEnd??0)}):this.outages.delete(t);let[a,o,s]=[r[i+2],r[i+3],r[i+5]],c=e.conversionStart??null,l=e.conversionEnd??null,u=c!==null&&l!==null&&l>c&&n<l;r[i+2]=u&&e.lastOwnerID!==null?e.lastOwnerID:e.ownerID;let d=this.under(e.ownerID,n);return r[i+3]=Un(e,n,this.config,d),r[i+5]=u?2+Math.min(.999,Math.max(0,(n-c)/(l-c))):e.markedForDeletion===!1?0:1,r[i+2]!==a||r[i+3]!==o||r[i+5]!==s}send(e,t){if(t<e)return;let{gl:n}=this,r=e*J;n.bindBuffer(n.ARRAY_BUFFER,this.instanceBuf.buffer),n.bufferSubData(n.ARRAY_BUFFER,r*4,this.instanceBuf.float32,r,(t-e+1)*J)}updateGhostPreview(e){this.ghost=e}setAltView(e){this.altView=e}setHighlightTypes(e){let t=0;if(e)for(let n of e){let e=this.typeToAtlasCol.get(n);e!==void 0&&(t|=1<<e)}this.highlightMask=t}setAffiliationTex(e){this.affiliationTex=e}draw(e,t){let n=this.ghost!==null&&this.typeToAtlasCol.has(this.ghost.ghostType);if(this.instanceCount===0&&!n)return;let r=this.gl;r.useProgram(this.program);let i=this.settings.structure;r.uniformMatrix3fv(this.uCamera,!1,e);let a=this.placing||this.highlightMask!==0;this.sendToken(i,{zoom:t,every:a,mine:this.localPlayerID,hovered:this.hoverOwner});let o=a||this.localPlayerID===0||!i.crowdControl;r.uniform1f(this.uWorldZoom,o?0:i.worldZoom);let s=G.map(e=>(i.shapes[e]??i.shapes.Resource).iconFill);if(r.uniform1fv(this.uIconFills,s),r.uniform1i(this.uAltView,this.altView&&this.settings.altView.recolorStructures?1:0),r.uniform1i(this.uHighlightMask,this.highlightMask),r.uniform1f(this.uHighlightOutlineW,i.highlightOutlineWidth),r.uniform1f(this.uHighlightDimAlpha,i.highlightDimAlpha),r.uniform1f(this.uFillDarken,i.fillDarken),r.uniform1f(this.uBorderDarken,i.borderDarken),r.uniform1f(this.uIconAlpha,i.iconAlpha),r.uniform3f(this.uIconColor,i.iconR,i.iconG,i.iconB),r.uniform1f(this.uIconDarken,i.iconDarken),r.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.paletteTex),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,this.atlasTex),this.affiliationTex&&(r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,this.affiliationTex)),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,this.effectTex),r.bindVertexArray(this.vao),this.instanceCount>0&&(r.uniform1f(this.uGhostAlpha,1),r.uniform3f(this.uOutlineColor,0,0,0),r.drawArraysInstanced(r.TRIANGLES,0,6,this.instanceCount)),n){let e=this.ghost,t=this.typeToAtlasCol.get(e.ghostType);if(r.bindBuffer(r.ARRAY_BUFFER,this.ghostInstanceBuf),r.vertexAttribPointer(1,4,r.FLOAT,!1,Y,0),r.vertexAttribPointer(2,4,r.FLOAT,!1,Y,16),e.canUpgrade&&e.upgradeTargetTile!==null){let n=e.upgradeTargetTile%this.mapW,i=(e.upgradeTargetTile-n)/this.mapW;this.ghostBuf[0]=n,this.ghostBuf[1]=i,this.ghostBuf[2]=e.ownerID,this.ghostBuf[3]=0,this.ghostBuf[4]=t,this.ghostBuf[5]=0,this.ghostBuf[6]=1,this.ghostBuf[7]=96,r.bufferSubData(r.ARRAY_BUFFER,0,this.ghostBuf),r.uniform1f(this.uGhostAlpha,.6),r.uniform3f(this.uOutlineColor,0,.8,0),r.drawArraysInstanced(r.TRIANGLES,0,6,1)}this.ghostBuf[0]=e.tileX,this.ghostBuf[1]=e.tileY,this.ghostBuf[2]=e.ownerID,this.ghostBuf[3]=0,this.ghostBuf[4]=t,this.ghostBuf[5]=0,this.ghostBuf[6]=1,this.ghostBuf[7]=96,r.bufferSubData(r.ARRAY_BUFFER,0,this.ghostBuf),r.uniform1f(this.uGhostAlpha,.5),e.canUpgrade?r.uniform3f(this.uOutlineColor,0,.8,0):e.canBuild?r.uniform3f(this.uOutlineColor,0,0,0):r.uniform3f(this.uOutlineColor,.8,.2,.2),r.drawArraysInstanced(r.TRIANGLES,0,6,1),r.bindBuffer(r.ARRAY_BUFFER,this.instanceBuf.buffer),r.vertexAttribPointer(1,4,r.FLOAT,!1,Y,0),r.vertexAttribPointer(2,4,r.FLOAT,!1,Y,16)}}dispose(){let e=this.gl;e.deleteProgram(this.program),this.instanceBuf.dispose(),this.ghostInstanceBuf&&e.deleteBuffer(this.ghostInstanceBuf),e.deleteVertexArray(this.vao),e.deleteTexture(this.atlasTex)}},qa=`#version 300 es
precision highp float;
precision highp usampler2D;
precision highp sampler2DArray;

uniform usampler2D uTileTex;      // R16UI — tile state per cell
uniform sampler2D  uPalette;      // RGBA32F — player colors
uniform sampler2D  uPatternMeta;  // RGBA32F — 1D buffer, 1 px per owner. R=hasPattern, G=width, B=height, A=scale
uniform usampler2D uPatternData;  // R8UI    — 2D buffer, row per owner, bytes for bitmask
uniform sampler2DArray uSkinAtlas; // RGBA8 — per-skin PNG layer, tiled via REPEAT wrap
uniform usampler2D uSkinLayer;    // R8UI — 1D buffer, 1 px per owner. 0=no skin, otherwise layer+1
uniform usampler2D uSkinAnchor;   // RG16UI — 1D buffer, anchor tile (cx, cy) per owner. (0,0) = world origin
uniform int uShowPatterns;
uniform int uIsTeamMode;          // 1 = teams (tint skin by team color), 0 = FFA (raw skin colors)
const float SKIN_DIM = 1024.0;    // atlas cell size in tiles — must match SkinAtlasArray.SKIN_DIM

uniform vec2 uMapSize;
uniform int uAltView;
uniform float uStaleNukeBase;
uniform float uStaleNukeVariation;
uniform float uStaleNukeAlpha;
uniform vec3 uStaleNukeColor;
uniform sampler2D uHeatTex;        // R8 — 1 where a bomb just fell, 0 once cold
uniform float uSeconds;
uniform uint uHighlightOwner;      // 0 = no highlight; otherwise smallID of hovered owner
uniform float uHighlightBrighten;  // hover contrast boost strength; 0 = disabled
uniform float uSaturation;         // 1 = full color, 0 = grayscale
uniform float uTerritoryAlpha;     // absolute fill opacity; 1 = fully opaque
uniform sampler2D uAffiliation;    // RGBA8 — alt-view relation colors (row 0)
uniform float uAltFillAlpha;       // alt-view translucent fill opacity

in vec2 vWorldPos;
out vec4 fragColor;

#include_ramp

float hash(vec2 p) {
  return fract(sin(dot(mod(p, 289.0), vec2(12.9898, 78.233))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Where a bomb fell: ash in the map's own pixels, split by cracks. They glow
// while the ground is hot and go out one after the other; cold, only a few
// embers are left to breathe in the dark.
vec3 burntLand(float heat) {
  float px = fwidth(vWorldPos.x) < 0.4 ? 0.5 : 1.0;
  vec2 w = floor(vWorldPos / px) * px;
  float grain = hash(w * 2.0);
  // Turned and bent, so that nothing lines up with the map's rows.
  vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * w;
  q += 5.0 * (vec2(noise(q * 0.11), noise(q * 0.11 + 31.0)) - 0.5);
  float soil = noise(q * 0.13) * 0.6 + noise(q * 0.43) * 0.4;
  float shade = floor((soil * 0.95 + grain * 0.16) * 7.0) / 7.0;
  vec3 c = (uStaleNukeColor + uStaleNukeBase + grain * uStaleNukeVariation) *
           (0.42 + 1.3 * shade);
  // Pale ash gathers in the hollows, soot everywhere else.
  if (soil > 0.62 && grain > 0.45) c = mix(c, vec3(0.6, 0.54, 0.55), 0.28);
  // Fresh from the fire, the ground itself still glows, in patches.
  float live = heat * 1.5 - 0.8 - soil * 0.6 + grain * 0.14;
  if (live > 0.0) c = fireStep(clamp(0.86 - live * 0.62, 0.52, 0.86));

  // Two sets of cracks: the great ones, and a web of small ones between.
  float great = abs(noise(q * 0.12 + 57.0) - 0.5);
  float small = abs(noise(q * 0.31 + 11.0) - 0.5) * 2.2;
  float gap = min(great, small);
  float wide = 0.012 + 0.03 * heat;
  if (gap < wide) {
    // Each part of the land cools at its own pace.
    float left = heat * 1.35 - noise(q * 0.045 + 90.0) * 0.55 - gap / wide * 0.22;
    left += 0.07 * sin(uSeconds * 1.7 + noise(q * 0.08) * 20.0) * heat;
    c = left > 0.0 ? fireStep(clamp(0.84 - left * 0.72, 0.1, 0.84)) : c * 0.42;
  }
  float ember = hash(w * 2.0 + 71.0);
  if (ember > 0.99 - heat * 0.03) {
    float breath = 0.5 + 0.5 * sin(uSeconds * (0.6 + 2.0 * grain) + grain * 40.0);
    if (breath > 0.6) c = fireStep(0.74 - 0.4 * (breath - 0.6) - 0.35 * heat);
  }
  return c;
}

void main() {
  ivec2 tc = ivec2(floor(vWorldPos));
  if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y))
    discard;

  uint raw = texelFetch(uTileTex, tc, 0).r;
  uint owner = raw & uint(OWNER_MASK);
  bool fallout = (raw & (1u << FALLOUT_BIT)) != 0u;

  if (owner == 0u && !fallout) discard;

  // --- Stale-nuke ground (any fallout tile, owned or not) ---
  // Renders for owned tiles too so the player's territory color can't bleed
  // through dim/transparent spots in the fallout bloom above.
  if (fallout) {
    float heat = texelFetch(uHeatTex, tc, 0).r;
    fragColor = vec4(burntLand(heat), uStaleNukeAlpha);
    return;
  }

  // Alt-view: translucent fill in the owner's relation color (matches the
  // border color BorderStampPass draws in alt-view).
  if (uAltView != 0) {
    vec3 rel = texelFetch(uAffiliation, ivec2(int(owner), 0), 0).rgb;
    fragColor = vec4(rel, uAltFillAlpha);
    return;
  }

  // --- Territory fill (owned, not fallout) ---
  float u = (float(owner) + 0.5) / float(PALETTE_SIZE);
  vec4 color = texture(uPalette, vec2(u, 0.25));

  // The mercenaries' cloth (view/GreyArmy.ts): stains of dust, always shown.
  vec4 cloth = texelFetch(uPatternMeta, ivec2(int(owner), 0), 0);
  if (cloth.a < 0.0) {
    int spot = (tc.y % int(cloth.b)) * int(cloth.g) + tc.x % int(cloth.g);
    uint stains = texelFetch(uPatternData, ivec2(spot >> 3, int(owner)), 0).r;
    if ((stains & (1u << uint(spot & 7))) != 0u) {
      color.rgb = min(color.rgb * vec3(1.46, 1.31, 1.0), vec3(1.0));
    }
  }

  // uShowPatterns gates both skins and patterns — they're the same
  // "decorate the territory fill" feature from the user's perspective.
  uint skinLayerPlus1 =
    uShowPatterns == 1
      ? texelFetch(uSkinLayer, ivec2(int(owner), 0), 0).r
      : 0u;
  if (skinLayerPlus1 > 0u) {
    // Skin overrides pattern entirely (mutually exclusive). The image is a
    // single stamp centered at the player's spawn tile — UVs outside [0,1]
    // are treated as transparent so tiles beyond the image bounds fall back
    // to the regular palette color. (0,0) anchor sentinel = world origin.
    uvec2 anchor = texelFetch(uSkinAnchor, ivec2(int(owner), 0), 0).rg;
    vec2 anchorOffset = (anchor == uvec2(0u)) ? vec2(0.0) : vec2(anchor);

    vec2 skinUV = (vec2(tc) - anchorOffset) / vec2(SKIN_DIM) + vec2(0.5);
    vec4 skin = texture(uSkinAtlas, vec3(skinUV, float(skinLayerPlus1) - 1.0));
    bool inBounds =
      skinUV.x >= 0.0 && skinUV.x <= 1.0 &&
      skinUV.y >= 0.0 && skinUV.y <= 1.0;
    float skinAlpha = inBounds ? skin.a : 0.0;
    // Transparent (or out-of-bounds) pixels fall through to the player color;
    // opaque pixels show the skin (tinted by team color in team games).
    vec3 skinColor = (uIsTeamMode == 1) ? color.rgb * skin.rgb : skin.rgb;
    color.rgb = mix(color.rgb, skinColor, skinAlpha);
  } else if (uShowPatterns == 1) {
    vec4 meta = cloth;
    if (meta.r > 0.0 && meta.a >= 0.0) {
      int pWidth = int(meta.g);
      int pHeight = int(meta.b);
      int pScale = int(meta.a);

      int px = tc.x >> pScale;
      int py = tc.y >> pScale;
      int mx = ((px % pWidth) + pWidth) % pWidth;
      int my = ((py % pHeight) + pHeight) % pHeight;
      int bitIndex = my * pWidth + mx;
      int byteIndex = bitIndex >> 3;

      uint patternByte = texelFetch(uPatternData, ivec2(byteIndex, int(owner)), 0).r;
      bool isPrimary = (patternByte & (1u << uint(bitIndex & 7))) == 0u;

      if (!isPrimary) {
        color = texture(uPalette, vec2(u, 0.75));
      }
    }
  }

  // Hover highlight: boost contrast on the hovered player's tiles, pushing
  // channels away from mid-gray. uHighlightBrighten is the strength; 0 disables.
  if (uHighlightOwner != 0u && owner == uHighlightOwner && uHighlightBrighten > 0.0) {
    float contrast = 1.0 + uHighlightBrighten;
    color.rgb = clamp((color.rgb - 0.5) * contrast + 0.5, 0.0, 1.0);
  }

  // Adjust how saturated the fill is by blending toward its luminance.
  if (uSaturation != 1.0) {
    float luma = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    color.rgb = mix(vec3(luma), color.rgb, uSaturation);
  }

  color.a = uTerritoryAlpha;

  fragColor = color;
}
`,Ja=`#version 300 es
precision highp float;
precision highp int;

flat in uint vState;

// R16UI color attachment — integer output type required.
layout(location = 0) out uvec4 fragColor;

void main() {
  fragColor = uvec4(vState, 0u, 0u, 0u);
}
`,Ya=`#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec2 aPos;    // tile coord (integer in [0, mapW) × [0, mapH))
layout(location = 1) in float aState; // R16UI state value (passed as float, fits in 16 bits exactly)

uniform vec2 uMapSize;

flat out uint vState;

void main() {
  // Position the point at the center of the target pixel so a 1×1 point
  // rasterizes into exactly that texel.
  vec2 ndc = ((aPos + 0.5) / uMapSize) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
  vState = uint(aState);
}
`,Xa=3,Za=4096,Qa=class{constructor(e,t,n,r){this.patchCount=0,this.patchCapacity=Za,this.gpuCapacityBytes=0,this.gl=e,this.mapW=t,this.mapH=n,this.target=r,this.program=S(e,Ya,Ja,`TileScatterPass`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.fbo=e.createFramebuffer(),this.vbo=e.createBuffer(),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo);let i=Xa*4;e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,i,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,i,8),e.bindVertexArray(null),this.patchData=new Float32Array(Za*Xa)}push(e,t,n){this.patchCount>=this.patchCapacity&&this.grow();let r=this.patchCount*Xa;this.patchData[r]=e,this.patchData[r+1]=t,this.patchData[r+2]=n,this.patchCount++}get count(){return this.patchCount}clear(){this.patchCount=0}flush(){if(this.patchCount===0)return;let e=this.gl,t=this.patchCount*Xa,n=t*4,r=this.patchData.subarray(0,t);e.bindBuffer(e.ARRAY_BUFFER,this.vbo),n>this.gpuCapacityBytes?(e.bufferData(e.ARRAY_BUFFER,r,e.STREAM_DRAW),this.gpuCapacityBytes=n):e.bufferSubData(e.ARRAY_BUFFER,0,r),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.target,0),e.viewport(0,0,this.mapW,this.mapH),e.disable(e.BLEND),e.useProgram(this.program),e.uniform2f(this.uMapSize,this.mapW,this.mapH),e.bindVertexArray(this.vao),e.drawArrays(e.POINTS,0,this.patchCount),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),this.patchCount=0}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteFramebuffer(this.fbo),e.deleteBuffer(this.vbo),e.deleteVertexArray(this.vao)}grow(){let e=this.patchCapacity*2,t=new Float32Array(e*Xa);t.set(this.patchData),this.patchData=t,this.patchCapacity=e}};function $a(e){for(let t=0;t<e.length;t++)if(e[t]&8192)return!0;return!1}var eo=30,to=1e3,no=class{constructor(e,t,n,r,i,a,o,s,c,l,u){this.startTime=performance.now(),this.highlightOwner=0,this.isTeamMode=!1,this.affiliationTex=null,this.heatTex=null,this.altView=!1,this.tilesDirty=!1,this.falloutTouched=!1,this.fullUploadPending=!1,this.borderPatchConsumer=null,this.dripBuckets=[],this.currentBucket=0,this.lastDrainAt=0,this.fires=[],this.waiting=new Map,this.slices=new Map,this.gl=e,this.settings=u,this.mapW=t,this.mapH=n,this.tileTex=r,this.paletteTex=i,this.patternMetaTex=a,this.patternDataTex=o,this.skinAtlasTex=s,this.skinLayerTex=c,this.skinAnchorTex=l,this.cpuTileState=new Uint16Array(t*n),this.nBuckets=Math.max(1,u.tileDrip.bucketCount|0);for(let e=0;e<this.nBuckets;e++)this.dripBuckets.push([]);this.program=S(e,Ni,w(Tn(qa),{PALETTE_SIZE:b(),...N}),`TerritoryPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),this.uStaleNukeBase=e.getUniformLocation(this.program,`uStaleNukeBase`),this.uStaleNukeVariation=e.getUniformLocation(this.program,`uStaleNukeVariation`),this.uStaleNukeAlpha=e.getUniformLocation(this.program,`uStaleNukeAlpha`),this.uStaleNukeColor=e.getUniformLocation(this.program,`uStaleNukeColor`),this.uSeconds=e.getUniformLocation(this.program,`uSeconds`),this.uHighlightOwner=e.getUniformLocation(this.program,`uHighlightOwner`),this.uHighlightBrighten=e.getUniformLocation(this.program,`uHighlightBrighten`),this.uShowPatterns=e.getUniformLocation(this.program,`uShowPatterns`),this.uIsTeamMode=e.getUniformLocation(this.program,`uIsTeamMode`),this.uSaturation=e.getUniformLocation(this.program,`uSaturation`),this.uTerritoryAlpha=e.getUniformLocation(this.program,`uTerritoryAlpha`),this.uAltFillAlpha=e.getUniformLocation(this.program,`uAltFillAlpha`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTileTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),1),e.uniform1i(e.getUniformLocation(this.program,`uPatternMeta`),2),e.uniform1i(e.getUniformLocation(this.program,`uPatternData`),3),e.uniform1i(e.getUniformLocation(this.program,`uSkinAtlas`),4),e.uniform1i(e.getUniformLocation(this.program,`uSkinLayer`),5),e.uniform1i(e.getUniformLocation(this.program,`uSkinAnchor`),6),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),9),e.uniform1i(e.getUniformLocation(this.program,`uHeatTex`),10),this.vao=tt(e,t,n),this.scatter=new Qa(e,t,n,r)}setLiveRef(e){let t=$a(this.cpuTileState);this.cpuTileState.set(e),this.clearDripBuckets(),this.scatter.clear(),this.fullUploadPending=!0,this.tilesDirty=!0,(t||$a(e))&&(this.falloutTouched=!0)}ownerAt(e,t){return e<0||t<0||e>=this.mapW||t>=this.mapH?0:this.cpuTileState[t*this.mapW+e]&M}ownersAlong(e,t,n){let{cpuTileState:r,mapW:i}=this,a=(e+1)*i;for(let o=e*i,s=0;o<a;o+=t,s++)n[s]=r[o]&M}setBorderPatchConsumer(e){this.borderPatchConsumer=e}applyLiveDelta(e,t){let n=this.nBuckets,r=this.dripBuckets;for(let i=0;i<t.length;i++){let a=t[i];r[(a*2654435761>>>0)%n].push(a,e[a])}performance.now()-this.lastDrainAt>to&&this.flushAllDripBuckets()}drainDripBucket(){let e=performance.now(),t=this.lastDrainAt;this.lastDrainAt=e;let n=t===0?1:Math.round((e-t)/(1e3/60)),r=Math.max(1,Math.min(this.nBuckets,n));for(let e=0;e<r;e++)this.drainOneBucket();this.burnOn(e)}show(e,t){let n=this.cpuTileState[e];if((n^t)&8192&&(this.falloutTouched=!0),this.cpuTileState[e]=t,this.fullUploadPending)return;let r=e%this.mapW,i=(e-r)/this.mapW;this.scatter.push(r,i,t),this.borderPatchConsumer?.(r,i,n&M,t&M)}scorch(e,t,n,r,i){let a=performance.now();this.fires=this.fires.filter(e=>e.until>a),this.fires.push({x:e,y:t,reach:n,from:a+r*1e3,perTile:i*1e3/n,until:a+(r+i)*1e3})}waits(e,t){if(this.waiting.size>0&&this.waiting.has(e))return this.waiting.set(e,t),!0;if(this.fires.length===0||!(t&8192)||this.cpuTileState[e]&8192)return!1;let n=e%this.mapW,r=(e-n)/this.mapW,i=performance.now(),a=1/0;for(let e of this.fires){let t=Math.hypot(n-e.x,r-e.y);t>e.reach*1.15||(a=Math.min(a,e.from+t*e.perTile))}if(a===1/0||a<=i)return!1;this.waiting.set(e,t);let o=Math.ceil(a/eo),s=this.slices.get(o);return s===void 0?this.slices.set(o,[e]):s.push(e),!0}burnOn(e){if(this.waiting.size!==0){for(let[t,n]of this.slices)if(!(t*eo>e)){for(let e of n)this.show(e,this.waiting.get(e)),this.waiting.delete(e);this.slices.delete(t),this.tilesDirty=!0}}}forgetFires(){this.waiting.clear(),this.slices.clear(),this.fires=[]}drainOneBucket(){let e=this.dripBuckets[this.currentBucket];if(e.length>0){for(let t=0;t<e.length;t+=2)this.waits(e[t],e[t+1])||this.show(e[t],e[t+1]);e.length=0,this.tilesDirty=!0}this.currentBucket=(this.currentBucket+1)%this.nBuckets}flushAllDripBuckets(){let e=this.waiting.size>0;for(let[e,t]of this.waiting)this.show(e,t);this.forgetFires();for(let t=0;t<this.nBuckets;t++){let n=this.dripBuckets[t];if(n.length!==0){e=!0;for(let e=0;e<n.length;e+=2)this.show(n[e],n[e+1]);n.length=0}}e&&(this.tilesDirty=!0)}clearDripBuckets(){this.forgetFires();for(let e=0;e<this.nBuckets;e++)this.dripBuckets[e].length=0;this.currentBucket=0}consumeFalloutTouched(){let e=this.falloutTouched;return this.falloutTouched=!1,e}flushTileTexture(){if(!this.tilesDirty)return`none`;let e=this.gl;return this.fullUploadPending?(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.tileTex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,this.mapW,this.mapH,e.RED_INTEGER,e.UNSIGNED_SHORT,this.cpuTileState),this.scatter.clear(),this.fullUploadPending=!1,this.tilesDirty=!1,`full`):this.scatter.count>0?(this.scatter.flush(),this.tilesDirty=!1,`scatter`):(this.tilesDirty=!1,`none`)}setAltView(e){this.altView=e}setSkinAtlas(e){this.skinAtlasTex=e}setTeamMode(e){this.isTeamMode=e}setHighlightOwner(e){this.highlightOwner=e}setHeatTex(e){this.heatTex=e}setAffiliationTex(e){this.affiliationTex=e}draw(e){this.flushTileTexture();let t=this.gl,n=this.settings.mapOverlay;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1i(this.uAltView,+!!this.altView),t.uniform1f(this.uStaleNukeBase,n.staleNukeBase),t.uniform1f(this.uStaleNukeVariation,n.staleNukeVariation),t.uniform1f(this.uStaleNukeAlpha,n.staleNukeAlpha),t.uniform3f(this.uStaleNukeColor,n.staleNukeR,n.staleNukeG,n.staleNukeB),t.uniform1ui(this.uHighlightOwner,this.highlightOwner),t.uniform1f(this.uHighlightBrighten,n.highlightFillBrighten),t.uniform1i(this.uShowPatterns,+!!this.settings.passEnabled.territoryPatterns),t.uniform1i(this.uIsTeamMode,+!!this.isTeamMode),t.uniform1f(this.uSaturation,n.territorySaturation),t.uniform1f(this.uTerritoryAlpha,n.territoryAlpha),t.uniform1f(this.uAltFillAlpha,this.settings.altView.fillAlpha),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tileTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.patternMetaTex),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.patternDataTex),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D_ARRAY,this.skinAtlasTex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.skinLayerTex),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,this.skinAnchorTex),this.affiliationTex&&(t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),t.activeTexture(t.TEXTURE10),t.bindTexture(t.TEXTURE_2D,this.heatTex??this.paletteTex),t.uniform1f(this.uSeconds,(performance.now()-this.startTime)/1e3%3600),t.bindVertexArray(this.vao),t.drawArrays(t.TRIANGLES,0,6)}dispose(){let e=this.gl;e.deleteProgram(this.program),e.deleteVertexArray(this.vao),this.scatter.dispose()}},ro=`#version 300 es
precision highp float;
precision highp usampler2D;

uniform usampler2D uTrailTex;     // R16UI — trail texel: owner smallID (bits 0-11)
                                  //   + nuke bit (bit 12); 0 = no trail
uniform sampler2D  uPalette;      // RGBA32F — player colors
uniform sampler2D  uAffiliation;  // RGBA8 — affiliation colors (row 0 = border, row 1 = unit)
uniform sampler2D  uEffect;       // RGBA32F — trail effect, keyed by ownerID. Stacked blocks
                                  //   of MAX_TRAIL_COLORS rows: block 0 = transportShipTrail,
                                  //   block 1 = nukeTrail. Within a block (rowBase = block start):
                                  //   row r = color r's rgb; spare alphas hold scalars:
                                  //   row 0.a = color count (0 = no effect → territory color),
                                  //   row 1.a = styleId (0 = gradient, 1 = transition, 2 = spiral),
                                  //   row 2.a = scalar0 (gradient colorSize / transition freq),
                                  //   row 3.a = scalar1 (gradient movementSpeed)
uniform vec2 uMapSize;
uniform float uTrailAlpha;
uniform float uTime;              // seconds, for animated effect styles
uniform int uAltView;

in vec2 vWorldPos;
out vec4 fragColor;

void main() {
  ivec2 tc = ivec2(floor(vWorldPos));
  if (tc.x < 0 || tc.y < 0 || tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y))
    discard;

  uint trailVal = texelFetch(uTrailTex, tc, 0).r;
  uint owner = trailVal & 0xFFFu;       // bits 0-11 = owner smallID
  if (owner == 0u) discard;
  uint isNuke = (trailVal >> 12) & 1u;  // bit 12 = nuke trail

  vec3 color;
  if (uAltView != 0) {
    // Alt view recolors everything by affiliation — effects stay off so the
    // strategic overlay reads consistently.
    color = texelFetch(uAffiliation, ivec2(int(owner), 1), 0).rgb;
  } else {
    int o = int(owner);
    // Boat trails read block 0; nuke trails read block 1 (rows offset by
    // MAX_TRAIL_COLORS). The effect attributes are otherwise identical.
    int rowBase = isNuke == 1u ? MAX_TRAIL_COLORS : 0;
    int count = int(texelFetch(uEffect, ivec2(o, rowBase), 0).a + 0.5);
    if (count <= 0) {
      // No effect — fall back to the player's territory color.
      float u = (float(owner) + 0.5) / float(PALETTE_SIZE);
      color = texture(uPalette, vec2(u, 0.25)).rgb;
    } else if (count == 1) {
      // Single color — flat trail.
      color = texelFetch(uEffect, ivec2(o, rowBase), 0).rgb;
    } else if (int(texelFetch(uEffect, ivec2(o, rowBase + 1), 0).a + 0.5) == 2) {
      // spiral — the vortex itself renders as ribbon geometry above this
      // pass (SpiralRibbonPass); the stamped centerline underneath draws
      // flat in the first color, as the missile's spine.
      color = texelFetch(uEffect, ivec2(o, rowBase), 0).rgb;
    } else if (int(texelFetch(uEffect, ivec2(o, rowBase + 1), 0).a + 0.5) == 1) {
      // transition — the whole trail is one color at a time, cross-fading
      // through the list over time. frequency = color changes per second.
      float frequency = texelFetch(uEffect, ivec2(o, rowBase + 2), 0).a;
      float t = uTime * frequency;
      int i = int(t) % count;
      int j = (i + 1) % count;
      vec3 a = texelFetch(uEffect, ivec2(o, rowBase + i), 0).rgb;
      vec3 b = texelFetch(uEffect, ivec2(o, rowBase + j), 0).rgb;
      color = mix(a, b, fract(t));
    } else {
      // gradient — cyclic gradient banded across the map (world-space diagonal),
      // scrolling over time so a moving trail shifts hue along it. colorSize
      // = band width in tiles; movementSpeed = tiles/sec the bands travel.
      float colorSize = max(texelFetch(uEffect, ivec2(o, rowBase + 2), 0).a, 0.001);
      float movementSpeed = texelFetch(uEffect, ivec2(o, rowBase + 3), 0).a;
      float cycle = colorSize * float(count);
      float phase =
        fract((vWorldPos.x + vWorldPos.y - uTime * movementSpeed) / cycle);
      float f = phase * float(count);
      int i = int(f) % count;
      int j = (i + 1) % count;
      vec3 a = texelFetch(uEffect, ivec2(o, rowBase + i), 0).rgb;
      vec3 b = texelFetch(uEffect, ivec2(o, rowBase + j), 0).rgb;
      color = mix(a, b, fract(f));
    }
  }
  fragColor = vec4(color, uTrailAlpha);
}
`,io=1e3,ao=class{constructor(e,t,n,r,i,a,o){this.prunedAt=0,this.affiliationTex=null,this.altView=!1,this.startTime=performance.now(),this.trailsDirty=!1,this.fullUploadPending=!1,this.liveTrailRef=null,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.scatterRowMin=1/0,this.scatterRowMax=-1,this.gl=e,this.settings=o,this.mapW=t,this.mapH=n,this.trailTex=r,this.paletteTex=i,this.effectTex=a,this.scatter=new Qa(e,t,n,r),this.program=S(e,Qi,w(ro,{PALETTE_SIZE:b(),MAX_TRAIL_COLORS:8,...N}),`TrailPass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uMapSize=e.getUniformLocation(this.program,`uMapSize`),this.uTrailAlpha=e.getUniformLocation(this.program,`uTrailAlpha`),this.uTime=e.getUniformLocation(this.program,`uTime`),this.uAltView=e.getUniformLocation(this.program,`uAltView`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTrailTex`),0),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),1),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),2),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),3),this.chunks=new ta(t,n),this.quads=new ea(e,this.chunks)}setAltView(e){this.altView=e}setAffiliationTex(e){this.affiliationTex=e}setLiveRef(e){this.liveTrailRef=e,this.trailsDirty=!0,this.fullUploadPending=!0,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.scatter.clear(),this.scatterRowMin=1/0,this.scatterRowMax=-1,this.chunks.readRows(e)}applyLiveDelta(e,t,n,r){this.liveTrailRef=e,this.markTrails(e,n,r);let i=this.dirtyRowMax>=0;if(!this.fullUploadPending&&!i&&r&&r.length>0&&this.scatter.count+r.length<8192){for(let t=0;t<r.length;t++){let n=r[t],i=n%this.mapW,a=(n-i)/this.mapW;this.scatter.push(i,a,e[n]),a<this.scatterRowMin&&(this.scatterRowMin=a),a>this.scatterRowMax&&(this.scatterRowMax=a)}this.trailsDirty=!0;return}this.scatter.count>0&&this.scatterRowMax>=0&&(this.dirtyRowMin=Math.min(this.dirtyRowMin,this.scatterRowMin),this.dirtyRowMax=Math.max(this.dirtyRowMax,this.scatterRowMax)),this.scatter.clear(),this.scatterRowMin=1/0,this.scatterRowMax=-1,n>=0&&(this.fullUploadPending||(this.dirtyRowMin=Math.min(this.dirtyRowMin,t),this.dirtyRowMax=Math.max(this.dirtyRowMax,n))),this.trailsDirty=!0}markTrails(e,t,n){if(n===void 0){t>=0&&this.chunks.markAll();return}for(let t of n){if(e[t]===0)continue;let n=t%this.mapW;this.chunks.mark(n,(t-n)/this.mapW)}}pruneChunks(){let e=performance.now();this.liveTrailRef===null||e-this.prunedAt<io||(this.prunedAt=e,this.chunks.prune(this.liveTrailRef))}flushTexture(){if(!this.trailsDirty)return;if(this.scatter.count>0){this.scatter.flush(),this.scatterRowMin=1/0,this.scatterRowMax=-1,this.trailsDirty=!1;return}let e=this.liveTrailRef;if(e===null)return;let t=this.gl;if(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.trailTex),this.dirtyRowMax>=0){let n=this.dirtyRowMin,r=this.dirtyRowMax-n+1,i=n*this.mapW;t.texSubImage2D(t.TEXTURE_2D,0,0,n,this.mapW,r,t.RED_INTEGER,t.UNSIGNED_SHORT,e.subarray(i,i+r*this.mapW))}else this.fullUploadPending&&t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.mapW,this.mapH,t.RED_INTEGER,t.UNSIGNED_SHORT,e);this.fullUploadPending=!1,this.dirtyRowMin=1/0,this.dirtyRowMax=-1,this.trailsDirty=!1}draw(e){if(this.flushTexture(),this.pruneChunks(),!this.quads.prepare())return;let t=this.gl;t.useProgram(this.program),t.uniformMatrix3fv(this.uCamera,!1,e),t.uniform2f(this.uMapSize,this.mapW,this.mapH),t.uniform1f(this.uTrailAlpha,this.settings.mapOverlay.trailAlpha),t.uniform1f(this.uTime,(performance.now()-this.startTime)/1e3),t.uniform1i(this.uAltView,+!!this.altView),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.trailTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.paletteTex),this.affiliationTex&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.effectTex),this.quads.draw()}dispose(){this.gl.deleteProgram(this.program),this.quads.dispose(),this.scatter.dispose()}},oo=`#version 300 es
precision highp float;

uniform float uShadow; // 1 = draw the unit's cast shadow only
uniform sampler2D uPalette;
uniform sampler2D uAtlas;         // RG8: material, light (unit_atlas.py)
uniform sampler2D uAffiliation;   // 256×2 RGBA8 — row 1 = unit affiliation
uniform sampler2D uEffect;        // RGBA32F — shared effect palette, keyed by
                                  //   ownerID. The warship block starts at row
                                  //   WARSHIP_EFFECT_ROW_BASE and the train
                                  //   block at TRAIN_EFFECT_ROW_BASE; same
                                  //   layout as trail/structure.frag.glsl (row r =
                                  //   color r's rgb; row 0.a = count,
                                  //   1.a = styleId, 2.a = scalar0,
                                  //   3.a = scalar1)
uniform float uTime;              // seconds, for animated effect styles
uniform float uTick;
uniform float uFlickerSpeed;
uniform vec3  uAngryColor;
uniform int   uAltView;
uniform vec3  uSelfColor;         // affiliation self/ally colors (alt-view trade ships)
uniform vec3  uAllyColor;
uniform vec3  uGlowColor;
uniform float uGlowStrength;
uniform float uGlowInner;
uniform float uUntargetableAlpha;

in vec2  vQuadPos;
in vec2  vCellUV;
in vec2  vWorldPos;
flat in ivec2 vCell;
flat in float vSide;
flat in float vAtlasCol;
flat in float vOwnerID;
flat in float vFlags;
flat in float vHash;
flat in float vGlow;
flat in float vGone;
flat in vec2 vAxis;
flat in float vWear;
flat in float vScars;

out vec4 fragColor;

// Red → orange → yellow → white: what burns on a missile.
const vec3 HOT[4] = vec3[4](
  vec3(0.93, 0.24, 0.12),
  vec3(1.0, 0.55, 0.12),
  vec3(1.0, 0.85, 0.3),
  vec3(1.0, 0.98, 0.88)
);

// Materials, in the order of unit_atlas.py's MATERIALS (0 = nothing).
const int INK = 1;
const int SIDE = 2;
const int MAIN = 3;
const int HOT_BAND = 8;
const int LAMP = 9;
const int FLAME = 10;
const int PROP = 11;
const int SPARK = 13;
const vec3 PLAIN[14] = vec3[14](
  vec3(0.0),               // nothing
  vec3(0.0),               // ink: from the owner's border colour
  vec3(0.0),               // side: the owner's border colour
  vec3(0.0),               // main: the owner's territory colour
  vec3(0.67, 0.69, 0.73),  // steel
  vec3(0.34, 0.36, 0.41),  // deck
  vec3(0.96, 0.91, 0.81),  // cream
  vec3(0.23, 0.34, 0.49),  // glass
  vec3(1.0),               // hot: cycles
  vec3(1.0, 0.94, 0.67),   // lamp: blinks
  vec3(1.0, 0.59, 0.2),    // flame: flickers
  vec3(0.8, 0.83, 0.88),   // propeller: spins
  vec3(0.71, 0.52, 0.33),  // wood
  vec3(0.48, 0.82, 1.0)    // spark: crackles
);

bool flagged(int flag) {
  return abs(vFlags - float(flag)) < 0.1;
}

// Material and light of the picture's pixel under \`uv\`; 0 outside it.
vec2 atlas(vec2 uv) {
  if (uv.x < 0.0 || uv.x >= 1.0 || uv.y < 0.0 || uv.y >= 1.0) return vec2(0.0);
  return texelFetch(uAtlas, vCell + ivec2(uv * vSide), 0).rg;
}

// The owner's sprite cosmetic color, if equipped, from the effect-palette
// block starting at row rowBase (the warship or train block). Returns false
// when the owner has no effect in that block (count 0).
//
// \`coord\` positions the gradient: with iconSpace the caller passes the sprite
// diagonal in 0..1 (the palette spans the sprite once, sliding one cycle every
// colorSize · count / movementSpeed seconds — structure.frag.glsl semantics);
// otherwise it passes the world diagonal x + y (colorSize = band width in
// tiles, movementSpeed = tiles/sec — trail.frag.glsl semantics).
bool spriteEffectColor(int rowBase, int owner, float coord, bool iconSpace, out vec3 color) {
  int count = int(texelFetch(uEffect, ivec2(owner, rowBase), 0).a + 0.5);
  if (count <= 0) return false;
  if (count == 1) {
    // Single color — flat recolor.
    color = texelFetch(uEffect, ivec2(owner, rowBase), 0).rgb;
  } else if (int(texelFetch(uEffect, ivec2(owner, rowBase + 1), 0).a + 0.5) == 1) {
    // transition — one color at a time, cross-fading through the list.
    // frequency = color changes per second.
    float frequency = texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a;
    float t = uTime * frequency;
    int i = int(t) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(t));
  } else {
    // gradient — cyclic palette along \`coord\` (see above), scrolling over
    // time.
    float colorSize = max(texelFetch(uEffect, ivec2(owner, rowBase + 2), 0).a, 0.001);
    float movementSpeed = texelFetch(uEffect, ivec2(owner, rowBase + 3), 0).a;
    float cycle = colorSize * float(count);
    float c = iconSpace ? coord : coord / cycle;
    float phase = fract(c - uTime * movementSpeed / cycle);
    float f = phase * float(count);
    int i = int(f) % count;
    int j = (i + 1) % count;
    vec3 a = texelFetch(uEffect, ivec2(owner, rowBase + i), 0).rgb;
    vec3 b = texelFetch(uEffect, ivec2(owner, rowBase + j), 0).rgb;
    color = mix(a, b, fract(f));
  }
  return true;
}

// One pixel of the unit, in its owner's colours, under the light it was
// photographed in: violet shade, white sun.
vec4 paint(vec2 texel, vec3 hull, vec3 flank, float beat) {
  int m = int(texel.r * 255.0 / 16.0 + 0.5);
  if (m == 0) return vec4(0.0);
  vec3 c = PLAIN[m];
  if (m == INK) return vec4(flank * 0.3, 1.0);
  if (m == SIDE) c = flank;
  else if (m == MAIN) c = hull;
  else if (m == HOT_BAND) c = HOT[int(beat) % 4];
  else if (m == LAMP) c = mix(c * 0.45, c, step(0.5, fract(uTime * 0.9 + vHash)));
  else if (m == FLAME) c = HOT[1 + int(uTime * 14.0 + vHash * 8.0) % 3];
  else if (m == SPARK) {
    // Each pixel at its own moment.
    float at = fract(texel.g * 37.0 + floor(uTime * 12.0) * 0.618 + vHash);
    return vec4(at < 0.35 ? vec3(1.0) : at < 0.8 ? c : c * 0.55, 1.0);
  }
  else if (m == PROP) return vec4(c, 0.35 + 0.4 * step(0.5, fract(uTime * 9.0 + vHash)));
  float k = texel.g;
  c = k <= 0.5 ? c * mix(vec3(0.42, 0.38, 0.55), vec3(1.0), k * 2.0)
               : mix(c, vec3(1.0), (k - 0.5) * 1.1);
  return vec4(c, 1.0);
}

float speck(vec2 at) {
  return fract(sin(dot(at, vec2(12.9898, 78.233))) * 43758.5453);
}

// What the hits have left on a ship's own pixels: soot, then holes with a torn
// edge that catches the light, and that glow while it is in ruins. They are
// placed on the ship itself, and turn with it.
vec3 scarred(vec3 c, vec2 uv) {
  vec2 p = uv - 0.5;
  vec2 q = vec2(dot(p, vAxis), dot(p, vec2(-vAxis.y, vAxis.x)));
  vec2 cell = floor(q * vSide);
  float seed = vScars * 5.0 + vAtlasCol * 3.0 + vOwnerID;
  float torn = speck(cell + seed);
  // Soot, thicker toward the stern: the smoke is blown there.
  if (torn < 0.07 * vWear + 0.1 * step(q.x, 0.0)) c *= 0.74;
  vec3 bare = c;
  int hits = int(vWear) * 2;
  for (int i = 0; i < hits; i++) {
    float n = seed + float(i) * 7.0;
    vec2 hit = vec2(speck(vec2(n, 1.0)) - 0.5, speck(vec2(n, 2.0)) - 0.5) * vec2(0.72, 0.2);
    float wide = (0.022 + 0.03 * speck(vec2(n, 3.0))) * (0.8 + 0.2 * vWear);
    // Longer one way than the other, each in its own direction.
    float turn = 6.2832 * speck(vec2(n, 4.0));
    vec2 off = q - hit;
    vec2 along = vec2(cos(turn), sin(turn));
    float d = length(vec2(dot(off, along) * 0.62, dot(off, vec2(-along.y, along.x)))) / wide
      + (torn - 0.5) * 0.6;
    if (d < 0.6) {
      // The hole: dark, or fire under the deck.
      bool lit = vWear > 2.5 ? i % 2 == 0 : vWear > 1.5 && i == 0;
      c = lit && torn > 0.3 ? HOT[int(uTime * 7.0 + torn * 9.0) % 3] * 0.95
                            : mix(vec3(0.1, 0.075, 0.11), bare, 0.12);
    } else if (d < 0.85 && dot(p - hit.x * vAxis - hit.y * vec2(-vAxis.y, vAxis.x), vec2(0.7)) > 0.0) {
      c = min(bare * 1.2 + 0.07, vec3(1.0));
    } else if (torn > (d - 0.7) * 1.1) {
      c = min(c, bare * 0.55);
    }
  }
  return c;
}

// A ship in its last moments, on its picture's own pixels. The sea takes it
// from the break outward (or, whole, from the bow back): what it has taken is
// seen through the water, and foam runs along the line. The bow rears up and
// shows its burning decks, the stern rolls over and shows its keel. A great
// ship is thrown out of the water first, and snaps as it falls back.
vec3 burning(float seed) {
  return HOT[int(uTime * 12.0 + seed * 7.0) % 3];
}

vec4 keel(float along, float u, float torn) {
  vec3 c = mix(vec3(0.5, 0.13, 0.13), vec3(0.74, 0.25, 0.2), step(0.62, u));
  c = u < 0.2 ? vec3(0.27, 0.07, 0.1) : c;
  if (torn > 0.86) c *= 0.75;                             // rust
  if (along > 0.44 && abs(abs(u - 0.5) - 0.2) < 0.08) c = vec3(0.9, 0.68, 0.32); // propellers
  return vec4(c, 1.0);
}

vec4 goesUnder(vec2 uv, vec3 hull, vec3 flank, float beat) {
  bool whole = flagged(FLAG_DIVES);
  bool great = flagged(FLAG_BREAKS);
  float g = vGone;
  // How far apart the halves are, how far they have tipped, how far the
  // water has come.
  float open = great ? 0.5 * smoothstep(0.15, 0.2, g) + 0.5 * smoothstep(0.2, 0.75, g)
                     : smoothstep(0.06, 0.8, g);
  float tip = great ? smoothstep(0.2, 0.78, g) : smoothstep(0.1, 0.85, g);
  float sea = great ? smoothstep(0.26, 0.97, g) : smoothstep(0.12, 0.96, g);
  float wide = great ? 0.38 : 0.3;
  float px = 1.0 / vSide;

  vec2 p = (floor(uv * vSide) + 0.5) * px - 0.5;
  float torn = fract(sin(dot(floor(p * vSide), vec2(12.9898, 78.233))) * 43758.5453);
  vec2 across = vec2(-vAxis.y, vAxis.x);
  vec2 q = vec2(dot(p, vAxis), dot(p, across));
  vec4 best = vec4(0.0);
  for (int i = 0; i < 2; i++) {
    if (whole && i == 1) break;
    float s = i == 0 ? 1.0 : -1.0;
    vec2 h = q;
    float line;          // > 0: still above the water
    float shown = 0.0;   // width of keel in sight
    float deck = wide;   // width of deck in sight
    bool inside = false;
    if (whole) {
      line = 0.5 - h.x - mix(-0.05, 1.08, g);
    } else {
      h -= vec2(s * open * (great ? 0.17 : 0.13), s * open * (great ? 0.05 : 0.02));
      float turn = s * open * (great ? 0.55 : 0.5);
      h = vec2(h.x * cos(turn) + h.y * sin(turn), -h.x * sin(turn) + h.y * cos(turn));
      float pitch = tip * (i == 0 ? 1.12 : 0.5);
      float x = h.x * s / cos(pitch);
      // The bow stands up: the cut through its decks comes into view.
      float cut = i == 0 ? wide * 0.62 * sin(pitch) : 0.0;
      if (h.x * s < 0.0) {
        if (h.x * s < -cut || abs(h.y) > wide * 0.42) continue;
        inside = true;
        x = 0.0;
      } else if (open > 0.0 && x < 0.012 + torn * 0.04 && !inside && cut < px) {
        continue;        // jagged where it broke
      }
      line = x - mix(-0.04, 0.52, sea);
      h.x = s * x;
      if (i == 1) {
        float roll = tip * 2.5;
        shown = wide * (0.5 * sin(roll) + max(0.0, -cos(roll)));
        deck = wide * max(0.0, cos(roll));
      }
    }
    vec4 c;
    if (inside) {
      // Four decks, lit by the fire in them.
      float storey = floor((h.y / wide + 0.5) * 7.0);
      c = mod(storey, 2.0) < 0.5 ? vec4(flank * 0.25, 1.0)
                                 : vec4(burning(torn) * (1.0 - 0.6 * g), 1.0);
    } else {
      float u = h.y + (shown + deck) * 0.5;
      bool under = u < shown;
      float y = whole ? h.y
              : under ? (u / max(shown, 1e-4) - 0.5) * wide
                      : ((u - shown) / max(deck, 1e-4) - 0.5) * wide;
      if (!whole && (u < 0.0 || u > shown + deck)) y = 9.0;
      vec2 at = vAxis * h.x + across * y;
      vec2 texel = atlas(at + 0.5);
      if (texel.r > 0.0) {
        c = under ? keel(abs(h.x), u / shown, torn) : paint(texel, hull, flank, beat);
        if (!whole && !under) c.rgb *= 1.0 - 0.45 * smoothstep(0.0, 0.5, g) * step(0.35, torn);
        // The keel splits: light comes through before it breaks.
        if (great && open <= 0.0 && abs(h.x) < 0.02 + 0.05 * torn * smoothstep(0.02, 0.15, g)) {
          c = vec4(burning(torn), 1.0);
        }
      } else {
        // Foam all round what is still up.
        float side = h.y - sign(h.y) * 1.7 * px;
        float v = side + (shown + deck) * 0.5;
        float near = shown > v ? (v / max(shown, 1e-4) - 0.5) * wide
                               : ((v - shown) / max(deck, 1e-4) - 0.5) * wide;
        if (whole) near = side;
        if (line < -0.02 || torn < 0.45 + g * 0.4 ||
            atlas(vAxis * h.x * 0.97 + across * near + 0.5).r == 0.0) continue;
        c = vec4(0.88, 0.95, 1.0, 0.75);
      }
    }
    if (line < 0.0) {
      c.rgb = mix(c.rgb, vec3(0.12, 0.3, 0.46), 0.62);
      c.a *= max(0.0, 0.62 + line * 2.4) * (1.0 - smoothstep(0.8, 1.0, g));
    } else if (line < 1.5 * px && sea > 0.0) {
      c = vec4(0.94, 0.98, 1.0, 1.0);
    }
    if (c.a > best.a) best = c;
  }
  return best;
}

void main() {
  // Untargetable nukes render translucent so players know SAMs can't hit them
  float alphaMul = flagged(FLAG_FLICKER_UNTARGETABLE) ? uUntargetableAlpha : 1.0;

  // SovNation 3D: the shadow pass draws each unit's silhouette, offset by
  // its height (see the vertex shader), as a soft dark stain on the map.
  if (uShadow > 0.5) {
    if (atlas(vCellUV).r == 0.0) discard;
    if (flagged(FLAG_COMES)) alphaMul *= 1.0 - vGone;
    else if (vFlags > float(FLAG_SINKS) - 0.1) alphaMul *= 1.0 - smoothstep(0.8, 1.0, vGone);
    fragColor = vec4(0.04, 0.03, 0.07, 0.34 * alphaMul);
    return;
  }

  // Player color lookup from palette
  float u = (vOwnerID + 0.5) / float(PALETTE_SIZE);
  vec3 hull = texture(uPalette, vec2(u, 0.25)).rgb;
  vec3 flank = texture(uPalette, vec2(u, 0.75)).rgb;

  // warship cosmetic: recolor the hull with the owner's effect (raw catalog
  // colors, like trails). The sides keep the player color so ownership stays
  // readable, and combat signals win (angry red, retreat blink).
  if (abs(vAtlasCol - float(WARSHIP_COL)) < 0.1) {
    vec3 effectRGB;
    float dn = (vCellUV.x + vCellUV.y) * 0.5; // sprite diagonal, 0..1
    if (spriteEffectColor(WARSHIP_EFFECT_ROW_BASE, int(vOwnerID + 0.5), dn, true, effectRGB)) {
      hull = effectRGB;
    }
  }
  // train cosmetic: the last three columns. World-space gradient (like trails
  // and the railroad effect), so that it runs along the whole train.
  if (vAtlasCol > float(TRAIN_FIRST_COL) - 0.1) {
    vec3 effectRGB;
    float diag = vWorldPos.x + vWorldPos.y;
    if (spriteEffectColor(TRAIN_EFFECT_ROW_BASE, int(vOwnerID + 0.5), diag, false, effectRGB)) {
      hull = effectRGB;
      flank = effectRGB * 0.6;
    }
  }
  if (flagged(FLAG_ANGRY)) {
    hull = uAngryColor;
  } else if (flagged(FLAG_RETREATING)) {
    // Fleeing to port: the hull goes dark and back.
    hull *= step(0.5, fract(uTick * 0.07)) > 0.5 ? 0.12 : 1.0;
  }

  // Four samples a screen pixel, so that the picture keeps even pixels at any
  // zoom: art pixels are rarely a whole number of screen pixels.
  float beat = uTick * uFlickerSpeed * 4.0 + vHash * 4.0;
  if (uAltView == 0 &&
      (flagged(FLAG_SINKS) || flagged(FLAG_DIVES) || flagged(FLAG_BREAKS))) {
    fragColor = goesUnder(vCellUV, hull, flank, beat);
    if (fragColor.a < 0.01) discard;
    return;
  }
  vec2 px = vec2(dFdx(vCellUV.x), dFdy(vCellUV.y)) * 0.25;
  vec4 sum = vec4(0.0);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i & 1, i >> 1) * 2.0 - 1.0;
    vec4 p = paint(atlas(vCellUV + o * px), hull, flank, beat);
    if (vWear > 0.5) p.rgb = scarred(p.rgb, vCellUV + o * px);
    sum += vec4(p.rgb * p.a, p.a);
  }
  float alpha = sum.a * 0.25;

  if (alpha < 0.01) {
    // Around the big bombs, a halo in the map's own pixels: rings of dots
    // that thin out.
    if (vGlow > 0.0 && uAltView == 0) {
      vec2 cell = floor(vQuadPos * float(GLOW_CELLS));
      float d = length((cell + 0.5) / float(GLOW_CELLS) - 0.5) * 2.0;
      float pulse = 0.8 + 0.2 * step(0.5, fract(uTime * 1.6 + vHash));
      float g = (1.0 - smoothstep(uGlowInner * pulse, pulse, d)) * uGlowStrength;
      const float BAYER[16] = float[16](
        0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0,
        3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0
      );
      ivec2 q = ivec2(cell) & 3;
      if (g * 16.0 > BAYER[q.y * 4 + q.x] + 0.5) {
        vec3 c = mix(HOT[1], uGlowColor, step(d, 0.55));
        fragColor = vec4(c, (0.22 + 0.4 * g) * alphaMul);
        return;
      }
    }
    discard;
  }
  vec3 color = sum.rgb / sum.a;

  // Alt-view: solid affiliation color
  if (uAltView != 0) {
    // Trade ships: green if self is on either end, yellow if an ally is
    color = flagged(FLAG_TRADE_SELF) ? uSelfColor
      : flagged(FLAG_TRADE_FRIENDLY) ? uAllyColor
      : texelFetch(uAffiliation, ivec2(int(vOwnerID), 1), 0).rgb;
  } else if (flagged(FLAG_OUT_OF_SERVICE)) {
    // No planes, no landing: lights out.
    color = mix(color, vec3(dot(color, vec3(0.3, 0.5, 0.2))), 0.45) * 0.6;
  } else if (flagged(FLAG_LEAVES) || flagged(FLAG_STAYS) || flagged(FLAG_COMES)) {
    // Taken away pixel by pixel, or brought there.
    vec2 at = floor(vCellUV * vSide);
    float speck = fract(sin(dot(at, vec2(12.9898, 78.233))) * 43758.5453);
    if (speck < (flagged(FLAG_COMES) ? vGone : smoothstep(0.72, 1.0, vGone))) discard;
  } else if (flagged(FLAG_FALLS)) {
    // Charred, and lit by its own fire.
    float glow = step(0.5, fract(uTime * 11.0 + vCellUV.x * 3.0));
    color = mix(color * (1.0 - 0.6 * vGone), vec3(1.0, 0.5, 0.15), 0.22 * glow);
  } else if (flagged(FLAG_SUBMERGED)) {
    color = mix(color, vec3(0.16, 0.32, 0.46), 0.5);
    alphaMul = 0.6;
  }
  fragColor = vec4(color, alpha * alphaMul);
}
`,so=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;

// Per-instance attributes
layout(location = 1) in vec3 aInstPos;   // x, y, ownerID
layout(location = 2) in vec4 aInstFlags; // atlas column, flags, heading, heading a tick ago or, for a wreck, how far gone (uint8→float)
layout(location = 3) in vec2 aInstLast;  // x, y a tick ago

uniform mat3  uCamera;
uniform float uShadow;   // 1 = shadow pass: offset by the unit's height
uniform float uAlong;    // 0..1, how far into the current tick
uniform float uUnitSize; // tiles
uniform float uZoom;     // screen pixels per tile
uniform float uDpr;      // screen pixels per CSS pixel
uniform float uGlowScale; // how much wider than the unit its halo reaches

// Per atlas column: size (x uUnitSize), least size (CSS pixels), height above
// the ground (for its shadow), size of its medal (0: none).
uniform vec4 uLook[ATLAS_COLS];

out vec2 vQuadPos;  // quad coords [0,1], halo included
out vec2 vCellUV;   // cell coords [0,1]; outside is halo only
out vec2 vWorldPos; // tile coords, for the train effect's gradient
flat out ivec2 vCell;    // top-left corner of its picture in the atlas
flat out float vSide;    // side of that picture, atlas pixels
flat out float vAtlasCol;
flat out float vOwnerID;
flat out float vFlags;
flat out float vHash;    // its heading, 0..1: shifts the blinking from one to the next
flat out float vGlow;    // strength of the halo, 0 for most
flat out float vGone;    // a wreck: 0..1, how far gone it is
flat out vec2 vAxis;     // the way its hull points
flat out float vWear;    // how hurt it is, 0..3 (units/Wear.ts)
flat out float vScars;   // 0..3, which set of scars it wears

void main() {
  float col = aInstFlags.x;
  int c = int(col + 0.5);
  vec4 look = uLook[c];
  vAtlasCol = col;
  vOwnerID = aInstPos.z;
  vFlags = mod(aInstFlags.y, 16.0);
  vWear = mod(floor(aInstFlags.y / 16.0), 4.0);
  vScars = floor(aInstFlags.y / 64.0);
  vHash = aInstFlags.z / 256.0;

  // Units move once a tick: glide from one place to the next (Courses.ts).
  vec2 at = mix(aInstLast, aInstPos.xy, uAlong) + 0.5;

  float zoom = max(uZoom, 1e-4);
  float css = uDpr / zoom; // tiles per CSS pixel
  // Seen from afar, what fights wears a medal of a constant size, smaller
  // still when the whole world is in view.
  bool comes = vFlags > float(FLAG_COMES) - 0.1;
  bool wreck = vFlags > float(FLAG_SINKS) - 0.1 && !comes;
  bool falls = abs(vFlags - float(FLAG_FALLS)) < 0.1;
  vGone = wreck ? aInstFlags.w / 255.0 : comes ? 1.0 - aInstFlags.w / 255.0 : 0.0;
  // It turns as it goes, by the short way round.
  float swing = wreck || comes ? 0.0 : mod(aInstFlags.z - aInstFlags.w + 128.0, 256.0) - 128.0;
  float way = aInstFlags.z - swing * (1.0 - uAlong) + 256.0;
  float turn = way / 256.0 * 6.2831853;
  vAxis = vec2(cos(turn), sin(turn));
  bool medal = !wreck && look.w > 0.0 && uUnitSize < float(MEDAL_BELOW_PX) * css;
  if (medal) vWear = 0.0;
  float size = medal
    ? look.w * float(MEDAL_PX) * css * mix(0.65, 1.0, smoothstep(0.4, 0.9, 1.0 / css))
    : max(uUnitSize * look.x, look.y * css);
  if (falls) size *= 1.0 - 0.5 * vGone;
  // A great ship is lifted out of the water by what blows up under it.
  bool breaks = abs(vFlags - float(FLAG_BREAKS)) < 0.1;
  float thrown = breaks ? sin(3.14159 * clamp((vGone - 0.115) / 0.09, 0.0, 1.0)) : 0.0;
  size *= 1.0 + 0.34 * thrown;
  // A plane that leaves climbs.
  bool leaves = abs(vFlags - float(FLAG_LEAVES)) < 0.1;
  bool whole = falls || leaves || abs(vFlags - float(FLAG_STAYS)) < 0.1;
  if (leaves) size *= 1.0 + 0.2 * vGone;

  // The largest picture that still has a screen pixel for each of its own.
  float px = size * zoom;
  int block = medal ? 3 : px >= 64.0 * 1.15 ? 0 : px >= 32.0 * 1.1 ? 1 : 2;
  const ivec3 BLOCKS[4] = ivec3[4](
    ivec3(64, 0, 0),
    ivec3(32, ATLAS_COLS * 64, 0),
    ivec3(16, ATLAS_COLS * 96, 0),
    ivec3(MEDAL_CELL, ATLAS_COLS * 64, HEADINGS * 32)
  );
  ivec3 b = BLOCKS[block];
  int row = int(way * float(HEADINGS) / 256.0 + 0.5) % HEADINGS;
  vCell = b.yz + ivec2(c, row) * b.x;
  vSide = float(b.x);

  vGlow = col > float(GLOW_FIRST_COL) - 0.5 && col < float(GLOW_LAST_COL) + 0.5
    ? 1.0 : 0.0;
  // The two halves of a ship drift out of its cell.
  float scale = vGlow > 0.5 && uShadow < 0.5 ? uGlowScale
              : wreck && !whole ? (breaks ? 1.8 : 1.5) : 1.0;

  // The light is up-left, so shadows fall down-right, further for what flies.
  if (uShadow > 0.5) {
    float lift = medal ? 0.08 : falls ? look.z * (1.0 - vGone)
               : breaks ? look.z + 0.55 * thrown
               : leaves ? look.z * (1.0 + vGone) : look.z;
    at += vec2(0.55, 0.68) * size * lift;
    // Under water: nothing to cast one.
    if (abs(vFlags - float(FLAG_SUBMERGED)) < 0.1) size = 0.0;
    if (wreck && !whole && vGone > (breaks ? 0.2 : 0.12)) size = 0.0;
  }
  vec2 worldPos = at + (aPos - 0.5) * size * scale;
  vWorldPos = worldPos;
  vec3 clip = uCamera * vec3(worldPos, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
  vQuadPos = aPos;
  vCellUV = (aPos - 0.5) * scale + 0.5;
}
`,co=4,lo=8,uo=3,fo={[fe]:{over:co,turn:.6},[Ne]:{over:co,turn:.5},[pe]:{over:co,turn:.42},[de]:{over:lo,turn:.36},[_e]:{over:lo,turn:.24},[De]:{over:uo,turn:.5},[oe]:{over:uo,turn:.5},[ye]:{over:uo,turn:.5},[je]:{over:uo,turn:.8}},po=.4,mo=2.2,ho=.01,go=60,_o=10,vo=50,yo=Math.PI*2;function bo(e){return e-Math.round(e/yo)*yo}var xo=class{constructor(e){this.gait=e,this.x=0,this.y=0,this.lastX=0,this.lastY=0,this.heading=0,this.lastHeading=0,this.aimed=!1,this.tick=0,this.at=0,this.oldX=0,this.oldY=0,this.newX=0,this.newY=0,this.still=0;let t=e===void 0?0:e.over*2;this.xs=new Float32Array(t),this.ys=new Float32Array(t)}rest(e,t){this.xs.fill(e),this.ys.fill(t),this.x=this.lastX=e,this.y=this.lastY=t;let n=this.xs.length/2;this.oldX=this.newX=e*n,this.oldY=this.newY=t*n,this.still=this.xs.length}step(e,t,{over:n,turn:r}){let{xs:i,ys:a,at:o}=this,s=n*2;this.lastX=this.x,this.lastY=this.y,this.lastHeading=this.heading;let c=(o+s-1)%s;if(this.still=i[c]===e&&a[c]===t?this.still+1:0,this.still>=s)return;let l=(o+n)%s;this.oldX+=i[l]-i[o],this.oldY+=a[l]-a[o],this.newX+=e-i[l],this.newY+=t-a[l],i[o]=e,a[o]=t,this.at=(o+1)%s,this.x=this.newX/n,this.y=this.newY/n;let u=this.x-this.oldX/n,d=this.y-this.oldY/n;if(Math.hypot(u,d)<(this.aimed?mo:ho))return;let f=Math.atan2(d,u);if(!this.aimed){this.aimed=!0,this.heading=this.lastHeading=f;return}let p=bo(f-this.heading)*po;this.heading+=Math.max(-r,Math.min(r,p))}follow(e,t){let n=e.pos%t,r=e.lastPos%t;this.x=n,this.y=(e.pos-n)/t,this.lastX=r,this.lastY=(e.lastPos-r)/t,Math.abs(this.x-r)+Math.abs(this.y-this.lastY)>go&&(this.lastX=this.x,this.lastY=this.y),this.lastHeading=this.heading,this.heading=un(this.aimed?this.heading:void 0,e.lastPos,e.pos,t),this.aimed||(this.lastHeading=this.heading),this.aimed=this.aimed||e.pos!==e.lastPos}},So=class{constructor(e){this.mapW=e,this.tracks=new Map,this.tick=-1}step(e,t){let n=this.tracks.get(e.id),r=n===void 0;if(n===void 0)n=new xo(fo[e.unitType]),this.tracks.set(e.id,n);else if(n.tick===t)return n;let i=t-n.tick>_o;if(n.tick=t,this.tick=t,n.gait===void 0)return n.follow(e,this.mapW),n;let a=e.pos%this.mapW,o=(e.pos-a)/this.mapW;if(r||i){let t=e.lastPos%this.mapW;n.rest(t,(e.lastPos-t)/this.mapW)}return Math.abs(a-n.x)+Math.abs(o-n.y)>go&&n.rest(a,o),n.step(a,o,n.gait),n}of(e){return this.tracks.get(e)}now(e){let t=this.tracks.get(e);return t?.tick===this.tick?t:void 0}turn(e,t){if(t%vo===0)for(let[n,r]of this.tracks)!e.has(n)&&r.tick!==t&&this.tracks.delete(n)}},Co=`#version 300 es
precision highp float;
precision highp usampler2D;

// What a ship leaves on the water: two arms opening from its bow, churned
// foam behind its stern, and the ripples it draws between them. The foam is
// worked out from the place on the water, so that it stays there while the
// ship goes on. Whole pixels on the map's grid; none on land.
uniform usampler2D uTerrainBytes; // bit 7: land
uniform float uPixel; // side of one drawn pixel, tiles
uniform float uTime;  // s

in vec2 vWorld;
flat in vec2 vAt;
flat in vec2 vAxis;
flat in vec3 vBody;
out vec4 fragColor;

const vec3 WHITE = vec3(0.95, 0.98, 1.0);
const vec3 PALE = vec3(0.71, 0.84, 0.93);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 cell = floor(vWorld / uPixel);
  vec2 w = (cell + 0.5) * uPixel;
  vec2 q = w - vAt;
  float L = vBody.x, W = vBody.y, power = vBody.z;
  float back = 0.44 * L - dot(q, vAxis);            // from the bow, sternward
  float side = abs(dot(q, vec2(-vAxis.y, vAxis.x))); // from its line
  float reach = L * (0.95 + 1.3 * power);
  float far = back / reach;
  if (far < 0.0 || far > 1.0) discard;

  ivec2 tile = ivec2(floor(w));
  ivec2 size = textureSize(uTerrainBytes, 0);
  if (tile.x < 0 || tile.y < 0 || tile.x >= size.x || tile.y >= size.y) discard;
  if ((texelFetch(uTerrainBytes, tile, 0).r & 128u) != 0u) discard;

  float fine = noise(w * 1.9 + vec2(uTime * 0.25, 0.0));
  float wide = noise(w * 0.55 + vec2(0.0, uTime * 0.3));
  float left = (1.0 - far) * (0.45 + 0.55 * power);  // how much is left of it
  float stern = back - 0.88 * L;
  // The arms are crests in echelon, each a little further out than the last.
  float crest = max(L * 0.24, uPixel * 7.0);
  float at = fract(back / crest + wide * 0.5);
  float arm = W * 0.33 + max(0.0, back - 0.05 * L) * 0.15 + uPixel * 1.8 * at;
  float line = uPixel * (0.5 + 0.6 * left);

  vec4 c = vec4(0.0);
  // Ripples across, between the arms.
  float beat = fract(back / max(L * 0.2, uPixel * 5.0) + side * side * 0.012);
  if (side < arm && stern > -0.3 * L && beat < 0.24 && fine < left * 0.95 - 0.1) {
    c = vec4(PALE, 0.4);
  }
  // Arms: white near the ship, worn out far behind.
  if (abs(side - arm) < line && at < 0.8 && fine < left * 1.35) {
    c = left > 0.62 + (wide - 0.5) * 0.4 ? vec4(WHITE, 0.92) : vec4(PALE, 0.7);
  }
  // Foam churned by its screws.
  float lane = W * (0.3 + 0.16 * far);
  if (stern > 0.0 && side < lane) {
    float froth = noise(w * 1.25 + vec2(uTime * 0.5, -uTime * 0.4)) * 0.65 + fine * 0.35;
    float keep = left * 1.25 - 0.12 * side / lane;
    if (froth < keep) c = froth < keep - 0.26 ? vec4(WHITE, 0.95) : vec4(PALE, 0.75);
  }
  if (c.a <= 0.0) discard;
  fragColor = c;
}
`,wo=`#version 300 es
precision highp float;

// SovNation wakes: one quad behind each ship under way.
layout(location = 0) in vec2 aCorner; // 0..1
layout(location = 1) in vec4 aShip;   // x, y; x, y a tick ago (tiles)
layout(location = 2) in vec4 aBody;   // heading (rad), length, width (tiles), power (0..1)
layout(location = 3) in float aSwing; // how far it turned during the tick (rad)

uniform mat3 uCamera;
uniform float uAlong; // 0..1, how far into the current tick

out vec2 vWorld;
flat out vec2 vAt;
flat out vec2 vAxis;
flat out vec3 vBody; // length, width, power

void main() {
  vAt = mix(aShip.zw, aShip.xy, uAlong) + 0.5;
  float way = aBody.x - aSwing * (1.0 - uAlong);
  vAxis = vec2(cos(way), sin(way));
  vBody = aBody.yzw;
  float half_ = aBody.y * 1.5;
  vWorld = vAt - vAxis * aBody.y * 0.95 + (aCorner * 2.0 - 1.0) * half_;
  vec3 clip = uCamera * vec3(vWorld, 1.0);
  gl_Position = vec4(clip.xy, 0.0, 1.0);
}
`,To=9,Eo=.12,Do=.45,Oo=class{constructor(){this.powers=new Map,this.next=new Map}of(e,t){let n=this.powers.get(e)??0,r=n+(+!!t-n)*Eo;return this.next.set(e,r),Math.min(1,r/Do)}turn(){this.powers=this.next,this.next=new Map}},ko=class{constructor(e,t){this.gl=e,this.terrainBytesTex=t,this.count=0,this.program=S(e,wo,Co,`WakePass`),this.uCamera=e.getUniformLocation(this.program,`uCamera`),this.uAlong=e.getUniformLocation(this.program,`uAlong`),this.uPixel=e.getUniformLocation(this.program,`uPixel`),this.uTime=e.getUniformLocation(this.program,`uTime`),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uTerrainBytes`),0),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.buf=new z(e,e.createBuffer(),64,To);for(let t=0;t<2;t++)e.enableVertexAttribArray(1+t),e.vertexAttribPointer(1+t,4,e.FLOAT,!1,To*4,t*16),e.vertexAttribDivisor(1+t,1);e.enableVertexAttribArray(3),e.vertexAttribPointer(3,1,e.FLOAT,!1,To*4,32),e.vertexAttribDivisor(3,1),e.bindVertexArray(null)}set(e){if(this.count=e.length,this.count===0)return;this.buf.ensureCapacity(this.count);let t=this.buf.float32,n=0;for(let r of e)t[n++]=r.x,t[n++]=r.y,t[n++]=r.lastX,t[n++]=r.lastY,t[n++]=r.heading,t[n++]=r.length,t[n++]=r.width,t[n++]=r.power,t[n++]=r.swing;let r=this.gl;r.bindBuffer(r.ARRAY_BUFFER,this.buf.buffer),r.bufferSubData(r.ARRAY_BUFFER,0,t,0,n)}draw(e,t,n,r){if(this.count===0)return;let i=this.gl;i.useProgram(this.program),i.uniformMatrix3fv(this.uCamera,!1,e),i.uniform1f(this.uAlong,t),i.uniform1f(this.uPixel,n),i.uniform1f(this.uTime,r),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.terrainBytesTex),i.bindVertexArray(this.vao),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,this.count),i.bindVertexArray(null)}dispose(){let e=this.gl;e.deleteProgram(this.program),this.buf.dispose(),e.deleteBuffer(this.quad),e.deleteVertexArray(this.vao)}},Ao=a(`atlases/unit-atlas.png`),X=Object.keys(rn),jo=X.length,Mo=32,No=28,Po=X.indexOf(re),Fo=X.indexOf(ue),Io=44,Lo=X.indexOf(pe),Ro=18,zo=14,Bo=X.indexOf(`TrainEngine`),Z=6,Vo=Z*4,Q={FLAG_NORMAL:0,FLAG_FLICKER:1,FLAG_ANGRY:2,FLAG_TRADE_FRIENDLY:3,FLAG_RETREATING:4,FLAG_FLICKER_UNTARGETABLE:5,FLAG_TRADE_SELF:6,FLAG_OUT_OF_SERVICE:7,FLAG_SUBMERGED:8,FLAG_SINKS:9,FLAG_FALLS:10,FLAG_DIVES:11,FLAG_BREAKS:12,FLAG_LEAVES:13,FLAG_STAYS:14,FLAG_COMES:15},Ho={[P.Sinks]:Q.FLAG_SINKS,[P.Falls]:Q.FLAG_FALLS,[P.Dives]:Q.FLAG_DIVES,[P.Breaks]:Q.FLAG_BREAKS,[P.Leaves]:Q.FLAG_LEAVES,[P.Stays]:Q.FLAG_STAYS};function Uo(e,t,n){return e.retreating||e.health!==null&&e.health<t*.5||(e.conversionEnd??0)>n}var Wo=X.indexOf(`TrainEngine`),Go=X.indexOf(`TrainCarriage`),Ko=X.indexOf(`TrainCarriageLoaded`),qo=new Set([be,Ae,ve,re,ue,se,ce,Ce]),Jo=[`uCamera`,`uShadow`,`uAlong`,`uTick`,`uTime`,`uUnitSize`,`uZoom`,`uDpr`,`uLook`,`uFlickerSpeed`,`uAngryColor`,`uAltView`,`uSelfColor`,`uAllyColor`,`uGlowScale`,`uGlowColor`,`uGlowStrength`,`uGlowInner`,`uUntargetableAlpha`],Yo=new Set([_e,pe,de,fe,Ne]),Xo=1.1,Zo=.12;function Qo(e,t,n){return Math.min(1,Math.max(0,(e-t)/n))}function $o(e,t,n){let r=e.createVertexArray();return e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,t),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,Vo,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!1,Vo,12),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,2,e.FLOAT,!1,Vo,16),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),r}var es=class{constructor(e,n,r,i,a,o,s){this.config=o,this.zoom=1,this.affiliationTex=null,this.altView=!1,this.groundCount=0,this.missileCount=0,this.wrecks=new jn(()=>performance.now()/1e3),this.wakePower=new Oo,this.lastUnitsUpdateMs=0,this.frameTick=0,this.lastGameTick=-1,this.startTime=performance.now(),this.typeToAtlasCol=new Map,this.localPlayerID=0,this.friendlyOwners=new Set,this.structures=new Map,this.guests=[],this.seeAll=!1,this.gl=e,this.settings=a,this.courses=new So(n.mapWidth),this.paletteTex=r,this.effectTex=i,this.tickIntervalMs=o.msPerTick(),this.carrierHull=o.unitInfo(t.AircraftCarrier).maxHealth??1,this.wakes=new ko(e,s);for(let e=0;e<n.unitTypes.length;e++){let t=X.indexOf(n.unitTypes[e]);t>=0&&this.typeToAtlasCol.set(n.unitTypes[e],t)}this.program=S(e,w(so,{ATLAS_COLS:jo,HEADINGS:Mo,MEDAL_CELL:No,MEDAL_BELOW_PX:Ro,MEDAL_PX:zo,GLOW_FIRST_COL:Po,GLOW_LAST_COL:Fo,...Q}),w(oo,{PALETTE_SIZE:b(),WARSHIP_COL:Lo,WARSHIP_EFFECT_ROW_BASE:24,TRAIN_FIRST_COL:Bo,TRAIN_EFFECT_ROW_BASE:32,GLOW_CELLS:Io,...Q}),`UnitPass`),this.u=Object.fromEntries(Jo.map(t=>[t,e.getUniformLocation(this.program,t)])),e.useProgram(this.program),e.uniform1i(e.getUniformLocation(this.program,`uPalette`),0),e.uniform1i(e.getUniformLocation(this.program,`uAtlas`),1),e.uniform1i(e.getUniformLocation(this.program,`uAffiliation`),2),e.uniform1i(e.getUniformLocation(this.program,`uEffect`),3),e.uniform4fv(this.u.uLook,Object.values(rn).flatMap(e=>[e.size,e.least,e.lift,e.medal])),this.atlasTex=e.createTexture(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.atlasTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.loadAtlas(),this.quadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),e.STATIC_DRAW);let c=e.createBuffer();this.groundBuf=new z(e,c,1024,Z),this.groundVao=$o(e,this.quadBuf,c);let l=e.createBuffer();this.missileBuf=new z(e,l,512,Z),this.missileVao=$o(e,this.quadBuf,l);let u=e.createBuffer();this.wreckBuf=new z(e,u,32,Z),this.wreckVao=$o(e,this.quadBuf,u)}async loadAtlas(){let e=new Image;e.crossOrigin=`anonymous`,e.src=Ao,await e.decode();let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.atlasTex),t.texImage2D(t.TEXTURE_2D,0,t.RG8,t.RG,t.UNSIGNED_BYTE,e)}emit(e,t,n,r,i,a=1){let o=e?this.missileBuf:this.groundBuf,s=e?this.missileCount++:this.groundCount++;o.ensureCapacity(s+1);let{float32:c,uint8:l}=o,u=s*Z;c[u]=i.x,c[u+1]=i.y,c[u+2]=t;let d=u*4+12;l[d]=n,l[d+1]=a<1?Q.FLAG_COMES:r,l[d+2]=dn(i.heading),l[d+3]=a<1?a*255:dn(i.lastHeading),c[u+4]=i.lastX,c[u+5]=i.lastY}setZoom(e){this.zoom=e}setFrameTick(e){this.frameTick=e}setGuests(e){this.guests=e}updateUnits(e,t){if(t!==this.lastGameTick){this.lastGameTick=t;let e=performance.now(),n=Math.min(400,Math.max(20,e-this.lastUnitsUpdateMs));this.lastUnitsUpdateMs>0&&(this.tickIntervalMs+=(n-this.tickIntervalMs)*.2),this.lastUnitsUpdateMs=e}this.groundCount=0,this.missileCount=0;let n=[],r=this.zoom/R();for(let i of hn(e)){if(!i.isActive||i.waitTicks>0)continue;let e=this.typeToAtlasCol.get(i.unitType);if(e===void 0&&i.unitType===`Train`){let t=i.trainType;e=t===Oe.Engine||t===Oe.TailEngine?Wo:i.loaded?Ko:Go}if(e===void 0||!this.shown(i))continue;let a=this.courses.step(i,t);Yo.has(i.unitType)&&this.wake(i,a,r,n);let o=qo.has(i.unitType),s=this.flagsOf(i,t)|this.scarsOf(i);if(this.emit(o,i.ownerID,e,s,a),i.unitType===`Shell`&&i.lastPos!==i.pos){let t={...a,x:a.lastX,y:a.lastY};this.emit(o,i.ownerID,e,s,t)}}for(let{unit:e,there:i}of this.guests){let a=this.courses.step(e,t);Yo.has(e.unitType)&&this.wake(e,a,r,n);let o=this.typeToAtlasCol.get(e.unitType);o!==void 0&&this.emit(!1,e.ownerID,o,Q.FLAG_NORMAL,a,i)}this.courses.turn(e,t),this.wakePower.turn(),this.wakes.set(n);let i=this.gl;this.groundCount>0&&(i.bindBuffer(i.ARRAY_BUFFER,this.groundBuf.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,this.groundBuf.float32,0,this.groundCount*Z)),this.missileCount>0&&(i.bindBuffer(i.ARRAY_BUFFER,this.missileBuf.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,this.missileBuf.float32,0,this.missileCount*Z))}courseOf(e){return this.courses.of(e)}courseNow(e){return this.courses.now(e)}along(e=performance.now()){return Qo(e,this.lastUnitsUpdateMs,this.tickIntervalMs)}wake(e,{x:t,y:n,lastX:r,lastY:i,heading:a,lastHeading:o},s,c){if(s<Xo)return;let l=(t-r)*Math.cos(a)+(n-i)*Math.sin(a),u=this.wakePower.of(e.id,l>Zo);if(u<.05||e.unitType===`Submarine`&&!e.targetable)return;let d=rn[e.unitType].medal;if(d>0&&this.fromAfar())return;let{length:f,width:p}=cn(e.unitType,s);c.push({x:t,y:n,lastX:r,lastY:i,heading:a,length:f,width:p,swing:bo(a-o),power:d>0?u:u*.5})}fromAfar(){let e=this.zoom/R();return this.settings.unit.unitSize*e<Ro}setSeeAll(e){this.seeAll=e}shown(e){switch(e.unitType){case de:return e.targetable||this.seeAll||this.isFriendly(e.ownerID);case ye:return e.targetable;case be:return e.targetTile!==e.pos;default:return!0}}isFriendly(e){return e===this.localPlayerID||this.friendlyOwners.has(e)}scarsOf(e){if(e.health===null)return 0;let t=mi(pi(e,this.config));return t===0?0:t<<4|(e.id&3)<<6}flagsOf(e,t){switch(e.unitType){case Ne:return this.tradeFlag(e);case pe:return e.retreating?Q.FLAG_RETREATING:e.targetUnitId!==null&&(e.ownerID===this.localPlayerID||!this.fromAfar())?Q.FLAG_ANGRY:Q.FLAG_NORMAL;case _e:return Uo(e,this.carrierHull,t)?Q.FLAG_OUT_OF_SERVICE:Q.FLAG_NORMAL;case de:return e.targetable?Q.FLAG_NORMAL:Q.FLAG_SUBMERGED;default:return qo.has(e.unitType)?e.targetable?Q.FLAG_FLICKER:Q.FLAG_FLICKER_UNTARGETABLE:Q.FLAG_NORMAL}}tradeFlag(e){if(e.targetUnitId===null||this.localPlayerID===0)return Q.FLAG_NORMAL;let t=this.structures.get(e.targetUnitId);if(t===void 0)return Q.FLAG_NORMAL;let n=this.localPlayerID;return e.ownerID===n||t.ownerID===n?Q.FLAG_TRADE_SELF:this.isFriendly(e.ownerID)||this.isFriendly(t.ownerID)?Q.FLAG_TRADE_FRIENDLY:Q.FLAG_NORMAL}setAltView(e){this.altView=e}setAffiliationTex(e){this.affiliationTex=e}setLocalPlayer(e){this.localPlayerID=e}setAllies(e){this.friendlyOwners=e}setStructures(e){this.structures=e}bindProgram(e){let t=this.gl;t.useProgram(this.program);let n=this.settings.unit,r=this.u,i=performance.now();t.uniformMatrix3fv(r.uCamera,!1,e),t.uniform1f(r.uShadow,0),t.uniform1f(r.uAlong,this.along(i)),t.uniform1f(r.uTick,this.frameTick),t.uniform1f(r.uTime,(i-this.startTime)/1e3),t.uniform1f(r.uUnitSize,n.unitSize),t.uniform1f(r.uZoom,this.zoom),t.uniform1f(r.uDpr,R()),t.uniform1f(r.uFlickerSpeed,n.flickerSpeed),t.uniform3f(r.uAngryColor,n.angryR,n.angryG,n.angryB),t.uniform1i(r.uAltView,+!!this.altView);let a=this.settings.affiliation;t.uniform3f(r.uSelfColor,a.selfR,a.selfG,a.selfB),t.uniform3f(r.uAllyColor,a.allyR,a.allyG,a.allyB),t.uniform1f(r.uGlowScale,n.hBombGlowScale),t.uniform3f(r.uGlowColor,n.hBombGlowR,n.hBombGlowG,n.hBombGlowB),t.uniform1f(r.uGlowStrength,n.hBombGlowStrength),t.uniform1f(r.uGlowInner,n.hBombGlowInner),t.uniform1f(r.uUntargetableAlpha,n.untargetableAlpha),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.paletteTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.atlasTex),this.affiliationTex&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,this.affiliationTex)),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.effectTex)}addWreck(e){e.ending===P.Dives&&this.isFriendly(e.owner)||this.wrecks.add(e)}drawGround(e){let t=this.uploadWrecks();if(this.groundCount===0&&t===0)return;if(!this.altView){let t=performance.now();this.wakes.draw(e,this.along(t),Nn(this.zoom/R()),(t-this.startTime)/1e3)}this.bindProgram(e);let n=this.gl;this.groundCount>0&&(n.bindVertexArray(this.groundVao),this.drawWithShadow(this.groundCount)),t>0&&(n.bindVertexArray(this.wreckVao),this.drawWithShadow(t))}uploadWrecks(){if(this.wrecks.size===0)return 0;let e=this.wrecks.views(),t=0;this.wreckBuf.ensureCapacity(e.length);let{float32:n,uint8:r}=this.wreckBuf;for(let i of e){let e=this.typeToAtlasCol.get(i.type);if(e===void 0)continue;let a=t++*Z;n[a]=n[a+4]=i.x-.5,n[a+1]=n[a+5]=i.y-.5,n[a+2]=i.owner;let o=a*4+12;r[o]=e,r[o+1]=Ho[i.ending],r[o+2]=i.turn,r[o+3]=i.gone}if(t===0)return 0;let i=this.gl;return i.bindBuffer(i.ARRAY_BUFFER,this.wreckBuf.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,n,0,t*Z),t}drawWithShadow(e){let t=this.gl;this.altView||(t.uniform1f(this.u.uShadow,1),t.drawArraysInstanced(t.TRIANGLES,0,6,e),t.uniform1f(this.u.uShadow,0)),t.drawArraysInstanced(t.TRIANGLES,0,6,e)}drawMissiles(e){this.missileCount!==0&&(this.bindProgram(e),this.gl.bindVertexArray(this.missileVao),this.drawWithShadow(this.missileCount))}dispose(){let e=this.gl;e.deleteProgram(this.program),this.wakes.dispose(),this.groundBuf.dispose(),this.missileBuf.dispose(),this.wreckBuf.dispose(),e.deleteBuffer(this.quadBuf),e.deleteVertexArray(this.groundVao),e.deleteVertexArray(this.missileVao),e.deleteVertexArray(this.wreckVao),e.deleteTexture(this.atlasTex)}};function ts(e,t){if(t.name?.nameScaleFactor!==void 0&&(e.name.nameScaleFactor=t.name.nameScaleFactor),t.name?.cullThreshold!==void 0&&(e.name.cullThreshold=t.name.cullThreshold),t.name?.hoverFadeAlpha!==void 0&&(e.name.hoverFadeAlpha=t.name.hoverFadeAlpha),t.name?.hoverGlowWidth!==void 0&&(e.name.hoverGlowWidth=t.name.hoverGlowWidth),t.name?.hoverGlowAlpha!==void 0&&(e.name.hoverGlowAlpha=t.name.hoverGlowAlpha),t.cosmetics?.flagOpacity!==void 0&&(e.name.flagAlpha=t.cosmetics.flagOpacity),t.structure?.iconSize!==void 0&&(e.structure.iconSize=t.structure.iconSize),(t.structure?.classicIcons??!0)&&(e.structure.borderDarken=.7,e.structure.fillDarken=1,e.structure.iconDarken=.3,e.structure.iconAlpha=.9),t.structure?.classicNumbers!==void 0&&(e.structureLevel.classicFont=t.structure.classicNumbers),t.structure?.showDots===!1&&(e.structure.crowdControl=!1),t.mapOverlay?.navalHighlight!==void 0&&(e.mapOverlay.navalHighlight=t.mapOverlay.navalHighlight),t.mapOverlay?.highlightFillBrighten!==void 0&&(e.mapOverlay.highlightFillBrighten=t.mapOverlay.highlightFillBrighten),t.mapOverlay?.highlightBrighten!==void 0&&(e.mapOverlay.highlightBrighten=t.mapOverlay.highlightBrighten),t.mapOverlay?.highlightThicken!==void 0&&(e.mapOverlay.highlightThicken=t.mapOverlay.highlightThicken),t.mapOverlay?.territorySaturation!==void 0&&(e.mapOverlay.territorySaturation=t.mapOverlay.territorySaturation),t.mapOverlay?.territoryAlpha!==void 0&&(e.mapOverlay.territoryAlpha=t.mapOverlay.territoryAlpha),t.mapOverlay?.coordinateGridOpacity!==void 0&&(e.mapOverlay.coordinateGridOpacity=t.mapOverlay.coordinateGridOpacity),t.mapOverlay?.staleNukeColor!==void 0){let n=x(t.mapOverlay.staleNukeColor);n!==null&&(e.mapOverlay.staleNukeR=n[0]/255,e.mapOverlay.staleNukeG=n[1]/255,e.mapOverlay.staleNukeB=n[2]/255)}if(t.mapOverlay?.friendlyTintColor!==void 0&&$(t.mapOverlay.friendlyTintColor,(t,n,r)=>{e.mapOverlay.friendlyTintR=t,e.mapOverlay.friendlyTintG=n,e.mapOverlay.friendlyTintB=r}),t.mapOverlay?.embargoTintColor!==void 0&&$(t.mapOverlay.embargoTintColor,(t,n,r)=>{e.mapOverlay.embargoTintR=t,e.mapOverlay.embargoTintG=n,e.mapOverlay.embargoTintB=r}),t.mapOverlay?.friendlyTintRatio!==void 0&&(e.mapOverlay.friendlyTintRatio=t.mapOverlay.friendlyTintRatio),t.mapOverlay?.embargoTintRatio!==void 0&&(e.mapOverlay.embargoTintRatio=t.mapOverlay.embargoTintRatio),t.altView?.fillAlpha!==void 0&&(e.altView.fillAlpha=t.altView.fillAlpha),t.affiliation?.selfColor!==void 0&&$(t.affiliation.selfColor,(t,n,r)=>{e.affiliation.selfR=t,e.affiliation.selfG=n,e.affiliation.selfB=r}),t.affiliation?.allyColor!==void 0&&$(t.affiliation.allyColor,(t,n,r)=>{e.affiliation.allyR=t,e.affiliation.allyG=n,e.affiliation.allyB=r}),t.affiliation?.enemyColor!==void 0&&$(t.affiliation.enemyColor,(t,n,r)=>{e.affiliation.enemyR=t,e.affiliation.enemyG=n,e.affiliation.enemyB=r}),t.railroad?.railMinZoom!==void 0&&(e.railroad.railMinZoom=t.railroad.railMinZoom),t.railroad?.railThickness!==void 0&&(e.railroad.railThickness=t.railroad.railThickness),t.smallPlayerGlow?.strength!==void 0&&(e.smallPlayerGlow.strength=t.smallPlayerGlow.strength),t.passEnabled?.fx!==void 0&&(e.passEnabled.fx=t.passEnabled.fx),t.passEnabled?.fallout!==void 0&&(e.passEnabled.falloutBloom=t.passEnabled.fallout,e.passEnabled.falloutLight=t.passEnabled.fallout),t.terrain?.backgroundColor!==void 0&&(e.terrain.backgroundColor=t.terrain.backgroundColor),t.terrain?.oceanColor!==void 0&&(e.terrain.oceanColor=t.terrain.oceanColor),t.terrain?.sandColor!==void 0&&(e.terrain.sandColor=t.terrain.sandColor),t.terrain?.plainsColor!==void 0&&(e.terrain.plainsColor=t.terrain.plainsColor),t.terrain?.highlandColor!==void 0&&(e.terrain.highlandColor=t.terrain.highlandColor),t.terrain?.mountainColor!==void 0&&(e.terrain.mountainColor=t.terrain.mountainColor),t.lighting?.ambient!==void 0&&(e.lighting.ambient=t.lighting.ambient,e.lighting.enabled=t.lighting.ambient<1),t.lighting?.falloffPower!==void 0&&(e.lighting.falloffPower=t.lighting.falloffPower),t.name?.darkNames!==void 0){let n=t.name.darkNames;e.name.fillUsePlayerColor=!n,e.name.outlineUsePlayerColor=n;let r=+!n;e.name.outlineR=r,e.name.outlineG=r,e.name.outlineB=r}t.palette!==void 0&&(e.theme=Pe(t.palette))}function $(e,t){let n=x(e);n!==null&&t(n[0]/255,n[1]/255,n[2]/255)}var ns=1.5,rs=4096;function is(e,t,n){let r=new Map;for(let n of e){let e=n%t,i=(n-e)/t,a=r.get(i);a===void 0?r.set(i,{min:e,max:e}):(e<a.min&&(a.min=e),e>a.max&&(a.max=e))}let i=[...r.keys()].sort((e,t)=>e-t),a=[];for(let e of i){let t=r.get(e),n=t.max-t.min+1,i=a[a.length-1];if(i&&i.y+i.h===e){let e=Math.min(i.x,t.min),r=Math.max(i.x+i.w-1,t.max),a=(r-e+1)*(i.h+1),o=i.sourceArea+n,s=a-o;if(a<=o*ns||s<=rs){i.x=e,i.w=r-e+1,i.h++,i.sourceArea=o;continue}}a.push({x:t.min,y:e,w:n,h:1,sourceArea:n})}let o=0;for(let e of a)o+=e.w*e.h;let s=new Uint8Array(o),c=Array(a.length),l=0;for(let e=0;e<a.length;e++){let{x:r,y:i,w:o,h:u}=a[e];for(let e=0;e<u;e++){let a=(i+e)*t;for(let e=0;e<o;e++)s[l++]=n(a+r+e)}c[e]={x:r,y:i,w:o,h:u}}return{rects:c,bytes:s}}function as(e,t){for(let[,n]of os(e,t))n()}function os(e,t){let{units:n,tick:r}=t;return[[`land`,()=>ss(e,t)],[`units`,()=>e.updateUnits(n,r)],[`effects`,()=>e.playEffects(n,r)],[`followers`,()=>e.followUnits(n,r)],...t.structuresDirty?[[`buildings`,()=>e.updateStructures(n)],[`places`,()=>e.updatePlaces(n)]]:[],[`news and names`,()=>cs(e,t)]]}function ss(e,t){t.changedTiles?(t.changedTiles.length>0&&e.uploadLiveDelta(t.tileState,t.changedTiles),t.trailDirtyRowMax>=0&&e.uploadLiveTrailDelta(t.trailState,t.trailDirtyRowMin,t.trailDirtyRowMax,t.changedTrailTiles)):e.uploadTileAndTrailState(t.tileState,t.trailState),e.updateSpiralRibbons(t.spiralRibbons),t.railroadDirty&&(e.uploadRailroadState(t.railroadState,t.railroadDirtyRowMin,t.railroadDirtyRowMax),t.revealedRailTiles.length>0&&e.applyRailroadDust(t.revealedRailTiles))}function cs(e,t){t.events.deadUnits.length>0&&e.applyDeadUnits(t.events.deadUnits),t.events.conquestEvents.length>0&&e.applyConquestEvents(t.events.conquestEvents),t.events.bonusEvents.length>0&&e.applyBonusEvents(t.events.bonusEvents);let{eliminations:n,victories:r}=t.events;(n.length>0||r.length>0)&&e.applyGreatMoments(n,r),e.updateAttackRings(t.attackRings),e.updateNukeTelegraphs(t.nukeTelegraphs),e.updateNames(t.names,t.players,t.namesSnap??!1,t.playerStatus),t.relationsDirty&&e.updateRelations(t.relationMatrix,t.relationSize),e.setSAMAllianceClusters(t.allianceClusters)}var ls=40,us=class{constructor(){this.visuals=new Map,this.shown=new Map}next(e){return this.follow({tick:e.ticks(),players:e.armyViews().map(e=>({smallID:e.smallID(),influence:e.influence()})),news:e.updatesSinceLastTick()?.[u.Influence]??[],own:e.myPlayer()?.influence()?.own??[]})}follow(e){let{tick:t,news:n}=e,r=this.look(e);for(let e of n)r=this.told(e,t)||r;for(let[e,n]of this.visuals)n.endedTick===null||t-n.endedTick<=ls||(this.visuals.delete(e),r=!0);return r?[...this.visuals.values()].map(e=>({...e})):null}clear(){this.visuals.clear(),this.shown.clear()}look({tick:e,players:t,news:n,own:r}){let i=n.length>0;for(let{smallID:e,influence:n}of t)n!==(this.shown.get(e)??null)&&(i=!0,n===null?this.shown.delete(e):this.shown.set(e,n));if(!i)return!1;let a=new Set(r.map(e=>e.id)),o=new Set;for(let[e,{on:t}]of this.shown)for(let n of t){o.add(n.id);let t=this.visuals.get(n.id);this.visuals.set(n.id,ds(n,e,a.has(n.id),t))}for(let t of this.visuals.values())o.has(t.id)||(t.endedTick??=e);return!0}told(e,t){let n=this.visuals.get(e.id);return n===void 0?!1:(e.tiles!==void 0&&(n.tiles=e.tiles),(e.event===`ended`||e.event===`broken`)&&(n.endedTick=t,n.broken=e.event===`broken`),!0)}};function ds(e,t,n,r){return{id:e.id,kind:e.kind,target:t,startTick:e.since,endTick:e.until,endedTick:null,broken:!1,tile:e.tile,tiles:r?.tiles??null,other:e.other,progress:e.progress/1e3,pot:e.pot,yours:n}}export{lr as $,wt as $t,pi as A,nn as At,Vr as B,Lt as Bt,z as C,gn as Ct,wi as D,cn as Dt,Ci as E,N as Et,Gr as F,qt as Ft,br as G,O as Gt,Ar as H,Wt as Ht,Ur as I,Vt as It,hr as J,bt as Jt,Dr as K,Mt as Kt,Wr as L,Rt as Lt,Zr as M,Jt as Mt,Xr as N,Xt as Nt,Ei as O,un as Ot,R as P,Pt,sr as Q,Tt as Qt,zr as R,zt as Rt,Pi as S,hn as St,Ai as T,M as Tt,Or as U,Ht as Ut,Br as V,Bt as Vt,yr as W,Nt as Wt,mr as X,E as Xt,pr as Y,xt as Yt,vr as Z,vt as Zt,ma as _,b as _n,vn as _t,ts as a,lt as an,Jn as at,Zi as b,pn as bt,no as c,Ze as cn,Ln as ct,Pa as d,et as dn,Pn as dt,Et as en,cr as et,Ia as f,C as fn,Nn as ft,pa as g,T as gn,An as gt,ba as h,Qe as hn,Dn as ht,is as i,jt as in,qn as it,fi as j,Zt as jt,Ti as k,$t as kt,Ka as l,tt as ln,Fn as lt,ka as m,$e as mn,P as mt,as as n,Ct as nn,tr as nt,es as o,ct as on,Yn as ot,Fa as p,w as pn,En as pt,ur as q,yt as qt,os as r,kt as rn,er as rt,ao as s,qe as sn,Zn as st,us as t,St as tn,or as tt,K as u,S as un,In as ut,ya as v,x as vn,yn as vt,Ni as w,fn as wt,Ki as x,mn as xt,fa as y,y as yn,Tn as yt,Rr as z,Ut as zt};