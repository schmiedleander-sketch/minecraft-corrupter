// Main Application WebGL and UI Logic

let gl;
let currentProgram = null;
let vertexShaderObj = null;
let fragmentShaderObj = null;

let positionBuffer;
let positionAttributeLocation;

let activeShader = SHADERS[0];
let startTime = Date.now();
let mouseX = 0;
let mouseY = 0;
let currentMouseX = 0;
let currentMouseY = 0;

// Parameter state tracker
const paramValues = {};

// DOM Elements
const canvas = document.getElementById("webgl-canvas");
const fallbackMessage = document.getElementById("fallback-message");
const shaderListEl = document.getElementById("shader-list");
const exhibitTitleEl = document.getElementById("exhibit-title");
const exhibitDescEl = document.getElementById("exhibit-desc");
const btnToggleCode = document.getElementById("btn-toggle-code");
const codeViewerContainer = document.getElementById("code-viewer-container");
const codeDisplay = document.getElementById("code-display");
const btnCopyCode = document.getElementById("btn-copy-code");
const btnFullscreen = document.getElementById("btn-fullscreen");
const btnToggleUI = document.getElementById("btn-toggle-ui");
const uiToggleText = document.getElementById("ui-toggle-text");
const btnReset = document.getElementById("btn-reset");
const appContainer = document.querySelector(".app-container");

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  initWebGL();
  setupShaderList();
  selectShader(SHADERS[0]);
  setupEventListeners();
  requestAnimationFrame(render);
});

// Setup WebGL context
function initWebGL() {
  gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");

  if (!gl) {
    showFallback("WebGL could not be initialized. Please try another browser.");
    return;
  }

  // Setup vertex position buffer (a quad spanning the clip space)
  positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]),
    gl.STATIC_DRAW
  );
}

// Show error messages inside the viewport
function showFallback(msg) {
  fallbackMessage.textContent = msg;
  fallbackMessage.classList.remove("hidden");
  canvas.classList.add("hidden");
}

function hideFallback() {
  fallbackMessage.classList.add("hidden");
  canvas.classList.remove("hidden");
}

// Populate side menu with interactive exhibits
function setupShaderList() {
  shaderListEl.innerHTML = "";

  SHADERS.forEach((shader, idx) => {
    const item = document.createElement("div");
    item.className = "shader-item";
    if (shader.id === activeShader.id) {
      item.classList.add("active");
    }

    item.innerHTML = `
      <div class="shader-item-name">${shader.name}</div>
      <div class="shader-item-type">${shader.category}</div>
    `;

    item.addEventListener("click", () => {
      // De-activate current
      document.querySelectorAll(".shader-item").forEach(el => el.classList.remove("active"));
      item.classList.add("active");
      selectShader(shader);
    });

    shaderListEl.appendChild(item);
  });
}

// Complete process of compiling, linking and UI loading for selected shader
function selectShader(shader) {
  activeShader = shader;
  hideFallback();

  // Set textual information
  exhibitTitleEl.textContent = shader.name;
  exhibitDescEl.textContent = shader.description;
  codeDisplay.textContent = shader.fragmentShader.trim();

  // Reset sliders for this shader specifically
  setupSliders(shader);

  // Compile WebGL Shaders
  compileAndLinkProgram(shader);
}

// Dynamically scale/rename/reconfigure parameter inputs
function setupSliders(shader) {
  shader.params.forEach(param => {
    const labelEl = document.getElementById(`label-${param.id}`);
    const valEl = document.getElementById(`val-${param.id}`);
    const inputEl = document.getElementById(param.id);

    if (labelEl && valEl && inputEl) {
      labelEl.textContent = param.name;
      inputEl.min = param.min;
      inputEl.max = param.max;
      inputEl.step = (param.max - param.min) / 100;
      inputEl.value = param.default;
      valEl.textContent = Number(param.default).toFixed(2);

      // Store state
      paramValues[param.uniform] = param.default;

      // Attach event handler
      // Clean event listeners to avoid stacks
      const newEl = inputEl.cloneNode(true);
      inputEl.parentNode.replaceChild(newEl, inputEl);

      newEl.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        paramValues[param.uniform] = val;
        valEl.textContent = val.toFixed(2);
      });
    }
  });
}

