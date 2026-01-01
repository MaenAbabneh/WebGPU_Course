# WebGPU Course Demo – Conway's Game of Life

A WebGPU implementation of Conway's Game of Life. This project demonstrates GPU compute shaders for cellular automata simulation and render pipelines for visualization on an HTML5 canvas using WGSL shaders.

## What This Project Shows
- Acquire a GPU adapter/device and configure a canvas context.
- Create and manage GPU storage buffers for cell state data.
- Implement a **compute shader** that applies Conway's Game of Life rules in parallel.
- Create a **render pipeline** with instancing to visualize a grid of cells.
- Swap between ping-pong buffers to alternate input/output state each frame.
- Record compute and render passes, then submit commands to the GPU queue.

## Project Structure
- [index.html](index.html): Hosts the canvas and loads the module script.
- [script.js](script.js): WebGPU setup, buffer creation, compute & render pipelines, and simulation loop.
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
4) You should see a 32×32 grid of colored cells animating with Conway's Game of Life rules.

## How It Works
1) **Adapter + device**: `navigator.gpu.requestAdapter()` then `adapter.requestDevice()`.
2) **Canvas context**: `canvas.getContext("webgpu")` and `context.configure({ device, format })` using the preferred format from `navigator.gpu.getPreferredCanvasFormat()`.
3) **Grid setup**: 32×32 grid of cells, each initialized randomly (60% chance of being alive).
4) **Storage buffers**: Two ping-pong buffers hold cell state (Uint32Array); the compute shader reads from one and writes to the other each frame.
5) **Compute shader** (WGSL):
    - Counts active neighbors for each cell (8 surrounding cells with wrapping).
    - Applies Conway's rules:
      - **2 neighbors**: cell stays in current state.
      - **3 neighbors**: cell becomes or stays alive.
      - **Otherwise**: cell dies.
    - Workgroup size: 8×8 for efficient GPU execution.
6) **Render shader** (WGSL):
    - **Vertex shader**: Uses instancing to position each cell in the grid; scales cell size based on state (alive=1, dead=0).
    - **Fragment shader**: Colors each cell based on its grid position: `vec4f(cell_x/grid_x, cell_y/grid_y, 1.0 - cell_x/grid_x, 1)`.
7) **Simulation loop**: Every 250ms (UPDATE_INTERVAL):
    - Run the compute pass to update cell states.
    - Render the grid with the updated state.
    - Swap buffer indices for the next iteration.

## Troubleshooting
- "WebGPU adapter not found" → Browser/flag support missing, or GPU/driver unsupported.
- Blank page → Check console for errors; ensure you are serving over HTTP (not `file://`).
- Simulation frozen → Verify compute shader is running; check browser DevTools for shader errors.
- No animation → Ensure `setInterval(updateGrid, UPDATE_INTERVAL)` is executing (check console).

## Key Parameters
- `GRID_SIZE = 32`: Size of the grid (32×32 cells).
- `UPDATE_INTERVAL = 250`: Milliseconds between each simulation step.
- `WORKGROUP_SIZE = 8`: Compute shader workgroup dimension (8×8 threads per group).

## Next Steps / Experiments
- Adjust `GRID_SIZE` for larger or smaller grids.
- Change `UPDATE_INTERVAL` to speed up or slow down the simulation.
- Modify the fragment shader color mapping for different visual effects.
- Add interactive controls to pause/reset the simulation.
- Implement preset patterns (gliders, oscillators, etc.) as initial states.
- Resize handling: update the canvas size and reconfigure the context on `resize`.

## References
- Google WebGPU Codelab: https://developers.google.com/codelabs/webgpu
- WebGPU Spec (W3C): https://www.w3.org/TR/webgpu/
- WebGPU Samples: https://webgpu.github.io/webgpu-samples/
- Conway's Game of Life: https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life
