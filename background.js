// Three.js Scene Setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
    alpha: true // Important for background transparency if needed in future
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Create Particles (Stars)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000; // Number of stars

const posArray = new Float32Array(particlesCount * 3); // x, y, z for each particle

for (let i = 0; i < particlesCount * 3; i++) {
    // Random position between -500 and 500
    posArray[i] = (Math.random() - 0.5) * 1000;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Create Material for Stars
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,        // Small and sharp
    color: 0xC1BF35,   // Use the primary color from CSS
    transparent: true,
    opacity: 0.8,
});

// Create Mesh
const starField = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(starField);

// Interactive Mouse Movement
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

const clock = new THREE.Clock();

function animate() {
    const elapsedTime = clock.getElapsedTime();

    // Constant rotation
    starField.rotation.y = elapsedTime * 0.05;
    starField.rotation.x = elapsedTime * 0.02;

    // Mouse interaction (gentle parallax)
    // We target rotation based on mouse position
    // starField.rotation.y += 0.0005 * (mouseX - window.innerWidth / 2);
    // starField.rotation.x += 0.0005 * (mouseY - window.innerHeight / 2);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

animate();

// Handle Resize
window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});
