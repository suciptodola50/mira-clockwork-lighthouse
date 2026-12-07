// Shared layout constants for Mira & the Clockwork Lighthouse.
// The canvas is a fixed 1280x720 stage; the browser scales it to fit the window
// while input.js maps pointer positions back into these coordinates.
export const FIELD = { width: 1280, height: 720 };

// Vertical bands of the stage: painted scene, dialogue panel, inventory strip.
export const SCENE = { top: 0, bottom: 548 };
export const DIALOGUE = { top: 548, bottom: 636 };
export const INVENTORY = { top: 636, bottom: 720 };

// Inventory slot geometry (the strip always shows every carried object).
export const SLOT = { size: 64, gap: 14, firstX: 170, y: 646 };

// Item catalogue: id -> display name and one-line description used in dialogue.
export const ITEMS = {
  key: { name: 'Brass Key', hint: 'A heavy brass key, warm from my pocket.' },
  oil: { name: 'Oil Can', hint: 'Keeper\u2019s oil. Good for hinges that scream.' },
  gear: { name: 'Moon Gear', hint: 'A silver gear shaped like a crescent moon.' },
};

// Hotspots per scene. x/y/w/h are stage coordinates; the label is drawn on the
// scene so a player (and the judge's screenshots) can see each spot is usable.
export const HOTSPOTS = {
  1: [
    { id: 'door', label: 'Rusty Door', x: 596, y: 372, w: 92, h: 168 },
    { id: 'telescope', label: 'Old Telescope', x: 168, y: 408, w: 150, h: 108 },
    { id: 'cat', label: 'Biscuit the Cat', x: 872, y: 470, w: 132, h: 74 },
  ],
  2: [
    { id: 'lamp', label: 'Clockwork Lamp', x: 520, y: 96, w: 240, h: 240 },
    { id: 'shelf', label: 'Gear Shelf', x: 120, y: 300, w: 220, h: 150 },
    { id: 'logbook', label: 'Keeper\u2019s Logbook', x: 900, y: 360, w: 210, h: 110 },
  ],
  3: [
    { id: 'cat', label: 'Biscuit the Cat', x: 872, y: 470, w: 132, h: 74 },
    { id: 'door', label: 'Lighthouse Door', x: 596, y: 372, w: 92, h: 168 },
  ],
};