// Compile Shader logic
function compileAndLinkProgram(shader) {
  if (currentProgram) {
    gl.deleteProgram(currentProgram);
  }
  if (vertexShaderObj) {
    gl.deleteShader(vertexShaderObj);
  }
  if (fragmentShaderObj) {
    gl.deleteShader(fragmentShaderObj);
  }

  // Compile Vertex
  vertexShaderObj = compileShader(gl.VERTEX_SHADER, shader.vertexShader);
  if (!vertexShaderObj) return;

  // Compile Fragment
  fragmentShaderObj = compileShader(gl.FRAGMENT_SHADER, shader.fragmentShader);
  if (!fragmentShaderObj) return;

  // Create & Link Program
  currentProgram = gl.createProgram();
  gl.attachShader(currentProgram, vertexShaderObj);
  gl.attachShader(currentProgram, fragmentShaderObj);
  gl.linkProgram(currentProgram);

  if (!gl.getProgramParameter(currentProgram, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(currentProgram);
    showFallback(`Program Link Error: ${log}`);
    currentProgram = null;
    return;
  }

  // Find attribute layout
  positionAttributeLocation = gl.getAttribLocation(currentProgram, "a_position");
}

function compileShader(type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    const typeStr = type === gl.VERTEX_SHADER ? "Vertex" : "Fragment";
    showFallback(`Error compiling ${typeStr} shader:\n${log}`);
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

// Responsive resize and viewport adjustments
function resizeCanvas() {
  const displayWidth  = canvas.clientWidth;
  const displayHeight = canvas.clientHeight;

  if (canvas.width  !== displayWidth || canvas.height !== displayHeight) {
    canvas.width  = displayWidth;
    canvas.height = displayHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
}

// Global Event Routing
function setupEventListeners() {
  // Capture global window sizes
  window.addEventListener("resize", resizeCanvas);

  // Trace Mouse coords relative to WebGL Canvas
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = rect.height - (e.clientY - rect.top); // Flip Y coordinate for WebGL
  });

  // Touch triggers
  canvas.addEventListener("touchmove", (e) => {
    if (e.touches.length > 0) {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.touches[0].clientX - rect.left;
      mouseY = rect.height - (e.touches[0].clientY - rect.top);
    }
  }, { passive: true });

  // Code Panel toggle accordion
  btnToggleCode.addEventListener("click", () => {
    const isClosed = codeViewerContainer.classList.contains("closed");
    if (isClosed) {
      codeViewerContainer.classList.remove("closed");
      btnToggleCode.textContent = "Hide Code";
    } else {
      codeViewerContainer.classList.add("closed");
      btnToggleCode.textContent = "Show Code";
    }
  });

  // Copy code utility
  btnCopyCode.addEventListener("click", () => {
    navigator.clipboard.writeText(codeDisplay.textContent)
      .then(() => {
        const originalText = btnCopyCode.textContent;
        btnCopyCode.textContent = "Copied!";
        setTimeout(() => {
          btnCopyCode.textContent = originalText;
        }, 1500);
      })
      .catch(err => {
        console.error("Failed to copy code: ", err);
      });
  });

  // Fullscreen support
  btnFullscreen.addEventListener("click", () => {
    const elem = document.getElementById("canvas-container");
    if (!document.fullscreenElement) {
      elem.requestFullscreen().catch(err => {
        alert(`Error enabling fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  });

  // Toggle visual overlay
  btnToggleUI.addEventListener("click", () => {
    const isHidden = appContainer.classList.contains("ui-hidden");
    if (isHidden) {
      appContainer.classList.remove("ui-hidden");
      uiToggleText.textContent = "Hide UI";
    } else {
      appContainer.classList.add("ui-hidden");
      uiToggleText.textContent = "Show UI";
    }
    // Fire resize to trigger correct canvas stretch immediately
    setTimeout(resizeCanvas, 310);
  });

  // Reset to default
  btnReset.addEventListener("click", () => {
    setupSliders(activeShader);
  });
}

// Frame render loops
function render() {
  if (gl && currentProgram) {
    resizeCanvas();

    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(currentProgram);

    // Wire up vertex array
    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);

    // Calculate dynamic uniforms
    const uTimeLoc = gl.getUniformLocation(currentProgram, "u_time");
    const uResolutionLoc = gl.getUniformLocation(currentProgram, "u_resolution");
    const uMouseLoc = gl.getUniformLocation(currentProgram, "u_mouse");

    // Smoothly interpolate mouse movement for fluid kinematics
    currentMouseX += (mouseX - currentMouseX) * 0.08;
    currentMouseY += (mouseY - currentMouseY) * 0.08;

    gl.uniform1f(uTimeLoc, (Date.now() - startTime) / 1000.0);
    gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);
    gl.uniform2f(uMouseLoc, currentMouseX, currentMouseY);

    // Apply specific parameters defined for this shader
    activeShader.params.forEach(param => {
      const paramLoc = gl.getUniformLocation(currentProgram, param.uniform);
      if (paramLoc !== null) {
        gl.uniform1f(paramLoc, paramValues[param.uniform]);
      }
    });

    // Draw full Quad
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  requestAnimationFrame(render);
}
