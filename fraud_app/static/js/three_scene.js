// Three.js Scene Setup
let scene, camera, renderer, cube, particles;

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // Create a financial "cube" or wireframe card
    const geometry = new THREE.BoxGeometry(2, 3, 0.1);
    const material = new THREE.MeshPhongMaterial({
        color: 0x00f2fe,
        wireframe: true,
        transparent: true,
        opacity: 0.5
    });
    cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // Add glowing edges
    const edges = new THREE.EdgesGeometry(geometry);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x4facfe }));
    cube.add(line);

    // Particles (Transaction Network)
    const partGeom = new THREE.BufferGeometry();
    const partCount = 1500;
    const posArray = new Float32Array(partCount * 3);

    for (let i = 0; i < partCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    partGeom.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const partMat = new THREE.PointsMaterial({
        size: 0.005,
        color: 0xf093fb,
        transparent: true,
        opacity: 0.8
    });

    particles = new THREE.Points(partGeom, partMat);
    scene.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0x00f2fe, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    camera.position.z = 5;

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.005;
    cube.rotation.y += 0.005;

    particles.rotation.y += 0.001;
    particles.rotation.x += 0.0005;

    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Interactive mouse movement
document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) - 0.5;
    const mouseY = (e.clientY / window.innerHeight) - 0.5;
    
    gsap_to(camera.position, {
        x: mouseX * 2,
        y: -mouseY * 2,
        duration: 2
    });
});

// Simple helper for animation if GSAP isn't loaded
function gsap_to(obj, props) {
    // Basic linear interpolation fallback
    obj.x += (props.x - obj.x) * 0.05;
    obj.y += (props.y - obj.y) * 0.05;
}

init();
