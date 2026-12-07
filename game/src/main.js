// Boot and the one loop: clicks land on inventory slots or scene hotspots, the
// world answers with new dialogue, and the renderer paints the result. There is
// no timer pressure and no fail state \u2014 the puzzle is the story.
//
// ?shot=start|play|end stages one screenshot scene and holds it still;
// ?seed=N is accepted for repeatability (the scenery scatter is seeded in code).
import { FIELD, INVENTORY, SLOT } from './config.js';
import { attachInput } from './input.js';
import { draw } from './render.js';
import { stageShot } from './shots.js';
import { createWorld } from './world.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = FIELD.width;
canvas.height = FIELD.height;

const world = createWorld();
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) stageShot(shot, world);

const status = document.getElementById('status');
function announce() {
  if (status) status.textContent = `${world.state.speaker}: ${world.state.text}`;
}
announce();

function slotAt(point) {
  if (point.y < INVENTORY.top) return null;
  for (let i = 0; i < world.state.inventory.length; i += 1) {
    const x = SLOT.firstX + i * (SLOT.size + SLOT.gap);
    if (point.x >= x && point.x <= x + SLOT.size && point.y >= SLOT.y && point.y <= SLOT.y + SLOT.size) {
      return world.state.inventory[i];
    }
  }
  return null;
}

function hotspotAt(point) {
  for (const spot of world.hotspots()) {
    if (point.x >= spot.x && point.x <= spot.x + spot.w && point.y >= spot.y && point.y <= spot.y + spot.h) return spot;
  }
  return null;
}

attachInput(canvas, {
  onClick(point) {
    if (world.state.scene === 3 && world.state.lampLit && point.y < 548 && point.x > 560 && point.x < 730) {
      world.reset();
      announce();
      return;
    }
    const item = slotAt(point);
    if (item) {
      world.clickItem(item);
      announce();
      return;
    }
    const spot = hotspotAt(point);
    if (spot) {
      world.clickHotspot(spot.id);
      announce();
    }
  },
  onMove(point) {
    canvas.style.cursor = slotAt(point) || hotspotAt(point) ? 'pointer' : 'default';
  },
  onRestart() {
    world.reset();
    announce();
  },
});

let started = performance.now();
function frame(now) {
  const pulse = shot ? 0.5 : (Math.sin((now - started) / 420) + 1) / 2;
  draw(ctx, world, pulse);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
