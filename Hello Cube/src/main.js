import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// creating Scene
const scene = new THREE.Scene();

// Creating Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

// creating Controls

const controls = new OrbitControls(camera, renderer.domElement);

controls.update();

// creating Light
const pointLight = new THREE.PointLight(0xffffff, 2, 300, 0.1);
pointLight.position.set(-5, 5, 5);
scene.add(pointLight);

// Creating the Cube
const Cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshPhysicalMaterial({ color: 0x00ffa2 })
);
scene.add(Cube);

// Rendering the Scene and Camera
function animate() {
  Cube.rotation.x += 0.001;
  Cube.rotation.y += 0.002;
  Cube.rotation.z += 0.003;

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);

  const randomColor = new THREE.Color(
    Math.random(),
    Math.random(),
    Math.random()
  );
  scene.background = randomColor;
});
