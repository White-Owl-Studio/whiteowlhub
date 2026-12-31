export type MediaType = 'image' | 'gif' | 'video';
export type GridType = 'uniform' | 'project';

export interface PortfolioItem {
  src: string;
  alt: string;
  type: MediaType;
  rotation?: 'best' | 'more'; // include in the collage on /portfolio: 'best' fills the first rows, 'more' is the back catalogue
  focus?: string; // CSS object-position for cropped thumbnails, e.g. 'top'; undefined = centre
  fit?: 'contain'; // show the whole piece in its thumbnail instead of cropping it
  wide?: boolean; // takes a whole row in the 'pairs' layout
  ratio?: number; // width ÷ height, for collage videos that are not 16:9 (images are measured at build time)
}

export type RotationItem = PortfolioItem & { categorySlug: string };

export interface ClientProject {
  slug: string;
  name: string;
  client?: string;
  studio?: string; // the studio we worked through, when the client wasn't direct
  work?: string;   // what we did, e.g. 'Game animation'
  logo?: string;   // white client logo, shown faintly behind the title
  tile?: 'square' | 'portrait' | 'large'; // thumbnail shape; undefined = 4:3, 'large' = tall sideways rail, nothing cropped
  items: PortfolioItem[];
}

export interface Category {
  slug: string;
  title: string;
  description: string;
  grid: GridType;
  layout?: 'scroll' | 'pairs' | 'grid'; // undefined = default; 'scroll' = single column, images connect seamlessly; 'pairs' = two-column collage, nothing cropped; 'grid' = projects show all their pieces instead of a rail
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
  { src: '/portfolio/animation/truck-noam-and-oshri.mp4', alt: 'The One That Drives the Truck — Noam and Oshri in the cab, stop motion', type: 'video', rotation: 'best' },
  { src: '/portfolio/animation/five-stages-of-grief.mp4', alt: 'Five Stages of Grief — puppet animation', type: 'video', rotation: 'best' },
  { src: '/portfolio/animation/dawn-spider.mp4', alt: 'Dawn — charcoal animation over the city', type: 'video', rotation: 'best' },
  { src: '/portfolio/animation/mitgalgelim.mp4', alt: 'Mitgalgelim — 2D animation by Oshrit Gedalya', type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/lets-solve-it-dance.mp4', alt: "Let's Solve It Once and For All — paper animation", type: 'video', rotation: 'best' },
  { src: '/portfolio/animation/truck-bus-stop.mp4', alt: 'The One That Drives the Truck — Noam at the bus stop, stop motion', type: 'video', rotation: 'best', ratio: 2.18 },
  { src: '/portfolio/animation/stoned.mp4', alt: 'Stoned — charcoal loop by Michael B. Jacob', type: 'video', rotation: 'best', ratio: 1.00 },
  { src: '/portfolio/animation/teddy-love.mp4', alt: 'Teddy Love — animated loop by Michael B. Jacob', type: 'video', rotation: 'best', ratio: 1.00 },
  { src: '/portfolio/animation/torn-apart-train.mp4', alt: 'Torn Apart — train cutscene', type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/truck-disco.mp4', alt: 'The One That Drives the Truck — Noam at the wheel, stop motion', type: 'video', rotation: 'best', ratio: 2.00 },
  { src: '/portfolio/animation/yeti.mp4', alt: 'Yeti — stop motion composited into a snowstorm, by Oshrit Gedalya', type: 'video', rotation: 'best' },
  { src: '/portfolio/animation/im-fine.mp4', alt: "I'm Fine — animated loop by Oshrit Gedalya", type: 'video', rotation: 'best' },
  { src: '/portfolio/animation/truck-cow-eyes.mp4', alt: 'The One That Drives the Truck — the cows appear in the dark behind Noam, stop motion', type: 'video', rotation: 'best', ratio: 2.23 },
  { src: '/portfolio/animation/lets-solve-it-wolves.mp4', alt: "Let's Solve It Once and For All — marker animation, the wolves", type: 'video', rotation: 'best' },
  { src: '/portfolio/animation/lets-solve-it-board.mp4', alt: "Let's Solve It Once and For All — marker animation, knights on the board", type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/lets-solve-it-hands.mp4', alt: "Let's Solve It Once and For All — marker animation, the players", type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/aggression-rounds.mp4', alt: 'Aggression Rounds — 2D animation by Michael B. Jacob', type: 'video', rotation: 'more', ratio: 1.00 },
  { src: '/portfolio/animation/sela.mp4', alt: 'Sela — live action and charcoal', type: 'video', rotation: 'best' },
  { src: '/portfolio/clients/gliding-deer-fairy-fall.mp4', alt: 'Gliding Deer — Lilly falls, game animation', type: 'video' },
  { src: '/portfolio/animation/truck-red-horizon.mp4', alt: 'The One That Drives the Truck — Noam and the red horizon, stop motion', type: 'video' },
  { src: '/portfolio/clients/gliding-deer-fairy-crash.mp4', alt: 'Gliding Deer — Lilly hits the ground, game animation', type: 'video' },
  { src: '/portfolio/animation/hazel-eyes.mp4', alt: 'Your Hazel Eyes — 2D animation by Oshrit Gedalya', type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/seducer-dancer.mp4', alt: 'Seducer Dancer — ink animation by Michael B. Jacob', type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/morph.mp4', alt: 'Morph — hand-drawn ink animation by Michael B. Jacob', type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/dawn-road.mp4', alt: 'Dawn — charcoal animation on the road', type: 'video' },
  { src: '/portfolio/animation/truck-noam-drives.mp4', alt: 'The One That Drives the Truck — Noam drives, stop motion', type: 'video' },
  { src: '/portfolio/animation/lets-solve-it-pieces.mp4', alt: "Let's Solve It Once and For All — marker animation, the pieces move", type: 'video' },
  { src: '/portfolio/animation/utopia-soldier.mp4', alt: 'Utopia — charcoal animation', type: 'video', rotation: 'more' },
  { src: '/portfolio/animation/lets-solve-it-cross.mp4', alt: "Let's Solve It Once and For All — paper animation", type: 'video' },
  { src: '/portfolio/animation/truck-boarding.mp4', alt: 'The One That Drives the Truck — Noam boards the truck, stop motion', type: 'video' },
  { src: '/portfolio/animation/truck-noam-sits.mp4', alt: 'The One That Drives the Truck — Noam climbs in, stop motion', type: 'video' },
  { src: '/portfolio/animation/truck-noam-listens.mp4', alt: 'The One That Drives the Truck — Noam listens, stop motion', type: 'video' },
  { src: '/portfolio/post-production/pil-seasons.mp4', alt: 'Pil Studio — rain, snow and thaw, compositing and effects by Michael B. Jacob', type: 'video' },
  { src: '/portfolio/post-production/pil-autumn.mp4', alt: 'Pil Studio — summer turns to autumn, compositing and effects by Michael B. Jacob', type: 'video' },
  { src: '/portfolio/post-production/pil-desert-sunrise.mp4', alt: 'Pil Studio — dawn over the desert, compositing and effects by Michael B. Jacob', type: 'video' },
  { src: '/portfolio/post-production/sela-desert.mp4', alt: 'Sela — live action in a charcoal desert', type: 'video' },
  { src: '/portfolio/post-production/lets-solve-it-oil.mp4', alt: "Let's Solve It Once and For All — stop motion chess pieces with drawn limbs", type: 'video' },
  { src: '/portfolio/animation/reaping.mp4', alt: 'Reaping — 2D animation', type: 'video' },
];

// ── Illustration ──────────────────────────────────────────
const illustrationItems: PortfolioItem[] = [
  { src: '/portfolio/illustration/circus-night.webp', alt: 'Night circus — illustration by Michael B. Jacob', type: 'image', rotation: 'best' },
  { src: '/portfolio/oshrit/white-tiger.webp', alt: 'The girl and the white tiger — illustration by Oshrit Gedalya', type: 'image', rotation: 'best' },
  { src: '/portfolio/illustration/purple-hand.webp', alt: 'Reaching hand — illustration by Michael B. Jacob', type: 'image', rotation: 'best' },
  { src: '/portfolio/oshrit/fire-spirit.webp', alt: 'The fire spirit — illustration by Oshrit Gedalya', type: 'image', rotation: 'best' },
  { src: '/portfolio/illustration/tightrope.webp', alt: 'Tightrope — illustration by Michael B. Jacob', type: 'image', rotation: 'best' },
  { src: '/portfolio/oshrit/sea-monster.webp', alt: 'Riding the sea monster — illustration by Oshrit Gedalya', type: 'image', rotation: 'best' },
  { src: '/portfolio/illustration/mamuta-giant.webp', alt: 'Mamuta — the giant, music video art by Michael B. Jacob', type: 'image', rotation: 'best' },
  { src: '/portfolio/oshrit/magnifier-girl.webp', alt: 'Girl with a magnifying glass — illustration by Oshrit Gedalya', type: 'image', rotation: 'best' },
  { src: '/portfolio/illustration/shablulim-2022.webp', alt: 'Kolnoa Shablulim 2022 — call for films poster', type: 'image', rotation: 'best', focus: 'top' },
  { src: '/portfolio/illustration/explosion.webp', alt: 'Explosion — illustration by Michael B. Jacob', type: 'image', rotation: 'best' },
  { src: '/portfolio/oshrit/fire-hands.webp', alt: 'Fire hands — illustration by Oshrit Gedalya', type: 'image', rotation: 'best' },
  { src: '/portfolio/illustration/giant-cat.webp', alt: 'Giant cat — illustration by Michael B. Jacob', type: 'image', rotation: 'best', focus: 'top' },
  { src: '/portfolio/oshrit/swimmer.webp', alt: 'Under water — illustration by Oshrit Gedalya', type: 'image', rotation: 'more' },
  { src: '/portfolio/illustration/reaper.webp', alt: 'Little reaper — illustration by Michael B. Jacob', type: 'image', rotation: 'best' },
  { src: '/portfolio/oshrit/cat-boat.webp', alt: 'Moomin book cover — illustration by Oshrit Gedalya', type: 'image', rotation: 'best' },
  { src: '/portfolio/illustration/shablulim-indnegev.webp', alt: 'Kolnoa Shablulim at InDnegev — hand-lettered programme poster by Michael B. Jacob', type: 'image', rotation: 'more', focus: 'bottom' },
  { src: '/portfolio/michael/beaked-creature.webp', alt: 'Beaked creature — digital illustration by Michael B. Jacob', type: 'image', rotation: 'more', focus: '50% 15%' },
  { src: '/portfolio/oshrit/lemon-creature.webp', alt: 'The lemon creature — illustration by Oshrit Gedalya', type: 'image', rotation: 'more' },
  { src: '/portfolio/illustration/red-forest.webp', alt: 'Red forest — digital illustration by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/oshrit/broom-witch.webp', alt: 'Witch in the snow — illustration by Oshrit Gedalya', type: 'image', rotation: 'more', focus: 'top' },
  { src: '/portfolio/illustration/moon-head.webp', alt: 'Moon head — character illustration by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/illustration/tent-crowd.webp', alt: 'Tent crowd — illustration by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/oshrit/pixel-nun.webp', alt: 'Horned nun — pixel art by Oshrit Gedalya', type: 'image', rotation: 'more' },
  { src: '/portfolio/illustration/birthday-invitation.mp4', alt: 'Birthday invitation — animated chalk drawing by Michael B. Jacob', type: 'video', focus: 'top' },
  { src: '/portfolio/illustration/ink-street.webp', alt: 'Street — ink drawing by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/michael/alien-bird.webp', alt: 'Alien bird — digital painting by Michael B. Jacob', type: 'image', focus: '90% 50%' },
  { src: '/portfolio/oshrit/golden-dress.webp', alt: 'The golden dress — illustration by Oshrit Gedalya', type: 'image', rotation: 'more', focus: 'top' },
  { src: '/portfolio/illustration/mamuta-mountains.webp', alt: 'Mamuta — mountains at dusk, music video art by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/illustration/gorilla-sketch.webp', alt: 'Gorilla — ink sketch by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/oshrit/armadillo.webp', alt: 'Armadillo in hand — ink drawing by Oshrit Gedalya', type: 'image' },
  { src: '/portfolio/illustration/man-portrait.webp', alt: 'Portrait — illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/florentin.webp', alt: 'Florentin — line drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/oshrit/fishbowl.webp', alt: 'Boy with a fishbowl — watercolour by Oshrit Gedalya', type: 'image' },
  { src: '/portfolio/illustration/bull-skull.webp', alt: 'Bull skull — charcoal by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/illustration/room-wash.webp', alt: 'Room — ink and wash by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/illustration/dripping-creature.webp', alt: 'Dripping creature — illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/mamuta-eye.webp', alt: 'Mamuta — the world through a keyhole, music video art by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/mandala-ink.webp', alt: 'Mandala — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/charcoal-figure.webp', alt: 'Figure study — charcoal by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/purple-figure.webp', alt: 'Purple figure — character illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/creatures-line.webp', alt: 'Creatures — line drawing by Michael B. Jacob', type: 'image' },
];

// ── Michael — earlier and personal work ──
// Shown as a two-column collage: pieces pair up in order, `wide` ones take a whole row.
// Ordered by tone: colour first, then paint, dense ink and white paper.
// creature-ink is mature content: keep it here only, never give it a rotation tag.
const michaelItems: PortfolioItem[] = [
  { src: '/portfolio/michael/beaked-creature.webp', alt: 'Beaked creature — digital illustration by Michael B. Jacob', type: 'image', focus: '50% 15%' },
  { src: '/portfolio/michael/roadside-attraction.webp', alt: 'The Horrors of Being a Roadside Attraction — mixed media illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/burning-sky.webp', alt: 'Burning sky — mixed media by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/illustration/mamuta-giant.webp', alt: 'Mamuta — the giant, music video art by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/monster-peaks.webp', alt: 'Monster Peaks — digital illustration by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/michael/night-boy-portrait.webp', alt: 'Boy in the night woods — digital painting by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/michael/alien-bird.webp', alt: 'Alien bird — digital painting by Michael B. Jacob', type: 'image', focus: '90% 50%', wide: true },
  { src: '/portfolio/michael/still-life.webp', alt: 'Still life — painting by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/red-hair.webp', alt: 'Red hair — digital illustration by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/michael/sweet-monster.webp', alt: 'Sweet monster — digital illustration by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/michael/green-jacket.webp', alt: 'Green jacket — painting by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/cave-fire.webp', alt: 'Cave fire — digital sketch by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/blue-cave.webp', alt: 'Blue cave — digital sketch by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/ribbon-dragon.webp', alt: 'Ribbon dragon — ink and colour by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/michael/robot-and-tree.webp', alt: 'Robot and tree — digital illustration by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/living-valley.webp', alt: 'The living valley — ink drawing by Michael B. Jacob', type: 'image', rotation: 'more' },
  { src: '/portfolio/michael/child-in-the-light.webp', alt: 'Child in the light — ink and wash by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/shoulder-rider.webp', alt: 'Shoulder rider — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/life-drawing.webp', alt: 'Life drawing — charcoal by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/inktober-face.webp', alt: 'Inktober — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/crooked-room.webp', alt: 'The crooked room — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/soldier.webp', alt: 'Soldier — ink by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/creature-ink.webp', alt: 'Creature — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/scream.webp', alt: 'Scream — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/why-didnt-you-catch-me.webp', alt: "Why didn't you catch me? — pencil drawing by Michael B. Jacob", type: 'image' },
  { src: '/portfolio/michael/marionette-ink.webp', alt: 'Marionette — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/gas-mask.webp', alt: 'Gas mask — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/young-reaper.webp', alt: 'Young reaper — ink drawing by Michael B. Jacob', type: 'image' },
  { src: '/portfolio/michael/thug.webp', alt: 'Thug — ink drawing by Michael B. Jacob', type: 'image' },
];

// ── Puppets & Sets ────────────────────────────────────────
const puppetsSetsItems: PortfolioItem[] = [
  { src: '/portfolio/puppets-sets/noam-and-oshri-truck.webp', alt: 'The One That Drives the Truck — Noam and Oshri in the truck', type: 'image', rotation: 'best' },
  { src: 'https://media.whiteowlhub.com/portfolio/puppets-sets/tabletop-wide.mp4', alt: 'Tabletop stop motion', type: 'video', rotation: 'best' },
  { src: '/portfolio/puppets-sets/five-stages-puppet.webp', alt: 'Five Stages of Grief — the puppet on set', type: 'image' },
  { src: '/portfolio/puppets-sets/noam-cows-eyes.webp', alt: 'The One That Drives the Truck — Noam and the cows in the dark', type: 'image' },
  { src: '/portfolio/puppets-sets/laila-puppets.webp', alt: "The Owl's Descent — Laila puppets", type: 'image', rotation: 'best' },
  { src: '/portfolio/puppets-sets/five-stages-animating.webp', alt: 'Five Stages of Grief — animating the puppet on green screen', type: 'image' },
  { src: '/portfolio/puppets-sets/bus-stop-set.webp', alt: 'The One That Drives the Truck — Noam at the bus stop set', type: 'image' },
  { src: '/portfolio/puppets-sets/yeti-puppet.webp', alt: 'Yeti — the puppet on green screen', type: 'image', rotation: 'more', focus: 'top' },
  { src: '/portfolio/puppets-sets/noam-driving.webp', alt: 'The One That Drives the Truck — Noam puppet in the driver seat', type: 'image', rotation: 'best' },
  { src: '/portfolio/puppets-sets/five-stages-movement-test.mp4', alt: 'Five Stages of Grief — puppet movement test on green screen', type: 'video' },
  { src: '/portfolio/puppets-sets/five-stages-armature.webp', alt: 'Five Stages of Grief — the ball-and-socket armature with its head', type: 'image', focus: 'top' },
  { src: '/portfolio/puppets-sets/five-stages-foam-body.webp', alt: 'Five Stages of Grief — building the body in foam', type: 'image', focus: '50% 30%' },
  { src: '/portfolio/puppets-sets/five-stages-head-sculpt.webp', alt: 'Five Stages of Grief — sculpting the head', type: 'image' },
  { src: '/portfolio/puppets-sets/five-stages-head-fabric.webp', alt: 'Five Stages of Grief — covering the head in fabric', type: 'image' },
  { src: '/portfolio/puppets-sets/five-stages-armature-joints.webp', alt: 'Five Stages of Grief — fixing the hip joints', type: 'image' },
  { src: '/portfolio/puppets-sets/five-stages-lighting-test.webp', alt: 'Five Stages of Grief — first lighting test with the finished puppet', type: 'image' },
  { src: '/portfolio/puppets-sets/seat-belt.webp', alt: 'The One That Drives the Truck — seat belt, miniature prop', type: 'image', rotation: 'more' },
  { src: '/portfolio/puppets-sets/lets-solve-it-ashtray-set.webp', alt: "Let's Solve It Once and For All — chess pieces on the miniature shoot", type: 'image' },
  { src: '/portfolio/puppets-sets/glove-gear-stick.webp', alt: 'The One That Drives the Truck — gear stick, miniature prop', type: 'image', rotation: 'more' },
  { src: '/portfolio/puppets-sets/laila-head.webp', alt: "The Owl's Descent — Laila puppet head", type: 'image' },
  { src: '/portfolio/puppets-sets/foot-pedal.webp', alt: 'The One That Drives the Truck — the pedal, miniature prop', type: 'image', rotation: 'more' },
  { src: '/portfolio/puppets-sets/cab-interior.webp', alt: 'The One That Drives the Truck — inside the truck cab set', type: 'image' },
  { src: '/portfolio/puppets-sets/lets-solve-it-oil-set.webp', alt: "Let's Solve It Once and For All — shooting a chess piece with oil", type: 'image' },
  { src: '/portfolio/puppets-sets/animation-table.webp', alt: 'The One That Drives the Truck — the truck cab on the animation table', type: 'image' },
  { src: '/portfolio/puppets-sets/truck-model.webp', alt: 'The One That Drives the Truck — building the truck model', type: 'image' },
  { src: '/portfolio/puppets-sets/truck-cab-build.webp', alt: 'The One That Drives the Truck — building the truck cab', type: 'image' },
  { src: '/portfolio/puppets-sets/star-lights.webp', alt: 'The One That Drives the Truck — in-camera star lights', type: 'image' },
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
    grid: 'project',
    layout: 'grid',
    items: [],
    projects: [
      {
        slug: 'truck',
        name: 'The One That Drives the Truck',
        items: [
          { src: '/portfolio/art-direction/truck-headlights.webp', alt: 'The One That Drives the Truck — concept art, Noam in the headlights', type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/truck-cab-sketch.webp', alt: 'The One That Drives the Truck — first sketch of the cab', type: 'image' },
          { src: '/portfolio/art-direction/truck-cab-value.webp', alt: 'The One That Drives the Truck — concept art, value study of the cab', type: 'image' },
          { src: '/portfolio/art-direction/truck-cab-night.webp', alt: 'The One That Drives the Truck — concept art, Noam and Oshri at night', type: 'image' },
          { src: '/portfolio/art-direction/truck-cows-lantern.webp', alt: 'The One That Drives the Truck — concept art, Noam leads the cows by lantern', type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/truck-cows-dawn.webp', alt: 'The One That Drives the Truck — concept art, Noam and the cows at dawn', type: 'image', rotation: 'more' },
          { src: '/portfolio/art-direction/truck-tilt.webp', alt: 'The One That Drives the Truck — concept art, the truck tips over', type: 'image' },
          { src: '/portfolio/art-direction/truck-fire.webp', alt: 'The One That Drives the Truck — concept art, by the fire', type: 'image' },
          { src: '/portfolio/art-direction/truck-colour-keys.webp', alt: 'The One That Drives the Truck — colour keys', type: 'image' },
          { src: '/portfolio/art-direction/truck-noam-sketches.webp', alt: 'The One That Drives the Truck — early sketches of Noam', type: 'image' },
          { src: '/portfolio/art-direction/truck-noam-sheet.webp', alt: 'The One That Drives the Truck — Noam, character sheet', type: 'image' },
          { src: '/portfolio/art-direction/truck-noam-turnaround.webp', alt: 'The One That Drives the Truck — Noam, turnaround', type: 'image' },
          { src: '/portfolio/art-direction/truck-oshri-sketches.webp', alt: 'The One That Drives the Truck — early sketches of Oshri', type: 'image' },
          { src: '/portfolio/art-direction/truck-oshri-sheet.webp', alt: 'The One That Drives the Truck — Oshri, character sheet', type: 'image' },
          { src: '/portfolio/art-direction/truck-cows-sketches.webp', alt: 'The One That Drives the Truck — sketches of the cows', type: 'image' },
          { src: '/portfolio/art-direction/truck-cows-sheet.webp', alt: 'The One That Drives the Truck — the cows, character sheet', type: 'image' },
          { src: '/portfolio/art-direction/truck-model-drawing.webp', alt: 'The One That Drives the Truck — drawing for the truck model', type: 'image' },
        ],
      },
      {
        slug: 'owls-descent',
        name: "The Owl's Descent",
        items: [
          { src: '/portfolio/art-direction/owls-descent-branches.webp', alt: "The Owl's Descent — concept art, Laila among the roots", type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/owls-descent-laila-owl.webp', alt: "The Owl's Descent — concept art, Laila and the owl", type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/owls-descent-concept.webp', alt: "The Owl's Descent — concept art, Laila in the lake", type: 'image', rotation: 'more' },
          { src: '/portfolio/art-direction/owls-descent-hair.webp', alt: "The Owl's Descent — concept art, Laila under water", type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/owls-descent-sun.webp', alt: "The Owl's Descent — concept art, the red sun", type: 'image' },
          { src: '/portfolio/art-direction/owls-descent-flight.webp', alt: "The Owl's Descent — concept art, the owl in flight", type: 'image', rotation: 'more' },
          { src: '/portfolio/art-direction/owls-descent-wave.webp', alt: "The Owl's Descent — concept art, the wave", type: 'image' },
          { src: '/portfolio/art-direction/owls-descent-laila.webp', alt: "The Owl's Descent — Laila, painted character study", type: 'image', rotation: 'more', focus: 'top' },
          { src: '/portfolio/art-direction/owls-descent-roots.webp', alt: "The Owl's Descent — concept art, caught in the roots", type: 'image' },
          { src: '/portfolio/art-direction/owls-descent-nest.webp', alt: "The Owl's Descent — concept art, the nest", type: 'image' },
          { src: '/portfolio/art-direction/owls-descent-lake.webp', alt: "The Owl's Descent — concept art, the surface of the lake", type: 'image' },
          { src: '/portfolio/art-direction/owls-descent-deep.webp', alt: "The Owl's Descent — concept art, the deep", type: 'image' },
        ],
      },
      {
        slug: 'torn-apart',
        name: 'Torn Apart',
        items: [
          { src: '/portfolio/art-direction/torn-apart-backyard.webp', alt: 'Torn Apart — backyard environment', type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/torn-apart-colour-script.webp', alt: 'Torn Apart — colour script', type: 'image', fit: 'contain' },
          { src: '/portfolio/art-direction/torn-apart-cafeteria.webp', alt: 'Torn Apart — cafeteria environment', type: 'image' },
          { src: '/portfolio/art-direction/torn-apart-characters.webp', alt: 'Torn Apart — character lineup', type: 'image' },
        ],
      },
      {
        slug: 'lets-solve-it',
        name: "Let's Solve It Once and For All",
        items: [
          { src: '/portfolio/art-direction/lets-solve-it-ashtray.webp', alt: "Let's Solve It Once and For All — film still", type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/lets-solve-it-crossing.webp', alt: "Let's Solve It Once and For All — film still", type: 'image' },
          { src: '/portfolio/art-direction/lets-solve-it-chess.webp', alt: "Let's Solve It Once and For All — film still", type: 'image' },
        ],
      },
      {
        slug: 'woman-in-red',
        name: 'Where Is the Woman in Red',
        items: [
          { src: '/portfolio/art-direction/woman-in-red-sphere.webp', alt: 'Where Is the Woman in Red — visual development frame', type: 'image', rotation: 'best' },
          { src: '/portfolio/art-direction/woman-in-red-street.webp', alt: 'Where Is the Woman in Red — film still', type: 'image', rotation: 'more' },
          { src: '/portfolio/art-direction/woman-in-red-stairs.webp', alt: 'Where Is the Woman in Red — staircase background', type: 'image' },
          { src: '/portfolio/art-direction/woman-in-red-door.webp', alt: 'Where Is the Woman in Red — doorway background', type: 'image' },
        ],
      },
    ],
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
        name: 'Bricks',
        client: 'Gliding Deer',
        work: 'Game animation',
        logo: '/portfolio/clients/logos/gliding-deer.webp',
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
        slug: 'mobile-game-scenes',
        name: 'Scene Illustration',
        client: 'Gliding Deer',
        work: 'Mobile game',
        logo: '/portfolio/clients/logos/gliding-deer.webp',
        tile: 'large',
        items: [
          { src: '/portfolio/clients/env-mardi-gras.webp', alt: 'Mardi Gras scene — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-snow-mice.webp', alt: 'The village of the snow mice — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-thanksgiving.webp', alt: 'Thanksgiving scene — mobile game', type: 'image' },
          { src: '/portfolio/clients/scene-plague-doctor.webp', alt: 'The hooded crow by the windmill — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-lantern-tent.webp', alt: 'Lantern light at the tent — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-forest-house.webp', alt: 'The house in the forest — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-airport.webp', alt: 'At the airport — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-star-fairy.webp', alt: 'Meeting the star fairy — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-red-door.webp', alt: 'The red door — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-night-talk.webp', alt: 'A talk by lantern light — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-first-class.webp', alt: 'First class — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-supper.webp', alt: 'Supper at home — mobile game scene', type: 'image' },
          { src: '/portfolio/clients/scene-village.webp', alt: 'The village — mobile game scene', type: 'image' },
        ],
      },
      {
        slug: 'mobile-game-colour-scripts',
        name: 'Art Direction & Colour Scripts',
        client: 'Gliding Deer',
        work: 'Mobile game',
        logo: '/portfolio/clients/logos/gliding-deer.webp',
        items: [
          { src: '/portfolio/clients/colour-script-camping.webp', alt: 'Colour script, four stories — mobile game', type: 'image', fit: 'contain' },
          { src: '/portfolio/oshrit/story-thumbnails.webp', alt: 'Story colour thumbnails — mobile game', type: 'image', fit: 'contain' },
        ],
      },
      {
        slug: 'mizrahi-tefahot',
        name: 'Another Point of Light',
        client: 'Mizrahi Tefahot',
        studio: 'Studio Liran Kapel',
        work: 'Character, background and prop design',
        logo: '/portfolio/clients/logos/mizrahi-tefahot.svg',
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
        slug: 'look-around-you',
        name: 'Look Around You',
        client: 'Baby Channel',
        studio: 'Pil Studio',
        work: 'Compositing and effects',
        items: [
          { src: '/portfolio/post-production/pil-penguin-storm.mp4', alt: 'Pil Studio — a snowstorm gathers over the penguins, compositing and effects by Michael B. Jacob', type: 'video' },
          { src: '/portfolio/post-production/pil-desert-sunrise.mp4', alt: 'Pil Studio — dawn over the desert, compositing and effects by Michael B. Jacob', type: 'video' },
          { src: '/portfolio/post-production/pil-autumn.mp4', alt: 'Pil Studio — summer turns to autumn, compositing and effects by Michael B. Jacob', type: 'video' },
          { src: '/portfolio/post-production/pil-starry-night.mp4', alt: 'Pil Studio — night falls and the stars come out, compositing and effects by Michael B. Jacob', type: 'video' },
        ],
      },
      {
        slug: 'mamuta',
        name: 'Album Art & Music Video',
        client: 'Mamuta',
        work: 'Illustration and animation',
        items: [
          { src: '/portfolio/illustration/mamuta-giant.webp', alt: 'Mamuta — the giant, music video art', type: 'image' },
          { src: '/portfolio/illustration/purple-hand.webp', alt: 'Mamuta — the reaching hand, music video art', type: 'image' },
          { src: '/portfolio/illustration/mamuta-mountains.webp', alt: 'Mamuta — mountains at dusk, music video art', type: 'image' },
          { src: '/portfolio/illustration/mamuta-eye.webp', alt: 'Mamuta — the world through a keyhole, music video art', type: 'image' },
        ],
      },
      {
        slug: 'mobile-game-characters',
        name: 'Character Design',
        client: 'SuperPlay',
        work: 'Mobile game',
        logo: '/portfolio/clients/logos/superplay.webp',
        items: [
          { src: '/portfolio/clients/pet-lion.webp', alt: 'Lion, two ages — mobile game', type: 'image' },
          { src: '/portfolio/clients/pet-dragon.webp', alt: 'Dragon, two ages — mobile game', type: 'image' },
          { src: '/portfolio/clients/pet-hippo.webp', alt: 'Hippo, two ages — mobile game', type: 'image' },
          { src: '/portfolio/clients/pet-zebra.webp', alt: 'Zebra, two ages — mobile game', type: 'image' },
          { src: '/portfolio/clients/pet-goat.webp', alt: 'Holiday goat, two ages — mobile game', type: 'image' },
          { src: '/portfolio/clients/pet-turkey.webp', alt: 'Turkey dog, two ages — mobile game', type: 'image' },
          { src: '/portfolio/clients/pet-evolution.webp', alt: 'Pet evolution chart — mobile game', type: 'image' },
        ],
      },
      {
        slug: 'mobile-game-props',
        name: 'Props & Items',
        client: 'SuperPlay',
        work: 'Mobile game',
        logo: '/portfolio/clients/logos/superplay.webp',
        tile: 'square',
        items: [
          { src: '/portfolio/clients/item-castle.webp', alt: 'Castle — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-piggy-wheel.webp', alt: 'Piggy wheel — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-telescope.webp', alt: 'Telescope — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-fire-stone.webp', alt: 'Fire stone — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-water-stone.webp', alt: 'Water stone — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-air-stone.webp', alt: 'Air stone — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-pumpkin-cloche.webp', alt: 'Halloween cloche — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-birthday-box.webp', alt: 'Birthday box — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-cheese.webp', alt: 'Cheese — mobile game', type: 'image' },
          { src: '/portfolio/clients/item-blueberry.webp', alt: 'Blueberries — mobile game', type: 'image' },
          { src: '/portfolio/clients/items-chests.webp', alt: 'Chest variations — mobile game', type: 'image' },
          { src: '/portfolio/clients/items-radios.webp', alt: 'Radio variations — mobile game', type: 'image' },
          { src: '/portfolio/clients/heist-01.webp', alt: 'Heist tools — mobile game', type: 'image' },
        ],
      },
      {
        slug: 'mobile-game-environments',
        name: 'Environment Design',
        client: 'SuperPlay',
        work: 'Mobile game',
        logo: '/portfolio/clients/logos/superplay.webp',
        tile: 'portrait',
        items: [
          { src: '/portfolio/clients/env-snow-town.webp', alt: 'Snow town — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-street.webp', alt: 'Street crossing — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-pumpkins.webp', alt: 'Pumpkin field — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-river.webp', alt: 'River bank — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-meadow.webp', alt: 'Meadow — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-rooftop.webp', alt: 'Holiday rooftop — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-park.webp', alt: 'City park — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-frozen-lake.webp', alt: 'Frozen lake — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-woods.webp', alt: 'Woods — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-clearing.webp', alt: 'Forest clearing — mobile game', type: 'image' },
          { src: '/portfolio/clients/env-arizona.webp', alt: 'Arizona desert — mobile game', type: 'image' },
        ],
      },
    ],
  },
  {
    slug: 'michael',
    title: "Michael's Portfolio",
    description: 'Direction, animation, and personal work by Michael B. Jacob.',
    grid: 'uniform',
    layout: 'pairs',
    items: michaelItems,
  },
  {
    slug: 'oshrit',
    title: "Oshrit's Portfolio",
    description: 'Art direction, illustration, and personal work by Oshrit Gedalya — co-founder and art director of White Owl Studio.',
    grid: 'uniform',
    layout: 'scroll',
    items: [
      { src: '/portfolio/oshrit/white-tiger.webp', alt: 'The girl and the white tiger — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/sea-monster.webp', alt: 'Riding the sea monster — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/swimmer.webp', alt: 'Under water — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/fire-spirit.webp', alt: 'The fire spirit — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/magnifier-girl.webp', alt: 'Girl with a magnifying glass — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/lemon-creature.webp', alt: 'The lemon creature — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/broom-witch.webp', alt: 'Witch in the snow — illustration by Oshrit Gedalya', type: 'image', focus: 'top' },
      { src: '/portfolio/oshrit/golden-dress.webp', alt: 'The golden dress — illustration by Oshrit Gedalya', type: 'image', focus: 'top' },
      { src: '/portfolio/oshrit/fire-hands.webp', alt: 'Fire hands — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/cat-boat.webp', alt: 'Moomin book cover — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/pixel-nun.webp', alt: 'Horned nun — pixel art by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/dark-throne.webp', alt: 'Dark throne — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/zombie-football.webp', alt: 'Zombie footballer — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/red-glow.webp', alt: 'Red glow — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/fire-attack.webp', alt: 'Fire attack — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/raven-village.webp', alt: 'Raven over the village — illustration by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/cat-poses.webp', alt: 'Cat poses — sketches by Oshrit Gedalya', type: 'image' },
      { src: '/portfolio/oshrit/story-thumbnails.webp', alt: 'Story colour thumbnails — Oshrit Gedalya', type: 'image', fit: 'contain' },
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
    items: [
      { src: '/portfolio/post-production/lets-solve-it-ashtray.mp4', alt: "Let's Solve It Once and For All — drawn limbs composited on live chess pieces", type: 'video' },
      { src: '/portfolio/animation/yeti.mp4', alt: 'Yeti — puppet keyed from green screen into a snowstorm', type: 'video' },
      { src: '/portfolio/post-production/sela-desert.mp4', alt: 'Sela — live action composited into a charcoal desert', type: 'video' },
      { src: '/portfolio/animation/truck-bus-stop.mp4', alt: 'The One That Drives the Truck — night sky and rain composite', type: 'video' },
      { src: '/portfolio/post-production/pil-seasons.mp4', alt: 'Pil Studio — rain, snow and thaw, compositing and effects by Michael B. Jacob', type: 'video' },
      { src: '/portfolio/post-production/pil-desert-sunrise.mp4', alt: 'Pil Studio — dawn over the desert, compositing and effects by Michael B. Jacob', type: 'video' },
      { src: '/portfolio/post-production/pil-autumn.mp4', alt: 'Pil Studio — summer turns to autumn, compositing and effects by Michael B. Jacob', type: 'video' },
      { src: '/portfolio/post-production/dawn-breakdown.mp4', alt: 'Dawn — shot breakdown: composite, raw footage, rough animation', type: 'video' },
      { src: '/portfolio/post-production/lets-solve-it-oil.mp4', alt: "Let's Solve It Once and For All — drawn limbs composited on live chess pieces", type: 'video' },
      { src: '/portfolio/animation/sela.mp4', alt: 'Sela — live action and charcoal', type: 'video' },
      { src: '/portfolio/post-production/sela-figures.mp4', alt: 'Sela — two figures, live action and charcoal composite', type: 'video' },
      { src: '/portfolio/post-production/pil-starry-night.mp4', alt: 'Pil Studio — night falls and the stars come out, compositing and effects by Michael B. Jacob', type: 'video' },
      { src: '/portfolio/animation/truck-cow-eyes.mp4', alt: 'The One That Drives the Truck — light and eyes composite', type: 'video' },
    ],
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

// All items with a rotation tag, with their category slug attached.
// Displayed in a shuffled mosaic on /portfolio. Tag new items with rotation: 'best' or 'more' to add them.
export const rotationPool: RotationItem[] = categories.flatMap(cat =>
  [...cat.items, ...(cat.projects?.flatMap(project => project.items) ?? [])]
    .filter(item => item.rotation)
    .map(item => ({ ...item, categorySlug: cat.slug }))
);
