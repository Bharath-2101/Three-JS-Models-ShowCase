import starsTexture from "/images/stars.jpg";
import sunTexture from "/images/sun.jpg";
import mercuryTexture from "/images/mercury.jpg";
import venusTexture from "/images/venus.jpg";
import earthTexture from "/images/earth.jpg";
import marsTexture from "/images/mars.jpg";
import jupiterTexture from "/images/jupiter.jpg";
import saturnTexture from "/images/saturn.jpg";
import saturnRingTexture from "/images/saturn ring.png";
import uranusTexture from "/images/uranus.jpg";
import uranusRingTexture from "/images/uranus ring.png";
import neptuneTexture from "/images/neptune.jpg";
import plutoTexture from "/images/pluto.jpg";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const textureLoader = new THREE.TextureLoader();

scene.background = new THREE.CubeTextureLoader().load([
  starsTexture,
  starsTexture,
  starsTexture,
  starsTexture,
  starsTexture,
  starsTexture,
]);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  2000
);

const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.dampingFactor = 0.05;
orbit.minDistance = 20;
orbit.maxDistance = 500;
camera.position.set(-90, 140, 140);
orbit.update();

const ambientLight = new THREE.AmbientLight(0x333333);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 20000, 1000);
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

const sunGeo = new THREE.SphereGeometry(16, 64, 64);
const sunMat = new THREE.MeshBasicMaterial({
  map: textureLoader.load(sunTexture),
});
const sun = new THREE.Mesh(sunGeo, sunMat);
scene.add(sun);

const createPlanet = (radius, texture, position, ring) => {
  const geometry = new THREE.SphereGeometry(radius, 64, 64);
  const material = new THREE.MeshStandardMaterial({
    map: textureLoader.load(texture),
    roughness: 0.8,
    metalness: 0.2,
  });
  const shape = new THREE.Mesh(geometry, material);
  shape.position.set(position, 0, 0);

  const shapeObj = new THREE.Object3D();
  shapeObj.add(shape);

  if (ring) {
    const ringGeo = new THREE.RingGeometry(
      ring.innerRadius,
      ring.outerRadius,
      64
    );
    const ringMat = new THREE.MeshStandardMaterial({
      map: textureLoader.load(ring.texture),
      side: THREE.DoubleSide,
      transparent: true,
    });
    const ringShape = new THREE.Mesh(ringGeo, ringMat);
    shapeObj.add(ringShape);
    ringShape.position.x = position;
    ringShape.rotation.x = -0.5 * Math.PI;
  }

  scene.add(shapeObj);
  return { shape, shapeObj };
};

const mercury = createPlanet(3.2, mercuryTexture, 28);
const venus = createPlanet(5.8, venusTexture, 44);
const earth = createPlanet(6, earthTexture, 62);
const mars = createPlanet(4, marsTexture, 78);
const jupiter = createPlanet(12, jupiterTexture, 105);
const saturn = createPlanet(10, saturnTexture, 138, {
  innerRadius: 10,
  outerRadius: 20,
  texture: saturnRingTexture,
});
const uranus = createPlanet(7, uranusTexture, 176, {
  innerRadius: 7,
  outerRadius: 12,
  texture: uranusRingTexture,
});
const neptune = createPlanet(7, neptuneTexture, 200);
const pluto = createPlanet(2.8, plutoTexture, 216);

function animate() {
  requestAnimationFrame(animate);

  sun.rotation.y += 0.004;
  mercury.shape.rotation.y += 0.004;
  venus.shape.rotation.y += 0.002;
  earth.shape.rotation.y += 0.02;
  mars.shape.rotation.y += 0.018;
  jupiter.shape.rotation.y += 0.04;
  saturn.shape.rotation.y += 0.038;
  uranus.shape.rotation.y += 0.03;
  neptune.shape.rotation.y += 0.032;
  pluto.shape.rotation.y += 0.008;

  mercury.shapeObj.rotation.y += 0.04;
  venus.shapeObj.rotation.y += 0.015;
  earth.shapeObj.rotation.y += 0.01;
  mars.shapeObj.rotation.y += 0.008;
  jupiter.shapeObj.rotation.y += 0.002;
  saturn.shapeObj.rotation.y += 0.0009;
  uranus.shapeObj.rotation.y += 0.0004;
  neptune.shapeObj.rotation.y += 0.0002;
  pluto.shapeObj.rotation.y += 0.00009;

  orbit.update();
  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
