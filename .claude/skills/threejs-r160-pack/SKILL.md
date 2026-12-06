---
name: threejs-r160-pack
description: "A package of three.js guides for r160 and later, covering React Three Fiber, drei, WebGPU, physics engines, shaders, post-processing, loaders, performance and common errors. Use for three.js or React Three Fiber work when a topic is not covered by threejs-r186, or to cross-check it."
license: See the LICENSE file in this folder
---

# three.js skill package (r160 and later)

A second, larger set of three.js guides, written for r160 and later. Where it disagrees with `threejs-r186`, check the installed release. The AL Marketing Agency site loads r128.

This is one skill holding 24 guides. Do not load them all. Pick the guide that matches the task from the table, read that file, and follow it. Paths are relative to this skill folder.

| Guide | Use it for |
|---|---|
| `guides/threejs-agents/threejs-agents-model-optimizer/SKILL.md` | Use when optimizing 3D models for web delivery: reducing file size, compressing meshes, optimizing textures, or generating LOD. Provides a complete GLTF optimization pipeline using Draco, KTX2, mesh simplification, and gltf-transf |
| `guides/threejs-agents/threejs-agents-scene-builder/SKILL.md` | Use when composing a complete Three.js scene from scratch or when asked to create a 3D visualization. Provides decision trees for choosing lighting setup, materials, camera type, controls, and post-processing pipeline. Orchestrate |
| `guides/threejs-core/threejs-core-math/SKILL.md` | Use when working with 3D math in Three.js: vectors, matrices, quaternions, rotations, colors, or coordinate transforms. Prevents the common mistake of mutating shared vectors, using wrong rotation order, or confusing Euler gimbal  |
| `guides/threejs-core/threejs-core-raycaster/SKILL.md` | Use when implementing mouse picking, hover detection, object selection, or line-of-sight checks in Three.js. Prevents the common mistake of raycasting every mousemove frame, not using layers for filtering, or missing recursive fla |
| `guides/threejs-core/threejs-core-renderer/SKILL.md` | Use when initializing a Three.js renderer, setting up the render loop, handling window resize, configuring tone mapping, or managing color spaces. Prevents the common mistake of not capping pixel ratio, using wrong color space, or |
| `guides/threejs-core/threejs-core-scene-graph/SKILL.md` | Use when creating Three.js scenes, adding objects, managing parent-child hierarchies, or organizing 3D content. Prevents the common mistake of using add() instead of attach() for reparenting, forgetting matrixAutoUpdate, or missin |
| `guides/threejs-errors/threejs-errors-performance/SKILL.md` | Use when a Three.js scene has performance problems: low FPS, memory leaks, too many draw calls, or high GPU memory usage. Prevents the common mistake of forgetting dispose(), creating objects in the render loop, or not using Insta |
| `guides/threejs-errors/threejs-errors-rendering/SKILL.md` | Use when a Three.js scene renders incorrectly: black screen, invisible objects, wrong colors, z-fighting, or broken shadows. Prevents the common mistake of wrong color space, missing material.side, or forgetting updateProjectionMa |
| `guides/threejs-impl/threejs-impl-animation/SKILL.md` | Use when playing animations, crossfading between animation states, or loading skeletal animations from GLTF in Three.js. Prevents the common mistake of not calling mixer.update(delta) every frame, wrong crossfade setup, or missing |
| `guides/threejs-impl/threejs-impl-audio/SKILL.md` | Use when adding sound to a Three.js scene: background music, 3D spatial audio, or audio visualization. Prevents the common mistake of ignoring browser autoplay policy, not attaching AudioListener to camera, or wrong distance model |
| `guides/threejs-impl/threejs-impl-drei/SKILL.md` | Use when using Drei helper components with React Three Fiber: controls, environment maps, text rendering, HTML overlays, or performance helpers. Prevents the common mistake of not wrapping useGLTF in Suspense, using wrong Environm |
| `guides/threejs-impl/threejs-impl-ifc-viewer/SKILL.md` | Use when loading and viewing IFC/BIM models in a Three.js scene. Prevents the common mistake of using deprecated web-ifc-three, ignoring AGPL-3.0 license implications, or loading large IFC files without streaming. Covers web-ifc ( |
| `guides/threejs-impl/threejs-impl-lighting/SKILL.md` | Use when setting up lighting in a Three.js scene: ambient, directional, point, spot, area, or environment lighting. Prevents the common mistake of too many shadow-casting lights, wrong intensity units, or missing environment maps  |
| `guides/threejs-impl/threejs-impl-physics/SKILL.md` | Use when adding physics simulation to a Three.js scene: rigid bodies, collisions, constraints, or raycasting. Prevents the common mistake of wrong Vec3/Vector3 conversion, missing world.step(), or choosing the wrong engine. Covers |
| `guides/threejs-impl/threejs-impl-post-processing/SKILL.md` | Use when adding post-processing effects like bloom, SSAO, depth of field, or anti-aliasing to a Three.js scene. Prevents the common mistake of mixing Three.js EffectComposer with pmndrs/postprocessing, wrong pass order, or missing |
| `guides/threejs-impl/threejs-impl-react-three-fiber/SKILL.md` | Use when building 3D scenes with React using React Three Fiber (R3F). Prevents the common mistake of mixing imperative Three.js code with R3F's declarative model, creating objects inside useFrame, or forgetting Suspense for loader |
| `guides/threejs-impl/threejs-impl-shadows/SKILL.md` | Use when enabling shadows in a Three.js scene or debugging shadow artifacts like acne, peter panning, or low resolution. Prevents the common mistake of wrong shadow camera frustum, too many PointLight shadows, or missing castShado |
| `guides/threejs-impl/threejs-impl-webgpu/SKILL.md` | Use when using the Three.js WebGPU renderer, node-based materials, TSL (Three Shading Language), or compute shaders. Prevents the common mistake of not checking browser support, missing async init, or using GLSL with WebGPU. Cover |
| `guides/threejs-impl/threejs-impl-xr/SKILL.md` | Use when building VR or AR experiences with Three.js using WebXR. Prevents the common mistake of using requestAnimationFrame instead of setAnimationLoop, not handling controller events, or wrong reference space. Covers WebXRManage |
| `guides/threejs-syntax/threejs-syntax-controls/SKILL.md` | Use when adding camera controls to a Three.js scene: orbit, pan, zoom, fly, first-person, or object manipulation. Prevents the common mistake of forgetting controls.update() in the render loop, not calling dispose(), or mixing con |
| `guides/threejs-syntax/threejs-syntax-geometries/SKILL.md` | Use when creating 3D shapes, custom geometry, or instanced meshes in Three.js. Prevents the common mistake of forgetting dispose(), not setting needsUpdate on BufferAttribute, or using non-indexed geometry when indexed is better.  |
| `guides/threejs-syntax/threejs-syntax-loaders/SKILL.md` | Use when loading 3D models (GLTF, FBX, OBJ), textures, or HDR environment maps in Three.js. Prevents the common mistake of not setting up DRACOLoader, wrong WASM path, or missing error handling. Covers GLTFLoader, DRACOLoader, KTX |
| `guides/threejs-syntax/threejs-syntax-materials/SKILL.md` | Use when choosing or configuring materials, loading textures, or setting up PBR workflows in Three.js. Prevents the common mistake of wrong color space on textures, forgetting material.dispose(), or not calling material.needsUpdat |
| `guides/threejs-syntax/threejs-syntax-shaders/SKILL.md` | Use when writing custom GLSL shaders, creating ShaderMaterial or RawShaderMaterial, defining uniforms, or patching built-in materials with onBeforeCompile. Prevents the common mistake of wrong uniform format, missing needsUpdate o |

---
Source: github.com/Impertio-Studio/Three.js-Claude-Skill-Package, MIT, commit 6c190f0, copied 6 Dec 2026. The 24 guides are unchanged under guides/; this index file was written here. Tested: loaded and read, not used on a build.
