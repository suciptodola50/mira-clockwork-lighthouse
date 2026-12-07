// Drawing only: the world state in, pixels out. Every scene is painted with
// layered gradients, soft shapes and seeded speckles, so the game looks like a
// storybook illustration rather than flat UI. The three bands (scene, dialogue,
// inventory) are always on screen: the screenshots must show a painted scene
// with a character, labelled hotspots, a dialogue line and the inventory strip.
import { DIALOGUE, FIELD, HOTSPOTS, INVENTORY, ITEMS, SCENE, SLOT } from './config.js';
import { scatter } from './random.js';

const STARS = scatter(7, 90, 0, 0, 1280, 300);
const GRASS = scatter(21, 130, 0, 470, 1280, 78);
const SPECKLES = scatter(42, 160, 60, 60, 1160, 420);

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE.bottom);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, SCENE.bottom);
}

function sea(ctx, base, foam) {
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.moveTo(0, 430);
  for (let x = 0; x <= 1280; x += 80) ctx.quadraticCurveTo(x + 40, 414 + ((x / 80) % 2) * 14, x + 80, 430);
  ctx.lineTo(1280, SCENE.bottom);
  ctx.lineTo(0, SCENE.bottom);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = foam;
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    const y = 452 + i * 20;
    for (let x = 30 + i * 37; x < 1180; x += 190) ctx.arc(x, y, 26, Math.PI * 1.08, Math.PI * 1.55);
    ctx.stroke();
  }
}

function cliff(ctx) {
  ctx.fillStyle = '#4a3b52';
  ctx.beginPath();
  ctx.moveTo(330, SCENE.bottom);
  ctx.quadraticCurveTo(430, 420, 520, 402);
  ctx.lineTo(800, 402);
  ctx.quadraticCurveTo(920, 430, 1010, SCENE.bottom);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (const p of SPECKLES) if (p.y > 400) ctx.fillRect(p.x, p.y, p.r * 2, 2);
  ctx.strokeStyle = '#6f9e57';
  ctx.lineWidth = 4;
  for (const p of GRASS) {
    ctx.beginPath();
    ctx.moveTo(p.x, 548);
    ctx.quadraticCurveTo(p.x + 3, 532, p.x + 7, 524 - p.r * 4);
    ctx.stroke();
  }
}

