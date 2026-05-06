import * as THREE from './vendor/three/three.module.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0.4, 9);
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#bg'), antialias: true, alpha: true });
renderer.setSize(innerWidth, innerHeight);
scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const light = new THREE.DirectionalLight(0xffe8ba, 1.6); light.position.set(4, 8, 7); scene.add(light);

const meshes = [];
for (let i = 0; i < 22; i++) {
  const m = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.65 + Math.random() * 0.35, 0.16, 120, 20, 2, 3),
    new THREE.MeshStandardMaterial({ color: 0xc69a60, roughness: 0.9, metalness: 0.05 })
  );
  m.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 12, -Math.random() * 8 - 1);
  m.scale.setScalar(0.35 + Math.random() * 0.7);
  scene.add(m);
  meshes.push(m);
}

function mountCardModel(el, seed = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(220, el.clientWidth || 220);
  canvas.height = Math.max(160, el.clientHeight || 160);
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  el.appendChild(canvas);

  const s = new THREE.Scene();
  const c = new THREE.PerspectiveCamera(42, canvas.width / canvas.height, 0.1, 100);
  c.position.set(0, 0.2, 6);
  const r = new THREE.WebGLRenderer({ canvas, alpha: true });
  r.setSize(canvas.width, canvas.height);

  s.add(new THREE.AmbientLight(0xffffff, 0.9));
  const d = new THREE.DirectionalLight(0xffd8a0, 1.3); d.position.set(2, 3, 2); s.add(d);

  const bread = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.95, 0.3, 150, 24, 2 + (seed % 2), 3),
    new THREE.MeshStandardMaterial({ color: 0xd3ab74, roughness: 0.88, metalness: 0.02 })
  );
  bread.scale.setScalar(1 + seed * 0.06);
  s.add(bread);

  const loop = () => {
    bread.rotation.y += 0.02;
    bread.rotation.x += 0.012;
    r.render(s, c);
    requestAnimationFrame(loop);
  };
  loop();
}

document.querySelectorAll('.model').forEach((el, i) => mountCardModel(el, i));

function loop() {
  requestAnimationFrame(loop);
  meshes.forEach((m, i) => {
    m.rotation.y += 0.01 + i * 0.00035;
    m.rotation.x += 0.005;
    m.position.y += Math.sin(performance.now() * 0.0006 + i) * 0.0012;
  });
  renderer.render(scene, camera);
}
loop();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
