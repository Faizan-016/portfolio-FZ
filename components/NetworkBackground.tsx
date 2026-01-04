// Import React and required hooks from React
import React, { useEffect, useRef } from 'react';

// Import everything from Three.js library
import * as THREE from 'three';

// Define a React Functional Component
const EarthBackground: React.FC = () => {

  // Create a reference for the container div
  const containerRef = useRef<HTMLDivElement>(null);

  // Create a reference to store mouse X and Y positions
  const mouse = useRef({ x: 0, y: 0 });

  // useEffect runs when the component is mounted
  useEffect(() => {

    // If the container div does not exist, stop execution
    if (!containerRef.current) return;

    // =========================
    // SCENE CREATION
    // =========================

    // Create a new Three.js scene
    const scene = new THREE.Scene();

    // Create a perspective camera
    const camera = new THREE.PerspectiveCamera(
      60, // Field of view
      window.innerWidth / window.innerHeight, // Aspect ratio
      0.1, // Near clipping plane
      1000 // Far clipping plane
    );

    // Move the camera backward so objects are visible
    camera.position.z = 120;

    // Create WebGL renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true, // Smooth edges
      alpha: true, // Transparent background
    });

    // Set renderer width and height
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Limit pixel ratio for performance
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Attach the renderer canvas to the container div
    containerRef.current.appendChild(renderer.domElement);

    // Create a group to hold the entire globe
    const globeGroup = new THREE.Group();

    // Add globe group to the scene
    scene.add(globeGroup);

    // =========================
    // WIREFRAME GLOBE
    // =========================

    // Define globe radius
    const globeRadius = 45;

    // Create a sphere-like geometry
    const geometry = new THREE.IcosahedronGeometry(
      globeRadius, // Radius
      15 // Detail level
    );

    // Create material for wireframe
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0xd97706, // Amber color
      wireframe: true, // Show only lines
      transparent: true, // Enable transparency
      opacity: 0.05, // Very light visibility
    });

    // Create mesh using geometry and material
    const globeWireframe = new THREE.Mesh(
      geometry,
      wireframeMaterial
    );

    // Add wireframe globe to group
    globeGroup.add(globeWireframe);

    // =========================
    // POINT CLOUD (EARTH DOTS)
    // =========================

    // Total number of surface points
    const pointCount = 3500;

    // Create buffer geometry for points
    const pointsGeometry = new THREE.BufferGeometry();

    // Create array for point positions
    const positions = new Float32Array(pointCount * 3);

    // Create array for point sizes
    const sizes = new Float32Array(pointCount);

    // Loop to generate all points
    for (let i = 0; i < pointCount; i++) {

      // Calculate vertical angle
      const phi = Math.acos(-1 + (2 * i) / pointCount);

      // Calculate horizontal angle
      const theta = Math.sqrt(pointCount * Math.PI) * phi;

      // X position of point
      positions[i * 3] =
        globeRadius * Math.cos(theta) * Math.sin(phi);

      // Y position of point
      positions[i * 3 + 1] =
        globeRadius * Math.sin(theta) * Math.sin(phi);

      // Z position of point
      positions[i * 3 + 2] =
        globeRadius * Math.cos(phi);

      // Random size for natural look
      sizes[i] = Math.random() * 0.5 + 0.1;
    }

    // Attach position attribute to geometry
    pointsGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );

    // Attach size attribute to geometry
    pointsGeometry.setAttribute(
      'size',
      new THREE.BufferAttribute(sizes, 1)
    );

    // Create material for points
    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.5, // Size of each point
      color: 0xf59e0b, // Amber color
      transparent: true, // Enable transparency
      opacity: 0.4, // Point opacity
      blending: THREE.AdditiveBlending, // Glow effect
    });

    // Create points mesh
    const earthPoints = new THREE.Points(
      pointsGeometry,
      pointsMaterial
    );

    // Add points to globe group
    globeGroup.add(earthPoints);

    // =========================
    // SATELLITES
    // =========================

    // Number of satellites
    const orbitCount = 40;

    // Group to hold satellites
    const orbitGroup = new THREE.Group();

    // Add satellite group to globe
    globeGroup.add(orbitGroup);

    // Array to store satellite data
    const satellites: {
      mesh: THREE.Mesh;
      speed: number;
      orbitRadius: number;
      angle: number;
      axis: THREE.Vector3;
    }[] = [];

    // Loop to create satellites
    for (let i = 0; i < orbitCount; i++) {

      // Geometry for satellite
      const satGeo = new THREE.SphereGeometry(
        0.2, // Radius
        8, // Width segments
        8 // Height segments
      );

      // Material for satellite
      const satMat = new THREE.MeshBasicMaterial({
        color: 0xffd33d, // Yellow color
        transparent: true,
        opacity: 0.8,
      });

      // Create satellite mesh
      const satMesh = new THREE.Mesh(satGeo, satMat);

      // Define orbit radius
      const orbitRadius =
        globeRadius + (Math.random() * 15 + 5);

      // Starting angle
      const angle = Math.random() * Math.PI * 2;

      // Rotation speed
      const speed =
        (Math.random() * 0.01 + 0.005) *
        (Math.random() < 0.5 ? 1 : -1);

      // Random orbit axis
      const axis = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();

      // Store satellite data
      satellites.push({
        mesh: satMesh,
        speed,
        orbitRadius,
        angle,
        axis,
      });

      // Add satellite mesh to orbit group
      orbitGroup.add(satMesh);
    }

    // =========================
    // STARS BACKGROUND
    // =========================

    // Number of stars
    const starCount = 1000;

    // Geometry for stars
    const starGeometry = new THREE.BufferGeometry();

    // Array for star positions
    const starPositions = new Float32Array(starCount * 3);

    // Generate random star positions
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 1000;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 1000;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 1000;
    }

    // Attach positions to star geometry
    starGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(starPositions, 3)
    );

    // Material for stars
    const starMaterial = new THREE.PointsMaterial({
      size: 0.5,
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
    });

    // Create stars mesh
    const stars = new THREE.Points(
      starGeometry,
      starMaterial
    );

    // Add stars to the scene
    scene.add(stars);

    // =========================
    // EVENT HANDLERS
    // =========================

    // Resize handler
    const handleResize = () => {
      camera.aspect =
        window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        window.innerWidth,
        window.innerHeight
      );
    };

    // Mouse move handler
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;
    };

    // Add resize event listener
    window.addEventListener('resize', handleResize);

    // Add mouse move listener
    window.addEventListener('mousemove', handleMouseMove);

    // =========================
    // ANIMATION LOOP
    // =========================

    // Animation function
    const animate = () => {

      // Request next frame
      requestAnimationFrame(animate);

      // Rotate globe continuously
      globeGroup.rotation.y += 0.0015;

      // Animate satellites
      satellites.forEach((sat) => {
        sat.angle += sat.speed;

        const x =
          Math.cos(sat.angle) * sat.orbitRadius;
        const z =
          Math.sin(sat.angle) * sat.orbitRadius;

        sat.mesh.position.set(x, 0, z);
        sat.mesh.position.applyAxisAngle(
          sat.axis,
          sat.angle
        );
      });

      // Mouse-based rotation
      const targetRotationX =
        mouse.current.y * 0.15;

      globeGroup.rotation.x +=
        (targetRotationX -
          globeGroup.rotation.x) * 0.05;

      // Smooth movement based on mouse
      globeGroup.position.x +=
        (mouse.current.x * 5 -
          globeGroup.position.x) * 0.02;

      globeGroup.position.y +=
        (mouse.current.y * 5 -
          globeGroup.position.y) * 0.02;

      // Pulsing glow effect
      earthPoints.material.opacity =
        0.3 + Math.sin(Date.now() * 0.001) * 0.1;

      // Render scene
      renderer.render(scene, camera);
    };

    // Start animation loop
    animate();

    // =========================
    // CLEANUP FUNCTION
    // =========================

    return () => {

      // Remove resize listener
      window.removeEventListener(
        'resize',
        handleResize
      );

      // Remove mouse listener
      window.removeEventListener(
        'mousemove',
        handleMouseMove
      );

      // Remove canvas from DOM
      containerRef.current?.removeChild(
        renderer.domElement
      );

      // Dispose renderer
      renderer.dispose();

      // Dispose geometries
      geometry.dispose();
      pointsGeometry.dispose();
      starGeometry.dispose();
    };
  }, []); // Empty dependency array (runs once)

  // Render container div
  return (
    <div
      ref={containerRef}
      className="w-full h-full opacity-60"
    />
  );
};

// Export component
export default EarthBackground;
