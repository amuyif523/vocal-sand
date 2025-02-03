    import * as THREE from 'three';

    // SCENE
    const scene = new THREE.Scene();

    // CAMERA
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // RENDERER
    const canvas = document.getElementById('canvas');
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // PARTICLE SYSTEM SETUP
    const particleCount = 5000;
    // This array will hold the (x, y, z) coordinates for each particle
    const positions = new Float32Array(particleCount * 3); 
    // This array will hold the (x, y, z) velocity for each particle
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Initial position (randomly placed in a box at the top)
        positions[i3] = (Math.random() - 0.5) * 10;
        positions[i3 + 1] = 5 + (Math.random() - 0.5) * 2;
        positions[i3 + 2] = (Math.random() - 0.5) * 2;

        // Initial velocity (mostly downwards, with some randomness)
        velocities[i3] = 0;
        velocities[i3 + 1] = -0.01 - Math.random() * 0.02;
        velocities[i3 + 2] = 0;
    }

    // Create the geometry and set the 'position' attribute
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Create the material for the points
    const material = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.05,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending // Makes particles glow when they overlap
    });

    // Create the Points object and add it to the scene
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // RESIZE HANDLER
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // ANIMATION LOOP
    function animate() {
        requestAnimationFrame(animate);

        // Update particle positions
        const positionsAttribute = particles.geometry.attributes.position;
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // Move the particle's y position by its velocity
            positionsAttribute.array[i3 + 1] += velocities[i3 + 1];

            // If a particle falls off the bottom of the screen, reset it to the top
            if (positionsAttribute.array[i3 + 1] < -5) {
                positionsAttribute.array[i3 + 1] = 5;
            }
        }
        // This tells Three.js that the positions have been updated and need to be redrawn
        positionsAttribute.needsUpdate = true;

        renderer.render(scene, camera);
    }

    animate();
    
