// Turning part of a room into something you can pick up (things.js does the rest). On its own so that the rooms can use it
// without things.js, which needs the rooms.
import * as THREE from 'three';
import { REAL_H } from './bookmodel.js';

const K = 1 / REAL_H, V = (x, y, z) => new THREE.Vector3(x, y, z);
// `objs` stay exactly where they are, inside a new group whose origin
// is their middle. o: {kind, area, mass, snd, half (metres, if the box round it isn't right), like (an object to share the angle of)}
export function make(R, parent, objs, o) {
  const grp = new THREE.Group(); parent.updateWorldMatrix(true, true); const inv = parent.matrixWorld.clone().invert(), box = new THREE.Box3();
  for (const q of objs) q.traverse(m => { if (!m.isMesh) return; m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld.clone().premultiply(inv))); });
  if (o.like) grp.quaternion.copy(o.like.quaternion); box.getCenter(grp.position); if (o.like) grp.position.copy(o.like.position);
  parent.add(grp); grp.updateWorldMatrix(true, false); for (const q of objs) grp.attach(q);
  const half = o.half ? V(...o.half) : box.getSize(V(0, 0, 0)).multiplyScalar(.5);
  const t = { snd: 'thump', mass: .6, ...o, grp, parent, half: half.multiplyScalar(K), at: grp.position.clone(), turn: grp.quaternion.clone(), state: 'home', body: null };
  R.things = R.things || []; t.key = o.area + '/' + R.things.filter(q => q.area === o.area).length; R.things.push(t); return t;
}
