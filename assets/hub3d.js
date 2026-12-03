// MOVE main base: loads assets/hub.glb (exported from the team's Fusion model) and gives it
// materials and lighting that match the team renders: silver satin shell, blue reflective
// glass with the lit interior behind it, warm light strips, lit from the Earth side.
import * as THREE from './three.module.min.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { toCreasedNormals } from './vendor/BufferGeometryUtils.js';

// reflection environment: a soft studio box (gives the satin metal its silver look) with a
// big blue Earth glow underneath and a warm sun patch top-left
export function spaceEnvironment(renderer) {
  const s = new RoomEnvironment();
  const add = (color, k, w, h, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.copy(pos); m.lookAt(0, 0, 0); s.add(m);
  };
  add(0x3d7fe0, 2.6, 40, 40, new THREE.Vector3(0, -7, 0));     // Earth below
  add(0xffd6a8, 16, 2.4, 2.4, new THREE.Vector3(-7, 6, 4));    // sun
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(s, 0.035).texture;
  // glass reflects space, not a studio: dark sky, blue Earth below, the sun
  const sp = new THREE.Scene(); sp.background = new THREE.Color(0x03060d);
  const ball = (color, k, r, pos) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) })); m.position.copy(pos); sp.add(m); };
  ball(0x2d6fd6, .9, 12, new THREE.Vector3(0, -15, 3));
  ball(0xffd6a8, 12, .9, new THREE.Vector3(-7, 6, 4));
  const space = pm.fromScene(sp, 0.02).texture;
  pm.dispose();
  return { env, space };
}

export function makeMaterials() {
  const metal = (color, rough, k = .5) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough, envMapIntensity: k });
  // thin glass via transmission: see-through to the lit interior, reflective at grazing angles
  const glass = (color) => new THREE.MeshPhysicalMaterial({
    color, metalness: 0, roughness: .04, transmission: 1, thickness: 0, ior: 1.5,
    envMapIntensity: 1.5, specularIntensity: 1, side: THREE.DoubleSide });
  return {
    'Aluminum - Satin': metal(0xe4e8ee, 0.3),
    'Steel - Satin': metal(0xc9ced6, 0.36),
    'Titanium - Polished': metal(0xeef0f3, 0.12, .6),
    'Paint - Metallic (Dark Grey)': new THREE.MeshStandardMaterial({ color: 0x59606b, metalness: .8, roughness: .35 }),
    'Paint - Enamel Glossy (White)': new THREE.MeshStandardMaterial({ color: 0x5a3e28, emissive: 0xffa25a, emissiveIntensity: .7, roughness: .7, envMapIntensity: .12 }),
    'Paint - Enamel Glossy (Black)': new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: .6 }),
    'Glass - Light Color (Blue)': glass(0x9dbcf0),
    'Glass - Medium Color (Blue)': glass(0x8fb0e8),
    'Isik_Turuncu': new THREE.MeshStandardMaterial({ color: 0x2a1a0c, emissive: 0xff9a40, emissiveIntensity: 3, roughness: .6 }),
    'LED - SMD 5630 - 50lm (White)': new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xfff1dc, emissiveIntensity: 2.4 }),
    'Interior': new THREE.MeshStandardMaterial({ color: 0x3a2a1c, emissive: 0xffa04a, emissiveIntensity: 1.1, roughness: .8, envMapIntensity: .1 }),
    'People': new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: .9, envMapIntensity: .1 }),
  };
}

export function loadHub(renderer, url = 'assets/hub.glb') {
  const group = new THREE.Group();
  const { env, space } = spaceEnvironment(renderer);
  const mats = makeMaterials();
  for (const m of Object.values(mats)) m.envMap = m.transmission ? space : env;
  // key light from the sun side, cool light from the Earth below, warm glow inside the ring
  const sun = new THREE.DirectionalLight(0xffe2c0, 1.6); sun.position.set(-4, 3, 2.5);
  const earth = new THREE.DirectionalLight(0x6ea2ff, 1.2); earth.position.set(0.5, -3, 1.5);
  group.add(sun, earth);
  const spin = new THREE.Group(); group.add(spin);
  const ready = new GLTFLoader().loadAsync(url).then(g => {
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      const key = o.material && o.material.name;
      o.material = mats[key] || mats['Steel - Satin'];
      // the Fusion export has hard per-face normals: smooth them, keep real edges sharp
      if (key !== 'People' && key !== 'Interior') o.geometry = toCreasedNormals(o.geometry, THREE.MathUtils.degToRad(30));
      if (o.material.transparent) o.renderOrder = 2;
    });
    spin.add(g.scene);
    return group;
  });
  return { group, spin, ready, env, materials: mats };
}

// MOVE transfer shuttle: assets/shuttle.glb from the team's Fusion model. Polished dark chrome
// hull like the renders, clear dome showing the seats, warm cabin light.
export function loadShuttle(renderer, url = 'assets/shuttle.glb') {
  const group = new THREE.Group();
  const { env, space } = spaceEnvironment(renderer);
  const M = (o) => new THREE.MeshStandardMaterial(o);
  const mats = {
    'Shuttle Beyaz': M({ color: 0xb9c1cd, metalness: 1, roughness: .2, envMapIntensity: .65 }),
    'Steel - Satin': new THREE.MeshPhysicalMaterial({ color: 0x0b1424, metalness: .3, roughness: .06, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: .55 }),
    'Kabin Cam': new THREE.MeshPhysicalMaterial({ color: 0xdfe9ff, metalness: 0, roughness: .03, transmission: 1, thickness: 0, ior: 1.5, envMapIntensity: 1.5, specularIntensity: 1, side: THREE.DoubleSide }),
    'Kabin Metal': M({ color: 0x8d939c, metalness: .85, roughness: .35, envMapIntensity: .5 }),
    'Koltuk': M({ color: 0xd9cdb8, roughness: .55, envMapIntensity: .25, emissive: 0x3a2c1c, emissiveIntensity: .35 }),
    'Isik': M({ color: 0x222222, emissive: 0xfff0d8, emissiveIntensity: 2.2 }),
    'Shuttle Kanopi': M({ color: 0x0a1020, emissive: 0x3a7bd5, emissiveIntensity: 1.2 }),
  };
  mats['Shuttle Beyaz'].envMap = env; mats['Steel - Satin'].envMap = env; mats['Kabin Cam'].envMap = space;
  for (const k of ['Kabin Metal', 'Koltuk', 'Isik', 'Shuttle Kanopi']) mats[k].envMap = env;
  const sun = new THREE.DirectionalLight(0xffe2c0, 2.2); sun.position.set(-3, 4, 2);
  const earth = new THREE.DirectionalLight(0x6ea2ff, 1.1); earth.position.set(1, -3, 1);
  const cabin = new THREE.PointLight(0xffd9a8, 1.5, 1, 2);
  group.add(sun, earth);
  const spin = new THREE.Group(); group.add(spin);
  const ready = new GLTFLoader().loadAsync(url).then(g => {
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      const key = o.material && o.material.name;
      o.material = mats[key] || mats['Kabin Metal'];
      if (key !== 'Koltuk') o.geometry = toCreasedNormals(o.geometry, THREE.MathUtils.degToRad(35));
    });
    // light the cabin from inside the dome
    const box = new THREE.Box3();
    g.scene.traverse(o => { if (o.isMesh && o.material === mats['Kabin Cam']) box.expandByObject(o); });
    if (!box.isEmpty()) { box.getCenter(cabin.position); cabin.position.y -= .02; spin.add(cabin); }
    spin.add(g.scene);
    return group;
  });
  return { group, spin, ready, materials: mats };
}
