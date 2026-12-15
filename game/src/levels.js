// Level data: scene id, name, par time (seconds), and differences with centre + radius + type.
// Differences are real scene changes; renderers read these only for hit testing/UI.
export const LEVELS = [
  {
    id: 'market', name: 'Lantern Night Market', par: 125,
    diffs: [
      { x: 600, y: 198, r: 32, type: 'recoloured' },  // lantern colour
      { x: 500, y: 520, r: 24, type: 'added' },       // extra barrel
      { x: 291, y: 380, r: 24, type: 'added' },       // goods count
      { x: 285, y: 830, r: 24, type: 'added' },       // extra crate
      { x: 480, y: 161, r: 22, type: 'recoloured' },  // flag colour
      { x: 642, y: 143, r: 30, type: 'flipped' },     // arrow direction
            { x: 320, y: 155, r: 32, type: 'removed' },      // hanging sign
      { x: 910, y: 300, r: 50, type: 'moved' },       // stall crate
      { x: 1100, y: 500, r: 35, type: 'resized' },    // barrel
      { x: 350, y: 595, r: 38, type: 'added' },       // foreground lantern
      { x: 760, y: 420, r: 30, type: 'recoloured' },  // table cloth
    ],
  },
  {
    id: 'garden', name: 'Garden Cafe', par: 120,
    diffs: [
      { x: 310, y: 95, r: 20, type: 'recoloured' },  // string light bulb
      { x: 1100, y: 400, r: 130, type: 'removed' },   // missing table
      { x: 900, y: 415, r: 74, type: 'moved' },       // moved plant
      { x: 995, y: 485, r: 52, type: 'recoloured' },  // cat colour
      { x: 470, y: 100, r: 13, type: 'removed' },     // bird on roof
      { x: 250, y: 188, r: 13, type: 'recoloured' },  // price tag number
      { x: 150, y: 600, r: 18, type: 'added' },       // stone
      { x: 400, y: 495, r: 30, type: 'resized' },     // bush
      { x: 800, y: 300, r: 45, type: 'moved' },       // pot
      { x: 1000, y: 700, r: 16, type: 'flipped' },    // leaf
      { x: 1150, y: 400, r: 18, type: 'recoloured' }, // bird
    ],
  },
  {
    id: 'kitchen', name: 'Cozy Kitchen', par: 110,
    diffs: [
      { x: 143, y: 102, r: 75, type: 'recoloured' }, // jar colour
      { x: 487, y: 86, r: 28, type: 'added' },       // extra jar
      { x: 800, y: 110, r: 62, type: 'added' },      // hanging pan
      { x: 1040, y: 180, r: 190, type: 'recoloured' }, // curtain pattern
      { x: 135, y: 430, r: 36, type: 'recoloured' }, // burner lit
      { x: 495, y: 370, r: 20, type: 'recoloured' }, // fruit colour
      { x: 650, y: 220, r: 20, type: 'recoloured' }, // clock number
      { x: 490, y: 645, r: 240, type: 'recoloured' }, // rug pattern
      { x: 920, y: 583, r: 60, type: 'moved' },      // cat basket
      { x: 1090, y: 582, r: 36, type: 'resized' },   // crate
      { x: 250, y: 428, r: 40, type: 'flipped' },    // chair
    ],
  },
  {
    id: 'beach', name: 'Beach at Sunset', par: 130,
    diffs: [
      { x: 540, y: 320, r: 100, type: 'recoloured' }, // umbrella colour
      { x: 796, y: 346, r: 40, type: 'moved' },       // sail stripe
      { x: 1015, y: 215, r: 62, type: 'recoloured' }, // lighthouse light
      { x: 782, y: 518, r: 14, type: 'removed' },     // shell count
      { x: 900, y: 520, r: 26, type: 'recoloured' },  // crab colour
      { x: 302, y: 170, r: 31, type: 'added' },      // kite tail knot
      { x: 390, y: 70, r: 125, type: 'moved' },      // cloud moved
      { x: 90, y: 790, r: 70, type: 'added' },       // sand toy
      { x: 500, y: 790, r: 16, type: 'resized' },    // shell
      { x: 910, y: 800, r: 95, type: 'recoloured' }, // towel
      { x: 1080, y: 790, r: 18, type: 'flipped' },   // starfish
    ],
  },
  {
    id: 'library', name: 'Library', par: 115,
    diffs: [
      { x: 202, y: 128, r: 59, type: 'recoloured' }, // book colour
      { x: 540, y: 250, r: 170, type: 'moved' },     // ladder position
      { x: 694, y: 90, r: 52, type: 'recoloured' },  // lamp lit
      { x: 870, y: 190, r: 60, type: 'recoloured' }, // globe colour
      { x: 1090, y: 481, r: 90, type: 'recoloured' },// cushion colour
      { x: 1110, y: 110, r: 30, type: 'moved' },     // clock hands
      { x: 168, y: 290, r: 32, type: 'added' },      // book stack
      { x: 600, y: 520, r: 20, type: 'removed' },    // floor book
      { x: 930, y: 760, r: 22, type: 'resized' },    // rug
      { x: 640, y: 500, r: 42, type: 'flipped' },    // plant
      { x: 732, y: 483, r: 35, type: 'recoloured' }, // red book
    ],
  },
  {
    id: 'aquarium', name: 'Aquarium', par: 135,
    diffs: [
      { x: 240, y: 525, r: 115, type: 'resized' },   // coral shape
      { x: 300, y: 350, r: 40, type: 'recoloured' }, // stationary fish colour
      { x: 400, y: 500, r: 17, type: 'removed' },    // shell present
      { x: 320, y: 160, r: 50, type: 'recoloured' }, // light lit
      { x: 1000, y: 340, r: 66, type: 'removed' },   // diver present
      { x: 1130, y: 590, r: 39, type: 'recoloured' },// sign number
      { x: 150, y: 300, r: 18, type: 'added' },      // bubble
      { x: 500, y: 250, r: 40, type: 'moved' },      // fish
      { x: 716, y: 280, r: 30, type: 'flipped' },    // tank fish
      { x: 900, y: 600, r: 30, type: 'resized' },    // rock
      { x: 1040, y: 555, r: 22, type: 'recoloured' },// sign
    ],
  },
];

export function diffCount(level) { return level.diffs.length; }
