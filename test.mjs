// Optional simulation checks. Run "node test.mjs" with Node.js.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInThisContext } from 'node:vm';

// Load the same browser script in a local scope without changing its source.
const code = readFileSync(new URL('./src/physics.js', import.meta.url), 'utf8');
const Fluid = runInThisContext('(() => {\n' + code + '\nreturn Fluid; })()');

for (const [width, height, depth] of [[52,25,5], [24,37,4], [43,30,4]]) {
  const settings = {gravity:1, viscosity:0.04, radius:5, auto:true};
  const water = new Fluid(width, height, depth, settings);
  const count = water.n;
  const initial = water.pos.map(axis => axis.slice());
  const dt = depth === 5 ? 1/48 : 1/40;
  const dimensions = [width, height, depth];

  for (let frame = 0; frame < 300; frame++) {
    if (frame === 40) water.wave(true);
    if (frame === 82) Object.assign(settings, {gravity:0, viscosity:0.75});
    if (frame === 147) {
      Object.assign(settings, {gravity:2, viscosity:0});
      water.wave();
    }
    if (frame === 74 || frame === 172) {
      Object.assign(water.tool, {
        active:true, repel:frame > 100, x:width/2, y:height/3, vx:-50, vy:42
      });
    }
    if (frame === 95 || frame === 192) water.tool.active = false;
    if (frame === 200) settings.auto = false;
    water.step(dt);

    if (frame % 10 === 0) {
      assert.equal(water.n, count);
      for (let i = 0; i < count; i++) {
        for (let axis = 0; axis < 3; axis++) {
          const point = water.pos[axis][i];
          assert(point >= 0 && point <= dimensions[axis]);
          assert(Number.isFinite(water.vel[axis][i]));
        }
        assert(Number.isFinite(water.heat[i]));
      }
    }
  }
  assert.notDeepEqual(water.pos[0], initial[0]);
  water.reset();
  assert.deepEqual(water.pos, initial);
  console.log('Passed 300 steps and reset for ' + dimensions.join(' x ') + '.');
}
