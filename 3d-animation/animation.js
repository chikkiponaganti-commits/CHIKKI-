// Scene, Camera, Renderer setup
const canvas = document.getElementById('canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });

renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setClearColor(0x0a0e27, 1);
renderer.shadowMap.enabled = true;
camera.position.z = 50;

// Add gradient background
const scene_bg = new THREE.Scene();
const geometry_bg = new THREE.PlaneGeometry(2, 2);
const material_bg = new THREE.ShaderMaterial({
    uniforms: {
        time: { value: 0 }
    },
    vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        varying vec2 vUv;
        uniform float time;
        void main() {
            vec3 color1 = vec3(0.1, 0.15, 0.3);
            vec3 color2 = vec3(0.2, 0.4, 0.7);
            vec3 color3 = vec3(0.5, 0.2, 0.8);
            
            vec3 color = mix(color1, color2, sin(vUv.y + time * 0.3) * 0.5 + 0.5);
            color = mix(color, color3, sin(vUv.x + time * 0.2) * 0.5 + 0.5);
            
            gl_FragColor = vec4(color, 1.0);
        }
    `
});
const mesh_bg = new THREE.Mesh(geometry_bg, material_bg);
scene_bg.add(mesh_bg);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xff00ff, 1);
pointLight.position.set(20, 20, 20);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0x00ffff, 1);
pointLight2.position.set(-20, -20, 20);
scene.add(pointLight2);

// Create rotating cube
const cubeGeometry = new THREE.BoxGeometry(15, 15, 15);
const cubeMaterial = new THREE.MeshPhongMaterial({
    color: 0xff00ff,
    shininess: 100,
    emissive: 0x330033
});
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.castShadow = true;
cube.receiveShadow = true;
scene.add(cube);

// Create rotating torus
const torusGeometry = new THREE.TorusGeometry(20, 5, 16, 100);
const torusMaterial = new THREE.MeshPhongMaterial({
    color: 0x00ffff,
    shininess: 100,
    emissive: 0x003333
});
const torus = new THREE.Mesh(torusGeometry, torusMaterial);
torus.rotation.x = 0.5;
torus.castShadow = true;
torus.receiveShadow = true;
scene.add(torus);

// Create icosahedron
const icoGeometry = new THREE.IcosahedronGeometry(10, 4);
const icoMaterial = new THREE.MeshPhongMaterial({
    color: 0xffff00,
    shininess: 100,
    emissive: 0x333300
});
const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
icosahedron.position.y = 25;
icosahedron.castShadow = true;
icosahedron.receiveShadow = true;
scene.add(icosahedron);

// Create particle system
const particlesGeometry = new THREE.BufferGeometry();
const particleCount = 500;
const positionArray = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount * 3; i++) {
    positionArray[i] = (Math.random() - 0.5) * 100;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positionArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.5,
    color: 0xffffff,
    sizeAttenuation: true
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

// Handle window resize
window.addEventListener('resize', () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    const time = Date.now() * 0.001;
    
    // Rotate shapes
    cube.rotation.x += 0.005;
    cube.rotation.y += 0.007;
    
    torus.rotation.y += 0.008;
    torus.rotation.z += 0.003;
    
    icosahedron.rotation.x += 0.003;
    icosahedron.rotation.y += 0.005;
    
    // Animate particles
    const positions = particlesGeometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
        positions[i] += Math.sin(time + i) * 0.1;
        positions[i + 1] += Math.cos(time + i) * 0.1;
        positions[i + 2] += Math.sin(time + i * 2) * 0.05;
    }
    particlesGeometry.attributes.position.needsUpdate = true;
    
    // Rotate particles
    particles.rotation.x += 0.0002;
    particles.rotation.y += 0.0003;
    
    // Update background
    material_bg.uniforms.time.value = time;
    
    // Render
    renderer.render(scene_bg, camera);
    renderer.render(scene, camera);
}

animate();