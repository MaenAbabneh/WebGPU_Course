
# WebGPU Course Demo

Minimal WebGPU starter from the Google WebGPU Codelab. It sets up a device, a render pipeline, and draws a cyan square (two triangles) on an HTML5 canvas using WGSL shaders.

## What This Project Shows
- Acquire a GPU adapter/device and configure a canvas context.
- Upload vertex data to a GPU buffer and describe its layout.
- Create a render pipeline with WGSL vertex/fragment shaders.
- Record commands with a render pass encoder and submit them to the GPU queue.

## Project Structure
- [index.html](index.html): Hosts the canvas and loads the module script.
- [script.js](script.js): WebGPU setup, buffer creation, pipeline configuration, and draw call.
- [style.css](style.css): Centers the canvas on the page and adds a border.

## Prerequisites
- A WebGPU-capable browser (Chrome 113+, Edge 113+, or Chrome Canary with WebGPU enabled).
- Desktop GPU drivers reasonably up to date.
- Local HTTP server (ES modules require running from `http://`, not from `file://`). Any simple server works: `python -m http.server 8000`, `npx serve`, `npx http-server`, etc.

### Enabling WebGPU (if disabled)
- Chrome/Edge: navigate to `chrome://flags/#enable-unsafe-webgpu` and enable it, then restart.
- Ensure "Use hardware acceleration when available" is on in browser settings.

## Run the Demo
1) Install any static server (pick one):
	- Python 3: `python -m http.server 8000`
	- Node: `npx serve` or `npx http-server`
2) From the repo root, start the server (example with Python shown above).
3) Open `http://localhost:8000/` in a WebGPU-enabled browser.
4) You should see a cyan square centered on a light-gray page.

## How It Works
1) Adapter + device: `navigator.gpu.requestAdapter()` then `adapter.requestDevice()`.
2) Canvas context: `canvas.getContext("webgpu")` and `context.configure({ device, format })` using the preferred format from `navigator.gpu.getPreferredCanvasFormat()`.
3) Geometry: vertex buffer holds two triangles covering a square; layout uses `float32x2` positions.
4) Shaders (WGSL):
	- Vertex: passes position to clip space: `vec4f(pos, 0.0, 1.0)`.
	- Fragment: outputs solid cyan `vec4f(0.0, 1.0, 1.0, 1.0)`.
5) Pipeline: created with `layout: 'auto'` and the vertex buffer layout.
6) Render pass: clears to white with alpha 0, binds pipeline and vertex buffer, calls `draw(6)`.
7) Submit: encoder is finished and submitted via `device.queue.submit(...)`.

## Troubleshooting
- "WebGPU adapter not found" → Browser/flag support missing, or GPU/driver unsupported.
- Blank page → Check console for errors; ensure you are serving over HTTP (not `file://`).
- Colors inverted or artifacts → Update GPU drivers; try a different browser build.

## Next Steps / Experiments
- Add per-vertex colors and pass them through the pipeline.
- Animate vertices or add uniforms for transforms.
- Change clear color and fragment output to explore blending and transparency.
- Resize handling: update the canvas size and reconfigure the context on `resize`.

## References
- Google WebGPU Codelab: https://developers.google.com/codelabs/webgpu
- WebGPU Spec (W3C): https://www.w3.org/TR/webgpu/
- WebGPU Samples: https://webgpu.github.io/webgpu-samples/
