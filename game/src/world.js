// The adventure's rules and state, with no drawing and no browser in it.
// Mira arrives at the lighthouse at dusk carrying a Brass Key and an Oil Can.
// Scene 1 (the cliff): oil the rusty door's hinge, then unlock it with the key.
// Scene 2 (the lamp room): take the Moon Gear from the shelf, fit it into the
// Clockwork Lamp, then wind the lamp with the Brass Key.
// Scene 3 (dawn): the light returns. A complete, winnable little adventure.
import { HOTSPOTS, ITEMS } from './config.js';

export function createWorld() {
  const state = {
    scene: 1,
    inventory: ['key', 'oil'],
    selected: null,
    oiled: false,
    unlocked: false,
    hasGear: false,
    gearFitted: false,
    lampLit: false,
    catPetted: false,
    telescopeSeen: false,
    logRead: false,
    moves: 0,
    speaker: 'Mira',
    text: 'The lamp went dark an hour ago, and a storm is coming. I have my key and the keeper\u2019s oil \u2014 time to climb.',
  };

  function say(speaker, text) {
    state.speaker = speaker;
    state.text = text;
  }

  /** Clicking an inventory item selects it (or reads it when already selected). */
  function clickItem(id) {
    if (!state.inventory.includes(id)) return;
    state.moves += 1;
    if (state.selected === id) {
      say('Mira', ITEMS[id].hint);
      state.selected = null;
    } else {
      state.selected = id;
      say('Mira', `${ITEMS[id].name} in hand. Now \u2014 where does it belong?`);
    }
  }

  function clickDoor() {
    if (state.scene === 3) {
      say('Mira', 'Home again by sunrise. Biscuit, we actually did it.');
      return;
    }
    if (state.selected === 'oil' && !state.oiled) {
      state.oiled = true;
      state.selected = null;
      say('Mira', 'Squeak\u2026 creeeak\u2026 then silence. The hinge drinks the oil and stops screaming.');
      return;
    }
    if (state.selected === 'key') {
      if (!state.oiled) {
        say('Mira', 'The key turns half an inch and jams. That hinge needs oil before anything else.');
        return;
      }
      if (!state.unlocked) {
        state.unlocked = true;
        state.selected = null;
        state.scene = 2;
        say('Mira', 'It opens! Dust, gears and one enormous sleeping lamp. Right \u2014 what broke in here?');
        return;
      }
    }
    if (!state.oiled) say('Mira', 'The rusty door will not budge. Its hinge is orange with rust.');
    else say('Mira', 'Oiled and ready. The Brass Key should finish the job.');
  }

  function clickLamp() {
    if (state.selected === 'gear' && !state.gearFitted) {
      state.gearFitted = true;
      state.selected = null;
      state.inventory = state.inventory.filter((id) => id !== 'gear');
      say('Mira', 'The Moon Gear clicks into the lamp\u2019s heart. One tooth, two\u2026 it fits like it was born there.');
      return;
    }
    if (state.selected === 'key' && state.gearFitted && !state.lampLit) {
      state.lampLit = true;
      state.selected = null;
      state.scene = 3;
      say('Mira', 'Wind, wind\u2026 CLICK-whirr! The light is back, and the ships can see the rocks again. We did it, Biscuit!');
      return;
    }
    if (!state.gearFitted) say('The Lamp', 'Inside the great lamp, one gear is missing \u2014 a crescent-shaped gap, exactly one gear wide.');
    else say('Mira', 'The gear is in. Now the lamp needs winding \u2014 with a key, like every clockwork heart.');
  }

  /** What happens when the player clicks a hotspot id in the current scene. */
  function clickHotspot(id) {
    state.moves += 1;
    if (id === 'door') return clickDoor();
    if (id === 'lamp') return clickLamp();
    if (id === 'telescope') {
      state.telescopeSeen = true;
      say('Mira', 'Through the telescope: black clouds, white waves, and three ships steering straight for the rocks. Hurry, Mira.');
      return;
    }
    if (id === 'cat') {
      state.catPetted = true;
      say('Biscuit', state.scene === 3 ? 'Purr\u2026 (translation: heroes get the warm windowsill tonight.)' : 'Mrrp. (Biscuit is supervising. Biscuit is always supervising.)');
      return;
    }
    if (id === 'shelf') {
      if (!state.hasGear) {
        state.hasGear = true;
        state.inventory.push('gear');
        say('Mira', 'Behind the jam jars and the spare wicks \u2014 the Moon Gear! Cold, silver, and exactly crescent-shaped.');
      } else {
        say('Mira', 'Just jam jars and spare wicks left on the shelf. The gear is already in my bag.');
      }
      return;
    }
    if (id === 'logbook') {
      state.logRead = true;
      say('Logbook', '\u201cIf the lamp stops: oil the door, mind the cat, fit the Moon Gear, wind with the brass key. \u2014 Keeper Ana\u201d');
      return;
    }
    say('Mira', 'Nothing there but sea wind and good intentions.');
  }

  return {
    state,
    hotspots: () => HOTSPOTS[state.scene] || [],
    clickItem,
    clickHotspot,
    reset() {
      const fresh = createWorld();
      Object.assign(state, fresh.state);
    },
  };
}
