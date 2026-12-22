export type MediaType = 'image' | 'gif' | 'video';
export type GridType = 'uniform' | 'project';

export interface PortfolioItem {
  src: string;
  alt: string;
  type: MediaType;
  rotation?: boolean; // include in the collage on /portfolio
}

export type RotationItem = PortfolioItem & { categorySlug: string };

export interface ClientProject {
  slug: string;
  name: string;
  cover: string | null;
  items: PortfolioItem[];
}

export interface Category {
  slug: string;
  title: string;
  description: string;
  grid: GridType;
  layout?: 'scroll'; // undefined = default grid; 'scroll' = single column, images connect seamlessly
  items: PortfolioItem[];
  projects?: ClientProject[];
}

// ── Character Design — 16 real assets ────────────────────
// Shown on their own page only: no rotation, so single pages never land in the /portfolio collage.
const characterDesignItems: PortfolioItem[] = [
  { src: '/portfolio/character-design/page-0.webp',  alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-1.webp',  alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-2.webp',  alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-3.gif',  alt: 'Character design animation — White Owl Studio', type: 'gif' },
  { src: '/portfolio/character-design/page-4.webp',  alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-5.webp',  alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-6.webp',  alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-7.gif',  alt: 'Character design animation — White Owl Studio', type: 'gif' },
  { src: '/portfolio/character-design/page-8.mp4',  alt: 'Character design animation — White Owl Studio', type: 'video' },
  { src: '/portfolio/character-design/page-9.webp',  alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-10.webp', alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-11.webp', alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-12.webp', alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-13.webp', alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-14.webp', alt: 'Character design — White Owl Studio', type: 'image' },
  { src: '/portfolio/character-design/page-15.webp', alt: 'Character design — White Owl Studio', type: 'image' },
];

// ── Animation ────────────────────────────────────────────
const animationItems: PortfolioItem[] = [
  { src: '/portfolio/animation/truck-noam-and-oshri.mp4', alt: 'The One That Drives the Truck — Noam and Oshri in the cab, stop motion', type: 'video', rotation: true },
  { src: '/portfolio/animation/five-stages-of-grief.mp4', alt: 'Five Stages of Grief — puppet animation', type: 'video', rotation: true },
  { src: '/portfolio/animation/dawn-spider.mp4', alt: 'Dawn — charcoal animation over the city', type: 'video', rotation: true },
  { src: '/portfolio/animation/lets-solve-it-dance.mp4', alt: "Let's Solve It Once and For All — paper animation", type: 'video', rotation: true },
  { src: '/portfolio/animation/truck-bus-stop.mp4', alt: 'The One That Drives the Truck — Noam at the bus stop, stop motion', type: 'video', rotation: true },
  { src: '/portfolio/animation/stoned.mp4', alt: 'Stoned — charcoal loop by Michael B. Jacob', type: 'video', rotation: true },
  { src: '/portfolio/animation/teddy-love.mp4', alt: 'Teddy Love — animated loop by Michael B. Jacob', type: 'video', rotation: true },
  { src: '/portfolio/animation/torn-apart-train.mp4', alt: 'Torn Apart — train cutscene', type: 'video', rotation: true },
  { src: '/portfolio/animation/truck-disco.mp4', alt: 'The One That Drives the Truck — Noam at the wheel, stop motion', type: 'video', rotation: true },
  { src: '/portfolio/animation/aggression-rounds.mp4', alt: 'Aggression Rounds — 2D animation by Michael B. Jacob', type: 'video', rotation: true },
  { src: '/portfolio/animation/sela.mp4', alt: 'Sela — live action and charcoal', type: 'video', rotation: true },
  { src: '/portfolio/animation/truck-red-horizon.mp4', alt: 'The One That Drives the Truck — Noam and the red horizon, stop motion', type: 'video' },
  { src: '/portfolio/animation/lets-solve-it-cross.mp4', alt: "Let's Solve It Once and For All — paper animation", type: 'video' },
  { src: '/portfolio/animation/seducer-dancer.mp4', alt: 'Seducer Dancer — ink animation by Michael B. Jacob', type: 'video', rotation: true },
  { src: '/portfolio/animation/dawn-road.mp4', alt: 'Dawn — charcoal animation on the road', type: 'video' },
  { src: '/portfolio/animation/truck-noam-drives.mp4', alt: 'The One That Drives the Truck — Noam drives, stop motion', type: 'video' },
  { src: '/portfolio/animation/hazel-eyes.mp4', alt: 'Your Hazel Eyes — 2D animation', type: 'video', rotation: true },
  { src: '/portfolio/animation/utopia-soldier.mp4', alt: 'Utopia — charcoal animation', type: 'video', rotation: true },
  { src: '/portfolio/animation/truck-boarding.mp4', alt: 'The One That Drives the Truck — Noam boards the truck, stop motion', type: 'video' },
  { src: '/portfolio/animation/truck-noam-sits.mp4', alt: 'The One That Drives the Truck — Noam climbs in, stop motion', type: 'video' },
  { src: '/portfolio/animation/truck-noam-listens.mp4', alt: 'The One That Drives the Truck — Noam listens, stop motion', type: 'video' },
  { src: '/portfolio/animation/reaping.mp4', alt: 'Reaping — 2D animation', type: 'video' },
];

// ── Illustration ──────────────────────────────────────────
const illustrationItems: PortfolioItem[] = [
  { src: '/portfolio/illustration/circus-night.webp', alt: 'Night circus — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/purple-hand.webp', alt: 'Reaching hand — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/tightrope.webp', alt: 'Tightrope — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/oshrit/fire-hands.webp', alt: 'Fire hands — illustration by Oshrit Gedalya', type: 'image', rotation: true },
  { src: '/portfolio/illustration/reaper.webp', alt: 'Little reaper — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/explosion.webp', alt: 'Explosion — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/oshrit/magnifier-girl.webp', alt: 'Girl with a magnifying glass — illustration by Oshrit Gedalya', type: 'image', rotation: true },
  { src: '/portfolio/illustration/giant-cat.webp', alt: 'Giant cat — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/ink-street.webp', alt: 'Street — ink drawing by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/tent-crowd.webp', alt: 'Tent crowd — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/oshrit/cat-boat.webp', alt: 'Cats and a boat — illustration by Oshrit Gedalya', type: 'image', rotation: true },
  { src: '/portfolio/illustration/moon-head.webp', alt: 'Moon head — character illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/oshrit/pixel-nun.webp', alt: 'Horned nun — pixel art by Oshrit Gedalya', type: 'image', rotation: true },
  { src: '/portfolio/illustration/man-portrait.webp', alt: 'Portrait — illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/gorilla-sketch.webp', alt: 'Gorilla — ink sketch by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/dripping-creature.webp', alt: 'Dripping creature — illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/bull-skull.webp', alt: 'Bull skull — charcoal by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/room-wash.webp', alt: 'Room — ink and wash by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/mandala-ink.webp', alt: 'Mandala — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/charcoal-figure.webp', alt: 'Figure study — charcoal by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/illustration/purple-figure.webp', alt: 'Purple figure — character illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/creatures-line.webp', alt: 'Creatures — line drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/poster-dawn.webp', alt: 'Dawn — film poster', type: 'image' },
  { src: '/portfolio/illustration/poster-lets-solve-it.webp', alt: "Let's Solve It Once and For All — film poster", type: 'image' },
];

// ── Art Direction ─────────────────────────────────────────
const artDirectionItems: PortfolioItem[] = [
  { src: '/portfolio/art-direction/owls-descent-concept.webp', alt: "The Owl's Descent — concept art, Laila in the lake", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/owls-descent-branches.webp', alt: "The Owl's Descent — concept art, Laila among the roots", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/owls-descent-laila-owl.webp', alt: "The Owl's Descent — concept art, Laila and the owl", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/owls-descent-roots.webp', alt: "The Owl's Descent — concept art, caught in the roots", type: 'image' },
  { src: '/portfolio/art-direction/owls-descent-nest.webp', alt: "The Owl's Descent — concept art, the nest", type: 'image' },
  { src: '/portfolio/art-direction/owls-descent-laila.webp', alt: "The Owl's Descent — Laila, painted character study", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/owls-descent-flight.webp', alt: "The Owl's Descent — concept art, the owl in flight", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/owls-descent-lake.webp', alt: "The Owl's Descent — concept art, the surface of the lake", type: 'image' },
  { src: '/portfolio/art-direction/owls-descent-hair.webp', alt: "The Owl's Descent — concept art, Laila under water", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/owls-descent-deep.webp', alt: "The Owl's Descent — concept art, the deep", type: 'image' },
  { src: '/portfolio/art-direction/truck-colour-keys.webp', alt: 'The One That Drives the Truck — colour keys', type: 'image', rotation: true },
  { src: '/portfolio/art-direction/torn-apart-backyard.webp', alt: 'Torn Apart — backyard environment', type: 'image', rotation: true },
  { src: '/portfolio/art-direction/torn-apart-cafeteria.webp', alt: 'Torn Apart — cafeteria environment', type: 'image' },
  { src: '/portfolio/art-direction/torn-apart-characters.webp', alt: 'Torn Apart — character lineup', type: 'image', rotation: true },
  { src: '/portfolio/art-direction/lets-solve-it-ashtray.webp', alt: "Let's Solve It Once and For All — film still", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/lets-solve-it-crossing.webp', alt: "Let's Solve It Once and For All — film still", type: 'image' },
  { src: '/portfolio/art-direction/lets-solve-it-chess.webp', alt: "Let's Solve It Once and For All — film still", type: 'image', rotation: true },
  { src: '/portfolio/art-direction/woman-in-red-sphere.webp', alt: 'Where Is the Woman in Red — visual development frame', type: 'image', rotation: true },
  { src: '/portfolio/art-direction/woman-in-red-stairs.webp', alt: 'Where Is the Woman in Red — staircase background', type: 'image' },
  { src: '/portfolio/art-direction/woman-in-red-street.webp', alt: 'Where Is the Woman in Red — film still', type: 'image', rotation: true },
  { src: '/portfolio/art-direction/woman-in-red-door.webp', alt: 'Where Is the Woman in Red — doorway background', type: 'image' },
];

// ── Michael — earlier work that appears nowhere else on the site ──
// creature-ink is mature content: keep it here only, never rotation: true.
const michaelItems: PortfolioItem[] = [
  { src: '/portfolio/michael/ribbon-dragon.webp', alt: 'Ribbon dragon — ink and colour by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/michael/night-boy.webp', alt: 'Boy in the night woods — digital painting by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/michael/marionette-ink.webp', alt: 'Marionette — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/pandora.webp', alt: 'Pandora — digital painting by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/michael/living-valley.webp', alt: 'The living valley — ink drawing by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/michael/monster-peaks.webp', alt: 'Monster Peaks — digital illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/michael/creature-ink.webp', alt: 'Creature — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/sweet-monster.webp', alt: 'Sweet monster — digital illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/michael/child-in-light.webp', alt: 'Child in the light — ink and wash by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/crooked-room.webp', alt: 'The crooked room — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/robot-and-tree.webp', alt: 'Robot and tree — digital illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/shoulder-rider.webp', alt: 'Shoulder rider — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/red-hair.webp', alt: 'Red hair — digital illustration by Michael B. Jacob', type: 'image', rotation: true },
  { src: '/portfolio/michael/scream.webp', alt: 'Scream — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/young-reaper.webp', alt: 'Young reaper — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/gas-mask.webp', alt: 'Gas mask — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/thug.webp', alt: 'Thug — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/inktober-face.webp', alt: 'Inktober — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/why-didnt-you-catch-me.webp', alt: "Why didn't you catch me? — pencil drawing by Michael B. Jacob", type: 'image' },
  { src: '/portfolio/michael/life-drawing.webp', alt: 'Life drawing — charcoal by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/blue-cave.webp', alt: 'Blue cave — digital sketch by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/cave-fire.webp', alt: 'Cave fire — digital sketch by Michael B. Jacob', type: 'image' },
];

// ── Puppets & Sets ────────────────────────────────────────
const puppetsSetsItems: PortfolioItem[] = [
  { src: '/portfolio/puppets-sets/noam-and-oshri-truck.webp', alt: 'The One That Drives the Truck — Noam and Oshri in the truck', type: 'image', rotation: true },
  { src: 'https://media.whiteowlhub.com/portfolio/puppets-sets/tabletop-wide.mp4', alt: 'Tabletop stop motion', type: 'video', rotation: true },
  { src: '/portfolio/puppets-sets/noam-cows-eyes.webp', alt: 'The One That Drives the Truck — Noam and the cows in the dark', type: 'image', rotation: true },
  { src: '/portfolio/puppets-sets/noam-driving.webp', alt: 'The One That Drives the Truck — Noam puppet in the driver seat', type: 'image', rotation: true },
  { src: '/portfolio/puppets-sets/laila-puppets.webp', alt: "The Owl's Descent — Laila puppets", type: 'image', rotation: true },
  { src: '/portfolio/puppets-sets/seat-belt.webp', alt: 'The One That Drives the Truck — seat belt, miniature prop', type: 'image', rotation: true },
  { src: '/portfolio/puppets-sets/glove-gear-stick.webp', alt: 'The One That Drives the Truck — gear stick, miniature prop', type: 'image', rotation: true },
  { src: '/portfolio/puppets-sets/laila-head.webp', alt: "The Owl's Descent — Laila puppet head", type: 'image', rotation: true },
  { src: '/portfolio/puppets-sets/star-lights.webp', alt: 'The One That Drives the Truck — in-camera star lights', type: 'image' },
  { src: '/portfolio/puppets-sets/animation-table.webp', alt: 'The One That Drives the Truck — the truck cab on the animation table', type: 'image' },
  { src: '/portfolio/puppets-sets/truck-cab-build.webp', alt: 'The One That Drives the Truck — building the truck cab', type: 'image' },
  { src: '/portfolio/puppets-sets/truck-model.webp', alt: 'The One That Drives the Truck — building the truck model', type: 'image' },
  { src: '/portfolio/puppets-sets/cab-sketch.webp', alt: 'The One That Drives the Truck — first sketch of the cab', type: 'image' },
  { src: '/portfolio/puppets-sets/noam-sketches.webp', alt: 'The One That Drives the Truck — early sketches of Noam', type: 'image' },
  { src: '/portfolio/puppets-sets/noam-sheet.webp', alt: 'The One That Drives the Truck — Noam, character sheet', type: 'image' },
  { src: '/portfolio/puppets-sets/noam-turnaround.webp', alt: 'The One That Drives the Truck — Noam, puppet turnaround', type: 'image' },
  { src: '/portfolio/puppets-sets/oshri-sketches.webp', alt: 'The One That Drives the Truck — early sketches of Oshri', type: 'image' },
  { src: '/portfolio/puppets-sets/oshri-sheet.webp', alt: 'The One That Drives the Truck — Oshri, character sheet', type: 'image' },
  { src: '/portfolio/puppets-sets/cows-sketches.webp', alt: 'The One That Drives the Truck — sketches of the cows', type: 'image' },
  { src: '/portfolio/puppets-sets/cows-sheet.webp', alt: 'The One That Drives the Truck — the cows, character sheet', type: 'image' },
];

// ── Categories ────────────────────────────────────────────
const allCategories: Category[] = [
  {
    slug: 'animation',
    title: 'Animation',
    description: 'Motion work — short films, loops, character animation.',
    grid: 'uniform',
    items: animationItems,
  },
  {
    slug: 'illustration',
    title: 'Illustration',
    description: 'Editorial and narrative illustration.',
    grid: 'uniform',
    items: illustrationItems,
  },
  {
    slug: 'art-direction',
    title: 'Art Direction',
    description: 'Visual development, style guides, production design.',
    grid: 'uniform',
    items: artDirectionItems,
  },
  {
    slug: 'character-design',
    title: 'Character Design',
    description: 'Character sheets, expressions, and animation-ready designs.',
    grid: 'uniform',
    layout: 'scroll',
    items: characterDesignItems,
  },
  {
    slug: 'clients',
    title: 'Projects for Clients',
    description: 'Selected commercial and collaborative projects.',
    grid: 'project',
    items: [],
    projects: [
      {
        slug: 'gliding-deer',
        name: 'Gliding Deer — Game Animation',
        cover: '/portfolio/clients/gliding-deer-fairy-sprites.webp',
        items: [
          { src: '/portfolio/clients/gliding-deer-fairy-fall.mp4', alt: 'Gliding Deer — fairy fall cutscene, game animation', type: 'video' },
          { src: '/portfolio/clients/gliding-deer-fairy-sprites.webp', alt: 'Gliding Deer — fairy sprites, five views', type: 'image' },
          { src: '/portfolio/clients/gliding-deer-fairy-map.mp4', alt: 'Gliding Deer — fairy map movement, game animation', type: 'video' },
          { src: '/portfolio/clients/gliding-deer-fairy-crash.mp4', alt: 'Gliding Deer — fairy crash cutscene, game animation', type: 'video' },
          { src: '/portfolio/clients/gliding-deer-companion-sprites.webp', alt: 'Gliding Deer — companion sprites', type: 'image' },
          { src: '/portfolio/clients/gliding-deer-companions.mp4', alt: 'Gliding Deer — choose a companion, interface animation', type: 'video' },
        ],
      },
      {
        slug: 'mizrahi-tefahot',
        name: 'Mizrahi Tefahot — Another Point of Light',
        cover: '/portfolio/clients/mizrahi-tefahot-sunrise.webp',
        items: [
          { src: '/portfolio/clients/mizrahi-tefahot-sunrise.webp', alt: 'Mizrahi Tefahot — sunrise, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-light.webp', alt: 'Mizrahi Tefahot — light in the hands, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-nursery.webp', alt: 'Mizrahi Tefahot — nursery, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-poppies.webp', alt: 'Mizrahi Tefahot — poppies, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-village.webp', alt: 'Mizrahi Tefahot — village, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-picnic.webp', alt: 'Mizrahi Tefahot — picnic, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-playroom.webp', alt: 'Mizrahi Tefahot — playroom, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-candle.webp', alt: 'Mizrahi Tefahot — window at dusk, background and prop art', type: 'image' },
          { src: '/portfolio/clients/mizrahi-tefahot-table.webp', alt: 'Mizrahi Tefahot — table, background and prop art', type: 'image' },
        ],
      },
      {
        slug: 'mobile-game-features',
        name: 'Mobile Game — Feature Art Direction',
        cover: '/portfolio/clients/pet-evolution.webp',
        items: [
          { src: '/portfolio/clients/pet-evolution.webp', alt: 'Pet evolution chart — mobile game', type: 'image' },
          { src: '/portfolio/clients/heist-01.webp', alt: 'Heist feature concept — mobile game', type: 'image' },
        ],
      },
      {
        slug: 'mobile-game-environments',
        name: 'Mobile Game — Environment Design',
        cover: '/portfolio/clients/env-mardi-gras.webp',
        items: [
          { src: '/portfolio/clients/env-arizona.webp',      alt: 'Arizona desert environment — mobile game',  type: 'image' },
          { src: '/portfolio/clients/env-mardi-gras.webp',   alt: 'Mardi Gras scene — mobile game',            type: 'image' },
          { src: '/portfolio/clients/env-snow-mice.webp',    alt: 'Snow Mice village — mobile game',           type: 'image' },
          { src: '/portfolio/clients/env-thanksgiving.webp', alt: 'Thanksgiving scene — mobile game',          type: 'image' },
        ],
      },
    ],
  },
  {
    slug: 'michael',
    title: "Michael's Portfolio",
    description: 'Direction, animation, and personal work by Michael B. Jacob.',
    grid: 'uniform',
    items: michaelItems,
  },
  {
    slug: 'oshrit',
    title: "Oshrit's Portfolio",
    description: 'Art direction, illustration, and personal work by Oshrit Gedalya — co-founder and art director of White Owl Studio.',
    grid: 'uniform',
    layout: 'scroll',
    items: [
      { src: '/portfolio/oshrit/magnifier-girl.webp', alt: 'Girl with a magnifying glass — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/fire-hands.webp', alt: 'Fire hands — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/cat-boat.webp', alt: 'Cats and a boat — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/pixel-nun.webp', alt: 'Horned nun — pixel art by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/dark-throne.webp', alt: 'Dark throne — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/zombie-football.webp', alt: 'Zombie footballer — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/red-glow.webp', alt: 'Red glow — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/fire-attack.webp', alt: 'Fire attack — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/raven-village.webp', alt: 'Raven over the village — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/cat-poses.webp', alt: 'Cat poses — sketches by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/story-thumbnails.webp', alt: 'Story colour thumbnails — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/concept-grandmanutty.webp', alt: 'Character concept — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-01.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-02.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-03.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-04.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-05.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-08.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-09.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-11.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-14.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-15.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-16.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sketch-17.webp',  alt: 'Sketch — Oshrit Gedalya', type: 'image' },
    ],
  },
  {
    slug: 'puppets-sets',
    title: 'Puppets & Sets',
    description: 'Physical production — puppets, miniatures, and practical sets.',
    grid: 'uniform',
    items: puppetsSetsItems,
  },
  {
    slug: 'post-production',
    title: 'Post-Production',
    description: 'Compositing, colour, and finishing work.',
    grid: 'uniform',
    items: [],
  },
];

// Categories with no work yet are left out of the site (no page, no links).
// They appear on their own once items are added above.
export const categories = allCategories.filter(cat =>
  cat.items.length > 0 || cat.projects?.some(project => project.items.length > 0)
);

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}

// All items tagged rotation:true, with their category slug attached.
// Displayed in a shuffled mosaic on /portfolio. Tag new items with rotation:true to add them.
export const rotationPool: RotationItem[] = categories.flatMap(cat =>
  cat.items
    .filter(item => item.rotation)
    .map(item => ({ ...item, categorySlug: cat.slug }))
);
