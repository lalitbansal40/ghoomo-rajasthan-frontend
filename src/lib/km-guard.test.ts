import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guardKm, kmShown } from './km-guard.ts';
import { KM_UNVERIFIED } from '../content/km-unverified.ts';
import { ROUTES } from '../content/routes/list.ts';

test('a checked road shows its km; an unchecked one does not, in both directions', () => {
  assert.equal(kmShown('JAIPUR', 'KHATU_SHYAM_JI'), true);
  assert.equal(kmShown('JAIPUR', 'AJMER'), false);
  assert.equal(kmShown('AJMER', 'JAIPUR'), false);
  assert.equal(kmShown('JODHPUR', 'MOUNT_ABU'), false);
  const routes = new Set(ROUTES.map((r) => `${r.pickup}>${r.drop}`));
  for (const pair of Object.keys(KM_UNVERIFIED)) {
    assert.ok(routes.has(pair), `${pair} is not a route`);
    const [p, d] = pair.split('>');
    if (routes.has(`${d}>${p}`)) assert.ok(`${d}>${p}` in KM_UNVERIFIED, `${d}>${p}: the other way of a hidden road`);
  }
});

test('a measured km always wins', () => {
  assert.equal(kmShown('JAIPUR', 'AJMER', true), true);
  assert.deepEqual(guardKm('JAIPUR', 'AJMER', { km: 131, distanceMeasured: true }), { km: 131, distanceMeasured: true });
});

test('guardKm takes out only the km', () => {
  assert.deepEqual(guardKm('JAIPUR', 'AJMER', { km: 163, distanceMeasured: false, rows: [1] }), { km: null, distanceMeasured: false, rows: [1] });
  assert.deepEqual(guardKm('JAIPUR', 'KHATU_SHYAM_JI', { km: 82 }), { km: 82 });
  assert.equal(guardKm('JAIPUR', 'AJMER', null), null);
});
