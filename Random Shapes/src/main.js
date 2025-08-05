import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(10, 15, 15);

const controls = new OrbitControls(camera, renderer.domElement);
controls.update();

const group = new THREE.Group();
scene.add(group);

const shapes = ["box", "sphere", "cone", "cylinder"];

const cols = 10;
const spacing = 2;
const totalShapes = 50;

for (let i = 0; i < totalShapes; i++) {
  let mesh;
  const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color(Math.random(), Math.random(), Math.random()),
    roughness: 0.5,
    metalness: 0.3,
  });

  switch (shapeType) {
    case "box":
      mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material);
      break;
    case "sphere":
      mesh = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), material);
      break;
    case "cone":
      mesh = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1, 16), material);
      break;
    case "cylinder":
      mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 1, 16),
        material
      );
      break;
  }

  const x = (i % cols) * spacing - (cols * spacing) / 2 + spacing / 2;
  const z =
    Math.floor(i / cols) * spacing -
    (Math.ceil(totalShapes / cols) * spacing) / 2 +
    spacing / 2;

  mesh.position.set(x, 0.5, z);
  group.add(mesh);
}

const dirLight = new THREE.DirectionalLight(0xffffff, 5);
dirLight.position.set(10, 10, 5);
scene.add(dirLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

function animate() {
  requestAnimationFrame(animate);

  group.rotation.y += 0.005;

  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
