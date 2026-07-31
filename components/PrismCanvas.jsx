import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function PrismCanvas({
  dispersionIntensity = 1.35,
  rotationSpeed = 1.0,
  interactive = true,
  wireframe = false,
  cubesCount = 5
}) {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

    // Cube Group
    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);

    // Advanced Refractive Glass & RGB Chromatic Caustics Shader
    const prismVertexShader = `
      varying vec3 vNormal;
      varying vec3 vWorldPosition;
      varying vec2 vUv;
      varying vec3 vEyeVector;
      
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        vEyeVector = normalize(worldPosition.xyz - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `;

    const prismFragmentShader = `
      uniform vec3 uColorRed;
      uniform vec3 uColorCyan;
      uniform vec3 uColorLime;
      uniform vec3 uColorCore;
      uniform vec3 uColorSpecular;
      uniform float uTime;
      uniform float uDispersion;
      uniform float uWireframe;
      
      varying vec3 vNormal;
      varying vec3 vWorldPosition;
      varying vec2 vUv;
      varying vec3 vEyeVector;
      
      void main() {
        // Fresnel reflection / specular highlights along glass facets
        float fresnel = pow(1.0 - max(0.0, dot(vNormal, -vEyeVector)), 3.0);
        
        // Edge caustics threshold calculation
        float edgeX = smoothstep(0.40, 0.49, abs(vUv.x - 0.5));
        float edgeY = smoothstep(0.40, 0.49, abs(vUv.y - 0.5));
        float edgeFactor = max(edgeX, edgeY);

        // Chromatic RGB Bleed Caustics (Red/Cyan/Lime offset dispersion)
        vec3 redBleed = uColorRed * (edgeFactor * (1.3 + sin(uTime * 2.0 + vWorldPosition.x) * 0.3) * uDispersion);
        vec3 cyanBleed = uColorCyan * (edgeFactor * (1.2 + cos(uTime * 1.7 + vWorldPosition.y) * 0.3) * uDispersion);
        vec3 limeBleed = uColorLime * (edgeFactor * (1.0 + sin(uTime * 2.3 + vWorldPosition.z) * 0.3) * uDispersion);
        
        // Specular bone-white glass highlights (#fffdf9)
        float specularIntensity = pow(fresnel, 5.0) * 2.2 + edgeFactor * 0.9;
        vec3 specularColor = uColorSpecular * specularIntensity;
        
        // Obsidian inner core fill (#000000)
        vec3 coreColor = uColorCore;
        
        // Combine Base Glass + Specular Facets + RGB Dispersion
        vec3 finalColor = mix(coreColor, specularColor, fresnel * 0.7);
        finalColor += (redBleed + cyanBleed + limeBleed);

        if (uWireframe > 0.5) {
          finalColor = mix(specularColor, redBleed + cyanBleed + limeBleed, 0.85);
        }
        
        gl_FragColor = vec4(finalColor, 0.96);
      }
    `;

    const uniforms = {
      uColorRed: { value: new THREE.Color('#ff2a2a') },
      uColorCyan: { value: new THREE.Color('#2a7fff') },
      uColorLime: { value: new THREE.Color('#2aff2a') },
      uColorCore: { value: new THREE.Color('#000000') },
      uColorSpecular: { value: new THREE.Color('#fffdf9') },
      uTime: { value: 0 },
      uDispersion: { value: dispersionIntensity },
      uWireframe: { value: wireframe ? 1.0 : 0.0 }
    };

    const shaderMaterial = new THREE.ShaderMaterial({
      vertexShader: prismVertexShader,
      fragmentShader: prismFragmentShader,
      uniforms: uniforms,
      transparent: true,
      side: THREE.DoubleSide
    });

    // Staggered glass cube cluster positions
    const positions = [
      { x: -0.9, y: 0.5, z: 0.2, scale: 1.3, rotX: 0.2, rotY: 0.5 },
      { x: 0.75, y: -0.35, z: 0.6, scale: 1.05, rotX: -0.3, rotY: 0.6 },
      { x: -0.25, y: -0.85, z: -0.5, scale: 0.9, rotX: 0.6, rotY: -0.3 },
      { x: 1.1, y: 0.75, z: -0.4, scale: 0.95, rotX: -0.2, rotY: 0.85 },
      { x: 0.0, y: 0.15, z: 0.9, scale: 0.75, rotX: 0.45, rotY: 0.25 }
    ].slice(0, cubesCount);

    const cubeMeshes = positions.map((pos) => {
      const geometry = new THREE.BoxGeometry(1.25 * pos.scale, 1.25 * pos.scale, 1.25 * pos.scale);
      const mesh = new THREE.Mesh(geometry, shaderMaterial);
      mesh.position.set(pos.x, pos.y, pos.z);
      mesh.rotation.set(pos.rotX, pos.rotY, 0);

      // Edge Specular Line Geometry for crisp bone-white highlights (#fffdf9)
      const edges = new THREE.EdgesGeometry(geometry);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xfffdf9,
        linewidth: 1.5,
        transparent: true,
        opacity: 0.7
      });
      const line = new THREE.LineSegments(edges, lineMat);
      mesh.add(line);

      cubeGroup.add(mesh);
      return mesh;
    });

    // Mouse Movement Handler
    const handleMouseMove = (e) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseRef.current.targetX = x * 0.9;
      mouseRef.current.targetY = y * 0.9;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop (kVfqLU 6.65s cycle feel)
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Optical focus curve interpolation (cubic-bezier 0.52, 0.01, 0, 1 curve feel)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.045;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.045;

      uniforms.uTime.value = elapsedTime;
      uniforms.uDispersion.value = dispersionIntensity;
      uniforms.uWireframe.value = wireframe ? 1.0 : 0.0;

      // Group Rotation
      cubeGroup.rotation.y = elapsedTime * 0.14 * rotationSpeed + mouseRef.current.x * 0.6;
      cubeGroup.rotation.x = Math.sin(elapsedTime * 0.11) * 0.18 + mouseRef.current.y * 0.35;

      cubeMeshes.forEach((cube, index) => {
        cube.rotation.x += Math.sin(elapsedTime * 0.9 + index) * 0.0025 * rotationSpeed;
        cube.rotation.z += Math.cos(elapsedTime * 0.7 + index) * 0.0025 * rotationSpeed;
        cube.position.y += Math.sin(elapsedTime * 1.3 + index * 0.6) * 0.001;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [dispersionIntensity, rotationSpeed, interactive, wireframe, cubesCount]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        cursor: interactive ? 'grab' : 'default'
      }}
    />
  );
}
