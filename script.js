const adapter = await navigator.gpu.requestAdapter();
if(!adapter) {
    throw new Error("WebGPU adapter not found.");
}

const device = await adapter.requestDevice();
const canvas = document.getElementById('webgpu-canvas');

const context = canvas.getContext('webgpu');
if(!context) {
    throw new Error("WebGPU context not found.");
}

const canvasFormat = navigator.gpu.getPreferredCanvasFormat();

context.configure({
    device: device,
    format: canvasFormat,
})

const vertices = new Float32Array([
    // triangle 1
    -0.8 , -0.8,
     0.8 , -0.8,
     0.8 ,  0.8,
     // triangle 2
    -0.8 ,  -0.8,
     0.8 ,  0.8,
    -0.8 ,  0.8,
])

const vertexBuffer = device.createBuffer({
    label: 'Vertex Buffer',
    size: vertices.byteLength,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
});

device.queue.writeBuffer(vertexBuffer, 0, vertices);

const vertexBufferLayout = {
    arrayStride: 8,
    attributes: [
        {
            format: 'float32x2',
            offset: 0,
            shaderLocation: 0,
        },
    ],
};

const cellShaderModule = device.createShaderModule({
    label: 'Cell Shader',
    code: `
        @vertex
        fn vs_main(@location(0) pos : vec2f) -> @builtin(position) vec4f {
            return vec4f(pos, 0.0, 1.0);
        }
        @fragment
        fn fs_main() -> @location(0) vec4f {
            return vec4f(0.0, 1.0, 1.0, 1.0);
        }`,
})

const cellPipeline = device.createRenderPipeline({
    label: 'Cell Pipeline',
    layout: 'auto',
    vertex: {
        module: cellShaderModule,
        entryPoint: 'vs_main',
        buffers: [vertexBufferLayout],
    },
    fragment: {
        module: cellShaderModule,
        entryPoint: 'fs_main',
        targets: [{format:canvasFormat}],
    },
})
const encoder = device.createCommandEncoder();

const pass = encoder.beginRenderPass({
    colorAttachments: [{
        view: context.getCurrentTexture().createView(),
        loadOp: 'clear',
        storeOp: 'store',
        clearValue: [1 , 1, 1, 0],
    }],
});
pass.setPipeline(cellPipeline);
pass.setVertexBuffer(0, vertexBuffer);
pass.draw(vertices.length / 2);

pass.end();

device.queue.submit([encoder.finish()]);