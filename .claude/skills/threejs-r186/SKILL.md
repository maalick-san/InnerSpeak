---
name: threejs-r186
description: "three.js reference guides for release r186 (three@0.186), React Three Fiber 9.8 and drei 10.7. Use when writing or fixing three.js code on a current release: scene setup, geometry, materials, lighting, textures, loaders, animation, interaction, shaders, post-processing, performance. Not for projects pinned to an old release such as r128 without checking the API first."
license: See the LICENSE file in this folder
---

# three.js guides for release r186

Use these when writing three.js code. They target release r186. The AL Marketing Agency site loads r128 from a CDN, so check any API against r128 before using it there, or upgrade the site first.

This is one skill holding 13 guides. Do not load them all. Pick the guide that matches the task from the table, read that file, and follow it. Paths are relative to this skill folder.

| Guide | Use it for |
|---|---|
| `guides/threejs-animation/SKILL.md` | Keyframe, skeletal and morph-target animation, procedural motion and clip blending, on WebGL or with WebGPU and TSL. Use when animating objects, playing glTF animations, posing bones, driving morph targets, or mixing and crossfadi |
| `guides/threejs-asset-pipeline/SKILL.md` | Shrinking glTF assets for three.js with gltf-transform: inspect, validate and optimize commands, Draco, meshopt and quantization, KTX2, WebP and AVIF textures, the loader setup each output needs, and gltfjsx for React. Use when co |
| `guides/threejs-fundamentals/SKILL.md` | Three.js scene setup: scenes and fog, cameras, the renderer and tone mapping, the animation loop, object hierarchies, transforms, core math and cleanup, on WebGL or with WebGPU and TSL. Use when creating a scene from scratch, conf |
| `guides/threejs-geometry/SKILL.md` | Creating and shaping three.js geometry: built-in shapes, 3D text, vertex buffers and attributes, merging, instancing, batching, point clouds and lines, on WebGL or with WebGPU and TSL. Use when building 3D shapes or text, custom v |
| `guides/threejs-interaction/SKILL.md` | Picking with raycasting, camera controls, transform gizmos, drag, hover and box selection for three.js, identical under WebGL and WebGPU. Use when handling mouse, touch or keyboard input, detecting clicks on 3D objects, adding cam |
| `guides/threejs-lighting/SKILL.md` | Light types and physical units, shadow maps, HDR environment lighting, light probes, and lighting performance, on WebGL or with WebGPU and TSL. Use when adding or tuning lights, fixing shadow acne, setting up image-based lighting, |
| `guides/threejs-loaders/SKILL.md` | Loading three.js assets: glTF with Draco, meshopt and KTX2 compression, other model formats, textures, HDR and EXR environments, progress, caching, cloning and disposal. Use when loading 3D models, textures or environment maps, or |
| `guides/threejs-materials/SKILL.md` | Choosing and configuring three.js materials - unlit, diffuse, specular, PBR, toon, point and line materials - shared properties like blending and stencil, environment response, and the WebGPU node-material and TSL equivalents. Use |
| `guides/threejs-performance/SKILL.md` | Measuring and optimizing three.js speed: render statistics, memory counters, fewer draw calls via merging, instancing, batching and LOD, fill rate, shadows, CPU work per frame, shader stalls and GPU compute for particles, WebGL or |
| `guides/threejs-postprocessing/SKILL.md` | Three.js post-processing: composer pass chains, built-in renderer effects, and the WebGPU/TSL node pipeline — bloom, depth of field, ambient occlusion, custom screen effects. Use when adding visual effects, color grading, blur, gl |
| `guides/threejs-react-three-fiber/SKILL.md` | Building three.js scenes from React with React Three Fiber and drei: renderer setup, the scene graph as JSX, frame-loop, state and loading hooks, pointer events, and adaptive performance, on WebGL or with WebGPU and TSL. Use when  |
| `guides/threejs-shaders/SKILL.md` | Custom GLSL vertex and fragment shaders: uniforms, varyings, shader chunks, extending built-in materials, instanced attributes, plus the same effects as node materials with TSL on WebGPU. Use when writing a shader, a custom materi |
| `guides/threejs-textures/SKILL.md` | Three.js textures: image loading, color spaces, UV channels and transforms, texture types from canvas to HDR and KTX2, render targets, texture memory. Use when working with images on materials, UV coordinates, cubemaps, render tar |

---
Source: github.com/cloudai-x/threejs-skills, MIT, commit 0e18186, copied 6 Dec 2026. The 13 guides are unchanged under guides/; this index file was written here. Tested: loaded and read, not used on a build.
