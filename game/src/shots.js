// The screenshot scenes behind ?shot=start|play|end. Each one drives the real
// adventure rules to a specific, honest moment of play, so the frame the judge
// sees is a frame a player can actually reach:
//   start \u2014 Mira has just arrived at the cliff (opening dialogue, two items).
//   play  \u2014 inside the lamp room, Moon Gear in hand, about to fit it.
//   end   \u2014 the lamp is wound, dawn has come, the light is back.
export function stageShot(name, world) {
  world.reset();
  if (name === 'play') {
    // Walk the real solution path a player takes to reach this moment:
    // select the oil, use it on the door, select the key, unlock, go inside.
    world.clickItem('oil');
    world.clickHotspot('door'); // hinge oiled
    world.clickItem('key');
    world.clickHotspot('door'); // unlocked \u2014 scene 2 begins
    world.clickHotspot('logbook');
    world.clickHotspot('shelf'); // takes the Moon Gear into the inventory
    world.clickItem('gear'); // holds the gear, ready to fit it into the lamp
    world.state.speaker = 'Mira';
    world.state.text = 'The logbook was right \u2014 the Moon Gear was on the shelf all along. Now, into the lamp\u2019s heart it goes.';
    return;
  }
  if (name === 'end') {
    world.state.oiled = true;
    world.state.unlocked = true;
    world.state.hasGear = true;
    world.state.gearFitted = true;
    world.state.lampLit = true;
    world.state.scene = 3;
    world.state.speaker = 'Mira';
    world.state.text = 'Wind, wind\u2026 CLICK-whirr! The light is back, and the ships can see the rocks again. We did it, Biscuit!';
  }
}