function lighthouse(ctx, lit) {
  // Tower with warm red bands, a gallery and the great lamp on top.
  ctx.fillStyle = '#f3ead8';
  ctx.beginPath();
  ctx.moveTo(560, 402);
  ctx.lineTo(586, 150);
  ctx.lineTo(694, 150);
  ctx.lineTo(720, 402);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c94f4f';
  for (const [y, h] of [[330, 42], [238, 38], [158, 26]]) {
    ctx.beginPath();
    ctx.moveTo(566 + (330 - y) * 0.09, y + h);
    ctx.lineTo(574 + (330 - y) * 0.07, y);
    ctx.lineTo(706 - (330 - y) * 0.07, y);
    ctx.lineTo(714 - (330 - y) * 0.09, y + h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#37414f';
  ctx.fillRect(548, 128, 184, 16);
  ctx.fillRect(566, 108, 148, 22);
  // The lamp glass: dark at dusk, blazing at dawn once lit.
  const lampGrad = ctx.createRadialGradient(640, 84, 6, 640, 84, 52);
  if (lit) {
    lampGrad.addColorStop(0, '#fff6bf');
    lampGrad.addColorStop(0.55, '#ffd94d');
    lampGrad.addColorStop(1, 'rgba(255,190,40,0.15)');
    ctx.fillStyle = 'rgba(255,214,90,0.16)';
    ctx.beginPath();
    ctx.moveTo(640, 84);
    ctx.lineTo(1280, 10);
    ctx.lineTo(1280, 210);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(640, 84);
    ctx.lineTo(0, 0);
    ctx.lineTo(0, 190);
    ctx.closePath();
    ctx.fill();
  } else {
    lampGrad.addColorStop(0, '#5d6b7a');
    lampGrad.addColorStop(1, '#2c3540');
  }
  ctx.fillStyle = lampGrad;
  ctx.fillRect(592, 44, 96, 66);
  ctx.strokeStyle = '#222a33';
  ctx.lineWidth = 5;
  ctx.strokeRect(592, 44, 96, 66);
  ctx.fillStyle = '#222a33';
  ctx.beginPath();
  ctx.moveTo(578, 44);
  ctx.lineTo(640, 8);
  ctx.lineTo(702, 44);
  ctx.closePath();
  ctx.fill();
  // The rusty door at the tower's base.
  ctx.fillStyle = '#7a4a2b';
  roundRect(ctx, 600, 376, 84, 164, 10);
  ctx.fill();
  ctx.strokeStyle = '#54301a';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(668, 462, 7, 0, Math.PI * 2);
  ctx.fill();
}

function telescope(ctx) {
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(238, 452);
  ctx.lineTo(196, 516);
  ctx.moveTo(238, 452);
  ctx.lineTo(282, 516);
  ctx.stroke();
  ctx.save();
  ctx.translate(238, 438);
  ctx.rotate(-0.5);
  const g = ctx.createLinearGradient(-70, 0, 70, 0);
  g.addColorStop(0, '#b08d4f');
  g.addColorStop(1, '#6e5326');
  ctx.fillStyle = g;
  roundRect(ctx, -78, -14, 156, 28, 13);
  ctx.fill();
  ctx.fillStyle = '#9fd8e8';
  ctx.beginPath();
  ctx.arc(-72, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function cat(ctx, x, y, awake) {
  ctx.fillStyle = '#e8873a';
  ctx.beginPath();
  ctx.ellipse(x + 52, y + 52, 54, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 102, y + 34, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 84, y + 18);
  ctx.lineTo(x + 90, y - 4);
  ctx.lineTo(x + 102, y + 12);
  ctx.closePath();
  ctx.moveTo(x + 108, y + 12);
  ctx.lineTo(x + 122, y - 4);
  ctx.lineTo(x + 124, y + 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e8873a';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 48);
  ctx.quadraticCurveTo(x - 22, y + 30, x - 6, y + 8);
  ctx.stroke();
  ctx.fillStyle = '#20303c';
  if (awake) {
    ctx.beginPath();
    ctx.arc(x + 94, y + 32, 3.4, 0, Math.PI * 2);
    ctx.arc(x + 112, y + 32, 3.4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#20303c';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x + 89, y + 32);
    ctx.lineTo(x + 99, y + 32);
    ctx.moveTo(x + 107, y + 32);
    ctx.lineTo(x + 117, y + 32);
    ctx.stroke();
  }
}

/** Mira, the young keeper: teal coat, orange scarf, hair in a bun, satchel. */
function mira(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // legs and boots
  ctx.fillStyle = '#33404f';
  ctx.fillRect(-15, 92, 12, 34);
  ctx.fillRect(4, 92, 12, 34);
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(-18, 122, 17, 9);
  ctx.fillRect(3, 122, 17, 9);
  // coat
  const coat = ctx.createLinearGradient(0, 18, 0, 100);
  coat.addColorStop(0, '#2e8f86');
  coat.addColorStop(1, '#1f6a66');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-24, 100);
  ctx.quadraticCurveTo(-28, 30, -14, 16);
  ctx.lineTo(16, 16);
  ctx.quadraticCurveTo(28, 32, 24, 100);
  ctx.closePath();
  ctx.fill();
  // satchel
  ctx.fillStyle = '#a9702f';
  roundRect(ctx, 12, 52, 26, 22, 5);
  ctx.fill();
  // arms
  ctx.strokeStyle = '#1f6a66';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(-18, 30);
  ctx.quadraticCurveTo(-34, 58, -24, 82);
  ctx.moveTo(20, 30);
  ctx.quadraticCurveTo(36, 52, 30, 76);
  ctx.stroke();
  // scarf
  ctx.fillStyle = '#f08c2e';
  roundRect(ctx, -15, 8, 32, 13, 6);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, 18);
  ctx.lineTo(24, 44);
  ctx.lineTo(12, 48);
  ctx.lineTo(2, 24);
  ctx.closePath();
  ctx.fill();
  // head and hair
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath();
  ctx.arc(0, -14, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a20';
  ctx.beginPath();
  ctx.arc(0, -22, 21, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(13, -38, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#20303c';
  ctx.beginPath();
  ctx.arc(-7, -13, 2.6, 0, Math.PI * 2);
  ctx.arc(8, -13, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b06a3b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -7, 7, Math.PI * 0.25, Math.PI * 0.75);
  ctx.stroke();
  ctx.restore();
}

function hotspotMarkers(ctx, world, pulse) {
  for (const spot of world.hotspots()) {
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    ctx.strokeStyle = 'rgba(255,214,90,0.95)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(cx, cy, 17 + pulse * 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath();
    ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    // Label chip under the marker, so each hotspot visibly names itself. A spot
    // that reaches the dialogue band puts its chip above instead, so the label
    // is never swallowed by the panel below the scene.
    ctx.font = '600 19px Georgia, serif';
    const w = ctx.measureText(spot.label).width + 22;
    const below = spot.y + spot.h + 8;
    const labelY = below + 30 <= SCENE.bottom ? below : spot.y - 38;
    ctx.fillStyle = 'rgba(24,26,40,0.82)';
    roundRect(ctx, cx - w / 2, labelY, w, 30, 15);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'center';
    ctx.fillText(spot.label, cx, labelY + 22);
  }
}

function paintExterior(ctx, world, dawn) {
  if (dawn) sky(ctx, [[0, '#7ec8e3'], [0.55, '#f7d08a'], [1, '#f9e3ae']]);
  else sky(ctx, [[0, '#1d2340'], [0.55, '#4a3566'], [0.82, '#c96f4a'], [1, '#e8975a']]);
  if (!dawn) {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (const p of STARS) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#f4ead0';
    ctx.beginPath();
    ctx.arc(1085, 84, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a3566';
    ctx.beginPath();
    ctx.arc(1070, 76, 30, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.arc(1090, 92, 40, 0, Math.PI * 2);
    ctx.fill();
  }
  sea(ctx, dawn ? '#3d7ea6' : '#2c3555', 'rgba(255,255,255,0.5)');
  cliff(ctx);
  lighthouse(ctx, dawn);
  telescope(ctx);
  cat(ctx, 880, 478, dawn);
  mira(ctx, 430, 396, 1.12);
  if (dawn) {
    // The end banner sits top-left like the other scene titles, clear of the
    // lit lamp it celebrates.
    ctx.fillStyle = 'rgba(28,32,54,0.78)';
    roundRect(ctx, 24, 20, 520, 84, 16);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '700 27px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('THE LIGHT RETURNS \u2014 THE END', 42, 56);
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Thank you for playing. Press R to play again.', 42, 86);
  } else {
    ctx.fillStyle = 'rgba(24,26,40,0.72)';
    roundRect(ctx, 24, 20, 560, 46, 14);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '700 25px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Mira & the Clockwork Lighthouse', 42, 52);
  }
}

function paintInterior(ctx, world) {
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE.bottom);
  wall.addColorStop(0, '#5a4030');
  wall.addColorStop(1, '#3a2a20');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, FIELD.width, SCENE.bottom);
  ctx.fillStyle = 'rgba(255,214,140,0.10)';
  for (const p of SPECKLES) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#6e5138';
  ctx.fillRect(0, 452, 1280, 96);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  for (let x = 80; x < 1280; x += 160) { ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(x - 30, 548); ctx.stroke(); }
  // The great clockwork lamp on its pedestal, centre stage.
  ctx.fillStyle = '#37414f';
  ctx.fillRect(596, 330, 88, 122);
  const lampOn = world.state.gearFitted;
  const g = ctx.createRadialGradient(640, 205, 12, 640, 205, 120);
  g.addColorStop(0, lampOn ? '#ffe98a' : '#8b98a5');
  g.addColorStop(1, lampOn ? 'rgba(255,180,60,0.25)' : 'rgba(70,80,95,0.35)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(640, 205, 118, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#222a33';
  ctx.lineWidth = 8;
  ctx.stroke();
  // Gear teeth around the lamp, with a crescent gap until the Moon Gear is fitted.
  ctx.fillStyle = '#c8a24a';
  for (let i = 0; i < 12; i += 1) {
    if (!world.state.gearFitted && i === 2) continue;
    const a = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(640 + Math.cos(a) * 128, 205 + Math.sin(a) * 128);
    ctx.rotate(a);
    ctx.fillRect(-10, -13, 20, 26);
    ctx.restore();
  }
  if (!world.state.gearFitted) {
    ctx.fillStyle = '#e8e2d2';
    ctx.beginPath();
    ctx.arc(640 + Math.cos(Math.PI / 3) * 128, 205 + Math.sin(Math.PI / 3) * 128, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a4030';
    ctx.beginPath();
    ctx.arc(640 + Math.cos(Math.PI / 3) * 128 + 8, 205 + Math.sin(Math.PI / 3) * 128 - 5, 14, 0, Math.PI * 2);
    ctx.fill();
  }
  // Gear shelf, left: jars, wicks and (until taken) the Moon Gear.
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(120, 356, 220, 14);
  ctx.fillRect(120, 420, 220, 14);
  ctx.fillStyle = '#d98cb3';
  roundRect(ctx, 142, 316, 34, 40, 7); ctx.fill();
  ctx.fillStyle = '#8fc7d9';
  roundRect(ctx, 192, 310, 38, 46, 7); ctx.fill();
  ctx.fillStyle = '#f2e3b6';
  roundRect(ctx, 252, 322, 52, 34, 6); ctx.fill();
  if (!world.state.hasGear) {
    ctx.fillStyle = '#cfd8de';
    ctx.beginPath();
    ctx.arc(300, 396, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a4030';
    ctx.beginPath();
    ctx.arc(308, 390, 16, 0, Math.PI * 2);
    ctx.fill();
  }
  // Logbook on its stand, right.
  ctx.fillStyle = '#6e5138';
  ctx.fillRect(968, 428, 74, 60);
  ctx.save();
  ctx.translate(1005, 412);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#7a2e2e';
  roundRect(ctx, -62, -34, 124, 66, 6); ctx.fill();
  ctx.fillStyle = '#f4ead0';
  roundRect(ctx, -54, -27, 108, 52, 4); ctx.fill();
  ctx.strokeStyle = '#9a8a6a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) { ctx.beginPath(); ctx.moveTo(-44, -12 + i * 13); ctx.lineTo(42, -12 + i * 13); ctx.stroke(); }
  ctx.restore();
  mira(ctx, 428, 330, 1.05);
  ctx.fillStyle = 'rgba(24,26,40,0.72)';
  roundRect(ctx, 24, 20, 520, 46, 14);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '700 25px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Inside the Lamp Room', 42, 52);
}

function paintDialogue(ctx, world) {
  ctx.fillStyle = '#171a28';
  ctx.fillRect(0, DIALOGUE.top, FIELD.width, DIALOGUE.bottom - DIALOGUE.top);
  ctx.fillStyle = '#ffd94d';
  ctx.fillRect(0, DIALOGUE.top, FIELD.width, 3);
  ctx.font = '700 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(world.state.speaker, 30, DIALOGUE.top + 32);
  ctx.fillStyle = '#f2ecd9';
  ctx.font = '21px Georgia, serif';
  wrapText(ctx, world.state.text, 30, DIALOGUE.top + 62, 1220, 26);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const trial = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(trial).width > maxWidth && line !== '') {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else line = trial;
  }
  if (line !== '') ctx.fillText(line, x, yy);
}

function drawItemIcon(ctx, id, cx, cy) {
  if (id === 'key') {
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(cx - 10, cy - 8, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 1, cy + 3); ctx.lineTo(cx + 24, cy + 24); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(cx + 15, cy + 17); ctx.lineTo(cx + 24, cy + 10); ctx.moveTo(cx + 20, cy + 23); ctx.lineTo(cx + 28, cy + 16); ctx.stroke();
  } else if (id === 'oil') {
    ctx.fillStyle = '#b3543f';
    roundRect(ctx, cx - 15, cy - 6, 30, 34, 6); ctx.fill();
    ctx.fillStyle = '#7c7f85';
    ctx.fillRect(cx - 5, cy - 22, 10, 16);
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath(); ctx.moveTo(cx + 5, cy - 22); ctx.lineTo(cx + 22, cy - 30); ctx.lineTo(cx + 24, cy - 22); ctx.lineTo(cx + 8, cy - 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f4ead0';
    roundRect(ctx, cx - 10, cy + 4, 20, 14, 3); ctx.fill();
  } else {
    ctx.fillStyle = '#cfd8de';
    ctx.beginPath(); ctx.arc(cx, cy, 21, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#232733';
    ctx.beginPath(); ctx.arc(cx + 7, cy - 6, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
  }
}

function paintInventory(ctx, world) {
  ctx.fillStyle = '#10121d';
  ctx.fillRect(0, INVENTORY.top, FIELD.width, INVENTORY.bottom - INVENTORY.top);
  ctx.fillStyle = '#8f96a8';
  ctx.font = '700 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 26, INVENTORY.top + 48);
  world.state.inventory.forEach((id, i) => {
    const x = SLOT.firstX + i * (SLOT.size + SLOT.gap);
    const selected = world.state.selected === id;
    ctx.fillStyle = selected ? '#3d3a1e' : '#232733';
    roundRect(ctx, x, SLOT.y, SLOT.size, SLOT.size, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd94d' : '#4a5064';
    ctx.lineWidth = selected ? 3.4 : 2;
    ctx.stroke();
    drawItemIcon(ctx, id, x + SLOT.size / 2, SLOT.y + SLOT.size / 2 - 4);
  });
  // Item names under the strip's right side, so screenshots show two objects plainly.
  ctx.fillStyle = '#d8dcea';
  ctx.font = '19px Georgia, serif';
  const names = world.state.inventory.map((id) => ITEMS[id].name).join('   \u2022   ');
  ctx.fillText(names, 560, INVENTORY.top + 48);
  if (world.state.selected) {
    ctx.fillStyle = '#ffd94d';
    ctx.fillText(`In hand: ${ITEMS[world.state.selected].name}`, 980, INVENTORY.top + 48);
  }
}

/** Paint one full frame. `pulse` is 0..1 for the hotspot marker animation. */
export function draw(ctx, world, pulse = 0.5) {
  const { scene } = world.state;
  if (scene === 2) paintInterior(ctx, world);
  else paintExterior(ctx, world, scene === 3);
  hotspotMarkers(ctx, world, pulse);
  paintDialogue(ctx, world);
  paintInventory(ctx, world);
}
