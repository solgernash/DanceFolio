import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';


const scene: THREE.Scene = new THREE.Scene();

const camera: THREE.PerspectiveCamera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const canvas = document.querySelector<HTMLCanvasElement>('#bg');
if (!canvas) throw new Error("Canvas element with id 'bg' not found");

const renderer: THREE.WebGLRenderer = new THREE.WebGLRenderer({ canvas });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // avoid ultra-high DPR blankness on some GPUs
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000); // ensure we see a background
camera.position.setZ(30);

// Geometry
const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });
const torus = new THREE.Mesh(geometry, material);
scene.add(torus);

//Orbit Controlling
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;   // smooth motion
controls.enablePan = true;       // allow panning
controls.enableZoom = true;      // allow zooming

// Animation
function animate(): void {
    requestAnimationFrame(animate);
    torus.rotation.x += 0.01;
    torus.rotation.y += 0.005;
    torus.rotation.z += 0.01;
    renderer.render(scene, camera);
}
animate();

// Resize handling
window.addEventListener('resize', (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
});
