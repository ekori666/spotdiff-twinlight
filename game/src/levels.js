// Level data: scene id, name, par time (seconds), and differences with centre + radius.
// Differences are real scene changes; renderers read these only for hit testing/UI.
export const LEVELS = [
  {
    id: 'garden', name: 'Garden Cafe', par: 120,
    diffs: [
      { x: 320, y: 95, r: 16 },  // string light bulb
      { x: 1115, y: 435, r: 69 }, // missing table
      { x: 900, y: 395, r: 62 },  // moved plant
      { x: 995, y: 470, r: 49 },  // cat colour
      { x: 470, y: 100, r: 13 },  // bird on roof
      { x: 250, y: 188, r: 13 },  // price tag number
    ],
  },
  {
    id: 'kitchen', name: 'Cozy Kitchen', par: 110,
    diffs: [
      { x: 175, y: 106, r: 38 }, // jar colour
      { x: 487, y: 106, r: 24 }, // extra jar
      { x: 780, y: 100, r: 44 }, // hanging pan
      { x: 1030, y: 180, r: 155 }, // curtain pattern
      { x: 150, y: 420, r: 35 }, // burner lit
      { x: 490, y: 370, r: 19 }, // fruit colour
      { x: 640, y: 230, r: 18 }, // clock number
      { x: 500, y: 610, r: 208 }, // rug pattern
    ],
  },
  {
    id: 'beach', name: 'Sunny Beach', par: 130,
    diffs: [
      { x: 500, y: 330, r: 98 }, // umbrella colour
      { x: 783, y: 350, r: 23 }, // sail stripe
      { x: 1010, y: 238, r: 55 }, // lighthouse light
      { x: 782, y: 518, r: 13 }, // shell count
      { x: 900, y: 520, r: 26 }, // crab colour
      { x: 302, y: 170, r: 31 }, // kite tail knot
      { x: 390, y: 70, r: 113 },  // cloud moved
    ],
  },
  {
    id: 'market', name: 'Night Market', par: 125,
    diffs: [
      { x: 540, y: 198, r: 32 },  // lantern colour
      { x: 450, y: 292, r: 37 },  // sign letter
      { x: 276, y: 375, r: 31 },  // goods count
      { x: 1140, y: 530, r: 37 },  // crowd count
      { x: 540, y: 160, r: 21 },  // flag colour
      { x: 640, y: 140, r: 28 },  // arrow direction
    ],
  },
  {
    id: 'library', name: 'Library Nook', par: 115,
    diffs: [
      { x: 202, y: 128, r: 59 }, // book colour
      { x: 540, y: 250, r: 150 }, // ladder position
      { x: 703, y: 110, r: 49 }, // lamp lit
      { x: 860, y: 200, r: 55 }, // globe colour
      { x: 1080, y: 475, r: 88 }, // cushion colour
      { x: 1100, y: 120, r: 29 }, // clock hands
    ],
  },
  {
    id: 'aquarium', name: 'Aquarium Hall', par: 135,
    diffs: [
      { x: 230, y: 525, r: 107 }, // coral shape
      { x: 300, y: 350, r: 36 }, // stationary fish colour
      { x: 400, y: 500, r: 17 }, // shell present
      { x: 320, y: 160, r: 45 }, // light lit
      { x: 1000, y: 340, r: 62 }, // diver present
      { x: 1130, y: 590, r: 39 }, // sign number
    ],
  },
];

export function diffCount(level) { return level.diffs.length; }
