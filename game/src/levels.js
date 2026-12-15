// Level data: scene id, name, par time (seconds), and differences with centre + radius.
// Differences are real scene changes; renderers read these only for hit testing/UI.
export const LEVELS = [
  {
    id: 'garden', name: 'Garden Cafe', par: 120,
    diffs: [
      { x: 310, y: 95, r: 20 },  // string light bulb
      { x: 1100, y: 400, r: 130 }, // missing table
      { x: 900, y: 415, r: 74 },  // moved plant
      { x: 995, y: 485, r: 52 },  // cat colour
      { x: 470, y: 100, r: 13 },  // bird on roof
      { x: 250, y: 188, r: 13 },  // price tag number
    ],
  },
  {
    id: 'kitchen', name: 'Cozy Kitchen', par: 110,
    diffs: [
      { x: 143, y: 102, r: 75 }, // jar colour
      { x: 487, y: 86, r: 28 }, // extra jar
      { x: 800, y: 110, r: 62 }, // hanging pan
      { x: 1040, y: 180, r: 190 }, // curtain pattern
      { x: 135, y: 430, r: 36 }, // burner lit
      { x: 495, y: 370, r: 20 }, // fruit colour
      { x: 650, y: 220, r: 20 }, // clock number
      { x: 490, y: 645, r: 240 }, // rug pattern
    ],
  },
  {
    id: 'beach', name: 'Sunny Beach', par: 130,
    diffs: [
      { x: 540, y: 320, r: 100 }, // umbrella colour
      { x: 778, y: 346, r: 35 }, // sail stripe
      { x: 1015, y: 215, r: 62 }, // lighthouse light
      { x: 782, y: 518, r: 14 }, // shell count
      { x: 900, y: 520, r: 26 }, // crab colour
      { x: 302, y: 170, r: 31 }, // kite tail knot
      { x: 390, y: 70, r: 125 },  // cloud moved
    ],
  },
  {
    id: 'market', name: 'Night Market', par: 125,
    diffs: [
      { x: 600, y: 198, r: 32 },  // lantern colour
      { x: 455, y: 285, r: 24 },  // sign letter
      { x: 280, y: 379, r: 42 },  // goods count
      { x: 1175, y: 542, r: 48 },  // crowd count
      { x: 480, y: 161, r: 22 },  // flag colour
      { x: 642, y: 143, r: 30 },  // arrow direction
    ],
  },
  {
    id: 'library', name: 'Library Nook', par: 115,
    diffs: [
      { x: 202, y: 128, r: 59 }, // book colour
      { x: 540, y: 250, r: 170 }, // ladder position
      { x: 694, y: 90, r: 52 }, // lamp lit
      { x: 870, y: 190, r: 60 }, // globe colour
      { x: 1090, y: 481, r: 90 }, // cushion colour
      { x: 1110, y: 110, r: 30 }, // clock hands
    ],
  },
  {
    id: 'aquarium', name: 'Aquarium Hall', par: 135,
    diffs: [
      { x: 240, y: 525, r: 115 }, // coral shape
      { x: 300, y: 350, r: 40 }, // stationary fish colour
      { x: 400, y: 500, r: 17 }, // shell present
      { x: 320, y: 160, r: 50 }, // light lit
      { x: 1000, y: 340, r: 66 }, // diver present
      { x: 1130, y: 590, r: 39 }, // sign number
    ],
  },
];

export function diffCount(level) { return level.diffs.length; }
