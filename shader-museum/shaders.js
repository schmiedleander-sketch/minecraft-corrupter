// Repository of all shader exhibits inside the museum
// Each contains vertex/fragment GLSL, meta information, and standard uniforms configurations.

const SHADERS = [
  {
    id: "cosmic-plasma",
    name: "Cosmic Plasma",
    category: "Organic / Flow",
    description: "An animated plasma wave using multi-octave sine and cosine fields coupled with high-frequency domain warping. Responds to mouse interaction to bend gravity fields.",
    vertexShader: `
      attribute vec2 a_position;
      varying vec2 v_texcoord;
      void main() {
        v_texcoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 v_texcoord;

      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      // Control params mapped from sliders
      uniform float u_speed;
      uniform float u_complexity;
      uniform float u_scale;
      uniform float u_brightness;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 m = u_mouse / u_resolution.xy;

        // Apply scaling
        vec2 p = (uv - 0.5) * u_scale * 10.0;

        // Add mouse repulsion logic
        float distToMouse = distance(uv, m);
        p += (uv - m) * (1.0 / (distToMouse + 0.15)) * 0.12;

        float t = u_time * u_speed * 1.5;

        // Calculate plasma waves
        float val1 = sin(p.x + t) + sin(p.y + t);
        float val2 = sin(p.x + sin(t)) + cos(p.y + cos(t));
        float val3 = sin(distance(p, vec2(0.0)) - t);

        // Complex warp
        float r = sin(val1 + val2 + val3 + t * 0.5) * 0.5 + 0.5;
        float g = cos(val1 - val3 + t * 0.8) * 0.5 + 0.5;
        float b = sin(val3 * u_complexity * 3.0 + t) * 0.5 + 0.5;

        // Boost color by brightness
        vec3 color = vec3(r, g, b) * u_brightness * 1.3;

        // Add subtle radial vignette
        float vignette = uv.x * uv.y * (1.0 - uv.x) * (1.0 - uv.y);
        vignette = clamp(pow(16.0 * vignette, 0.25), 0.0, 1.0);

        gl_FragColor = vec4(color * vignette, 1.0);
      }
    `,
    params: [
      { id: "param-1", name: "Speed", min: 0.1, max: 2.0, default: 0.8, uniform: "u_speed" },
      { id: "param-2", name: "Wave Complexity", min: 0.5, max: 4.0, default: 1.5, uniform: "u_complexity" },
      { id: "param-3", name: "Scale", min: 0.5, max: 3.0, default: 1.2, uniform: "u_scale" },
      { id: "param-4", name: "Brightness", min: 0.2, max: 2.0, default: 1.0, uniform: "u_brightness" }
    ]
  },
  {
    id: "psychedelic-fractal",
    name: "Mandelbrot Dream",
    category: "Math / Fractal",
    description: "An animated, mouse-reactive Julia Set explorer. Zoom and rotation are dynamically governed by your mouse coordinates and parameter settings.",
    vertexShader: `
      attribute vec2 a_position;
      varying vec2 v_texcoord;
      void main() {
        v_texcoord = a_position;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 v_texcoord;

      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      uniform float u_zoom;
      uniform float u_iterations;
      uniform float u_warp;
      uniform float u_hue;

      // Color utility
      vec3 hsv2rgb(vec3 c) {
        vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
        vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
        return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
      }

      void main() {
        vec2 st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 m = (u_mouse - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

        // Zoom mapping
        st *= (3.5 / (u_zoom * 5.0 + 0.1));

        // Animated Julia constant combined with interactive mouse input
        vec2 c = vec2(-0.7, 0.27015) + m * 0.15;
        c.x += sin(u_time * 0.15) * 0.05 * u_warp;
        c.y += cos(u_time * 0.1) * 0.05 * u_warp;

        vec2 z = st;
        float iter = 0.0;
        const float max_loops = 120.0;
        float limit = u_iterations * 60.0 + 10.0;

        for (float i = 0.0; i < max_loops; i++) {
          if (i > limit) break;

          // z = z^2 + c
          float x = (z.x * z.x - z.y * z.y) + c.x;
          float y = (2.0 * z.x * z.y) + c.y;

          if (x*x + y*y > 4.0) {
            iter = i;
            break;
          }
          z = vec2(x, y);
        }

        vec3 color = vec3(0.0);
        if (iter < limit) {
          // Normalize color palette using HSV transform
          float h = iter / limit + u_hue + u_time * 0.02;
          float s = 0.85;
          float v = sin(iter * 0.2) * 0.4 + 0.6;
          color = hsv2rgb(vec3(h, s, v));
        }

        gl_FragColor = vec4(color, 1.0);
      }
    `,
    params: [
      { id: "param-1", name: "Zoom Level", min: 0.1, max: 4.0, default: 1.0, uniform: "u_zoom" },
      { id: "param-2", name: "Detail Limit", min: 0.1, max: 2.0, default: 1.0, uniform: "u_iterations" },
      { id: "param-3", name: "Time Distortion", min: 0.0, max: 3.0, default: 1.0, uniform: "u_warp" },
      { id: "param-4", name: "Base Hue Shift", min: 0.0, max: 1.0, default: 0.3, uniform: "u_hue" }
    ]
  },
  {
    id: "retro-starfield",
    name: "Neon Starfield",
    category: "Retro / Synthwave",
    description: "A pseudo-3D flight through a procedural infinite starfield, with dynamic warp speed and colorful nebula gases reacting to your cursor.",
    vertexShader: `
      attribute vec2 a_position;
      varying vec2 v_texcoord;
      void main() {
        v_texcoord = a_position;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 v_texcoord;

      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      uniform float u_warp_speed;
      uniform float u_density;
      uniform float u_star_size;
      uniform float u_glow;

      // Hash function
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 m = (u_mouse - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

        // Apply mouse sway
        uv -= m * 0.4;

        float time = u_time * u_warp_speed * 0.8;
        vec3 finalColor = vec3(0.0);

        // Create layered star fields for 3D depth parallax
        for (float i = 1.0; i <= 3.0; i++) {
          float depth = fract(time * 0.2 + i * 0.33);
          float scale = mix(20.0, 0.5, depth);
          vec2 gridUv = uv * scale;
          vec2 cellId = floor(gridUv);
          vec2 localUv = fract(gridUv) - 0.5;

          // Hash cell ID to place a single star
          float rand = hash(cellId);
          if (rand < u_density * 0.5) {
            float size = u_star_size * 0.05 * rand * (1.0 - depth);
            float dist = length(localUv);

            // Neon neon shades based on depth layer
            vec3 starColor = vec3(0.5) + 0.5 * cos(vec3(0.0, 2.0, 4.0) + cellId.y + time);

            // High radial glow
            float flare = smoothstep(size, 0.0, dist) * depth;
            float glow = exp(-dist * (15.0 - u_glow * 10.0)) * 0.3 * depth;

            finalColor += starColor * (flare + glow);
          }
        }

        // Add procedural colorful gas backdrop
        float gas = sin(uv.x * 2.0 + time * 0.2) * cos(uv.y * 2.0 - time * 0.1);
        vec3 gasColor = vec3(0.1, 0.0, 0.2) * (gas + 1.0);
        finalColor += gasColor * u_glow * 0.5;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `,
    params: [
      { id: "param-1", name: "Warp Speed", min: 0.1, max: 3.0, default: 1.2, uniform: "u_warp_speed" },
      { id: "param-2", name: "Star Density", min: 0.1, max: 2.0, default: 1.0, uniform: "u_density" },
      { id: "param-3", name: "Star Size", min: 0.1, max: 3.0, default: 1.0, uniform: "u_star_size" },
      { id: "param-4", name: "Nebula Glow", min: 0.0, max: 2.0, default: 1.2, uniform: "u_glow" }
    ]
  },
  {
    id: "crt-caustic",
    name: "Underwater Caustics",
    category: "Fluid / Organic",
    description: "An algorithm reconstructing swimming pool bottom light rays (water caustics) intersecting an infinite water volume, rendered with a subtle chromatic aberration overlay.",
    vertexShader: `
      attribute vec2 a_position;
      varying vec2 v_texcoord;
      void main() {
        v_texcoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 v_texcoord;

      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      uniform float u_speed;
      uniform float u_refraction;
      uniform float u_dispersion;
      uniform float u_wave_depth;

      #define MAX_ITER 5

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 m = u_mouse / u_resolution.xy;

        vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        p *= 8.0;

        // Interactive gravity bend from mouse
        float mouseDist = distance(uv, m);
        p += (p - m * 8.0) * (exp(-mouseDist * 3.0) * u_refraction * 0.5);

        float time = u_time * u_speed * 0.5;
        vec2 i = vec2(p);
        float c = 1.0;
        float inten = .005 * u_wave_depth;

        // Iterate caustics calculations
        for (int n = 0; n < MAX_ITER; n++) {
          float t = time * (1.0 - (3.5 / float(n+1)));
          i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
          c += 1.0 / length(vec2(p.x / (sin(i.x+t)/inten), p.y / (cos(i.y+t)/inten)));
        }

        c /= float(MAX_ITER);
        c = 1.17-pow(c, 1.4);

        // Chromatic dispersion simulator
        float r = c + 0.05 * u_dispersion;
        float g = c;
        float b = c - 0.05 * u_dispersion;

        vec3 color = vec3(pow(abs(r), 8.0), pow(abs(g), 8.0), pow(abs(b), 8.0));
        color = clamp(color + vec3(0.0, 0.17, 0.3), 0.0, 1.0); // Aquatic deep water base tint

        gl_FragColor = vec4(color, 1.0);
      }
    `,
    params: [
      { id: "param-1", name: "Speed Factor", min: 0.1, max: 3.0, default: 1.0, uniform: "u_speed" },
      { id: "param-2", name: "Mouse Refraction", min: 0.1, max: 3.0, default: 1.5, uniform: "u_refraction" },
      { id: "param-3", name: "Color Dispersion", min: 0.0, max: 2.0, default: 0.8, uniform: "u_dispersion" },
      { id: "param-4", name: "Wave Depth", min: 0.5, max: 4.0, default: 2.0, uniform: "u_wave_depth" }
    ]
  }
];
