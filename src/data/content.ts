export interface Destination {
  slug: string
  index: string
  name: string
  displayName: string
  subtitle: string
  region: string
  duration: string
  season: string
  coverImage: string
  coverAlt: string
  gallery: { src: string; alt: string; caption: string }[]
  leadQuote: string
  overview: string[]
  highlights: string[]
  spiritualFocus: string
  layout: 'tall-left' | 'wide-right' | 'wide-left' | 'tall-right' | 'feature-wide' | 'tall-center'
}

export interface Experience {
  id: string
  roman: string
  title: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  durationNote: string
  locations: string
  aspect: string
}

export interface JournalArticle {
  slug: string
  category:
    | 'Culture & Heritage'
    | 'Spirituality'
    | 'Yoga & Wellness'
    | 'Architecture'
    | 'People & Traditions'
    | 'Slow Travel'
  title: string
  excerpt: string
  readTime: string
  date: string
  author: string
  image: string
  imageAlt: string
  body: string[]
}

export const UPLOADED_PHOTOS = {
  waterfallTreePose: '/images/uploaded/1.jpg', // Portrait 853x1280 — Vrikshasana by sunlit mossy waterfall
  gangaPigeon: '/images/uploaded/2.jpg', // 3:2 — Eka Pada Rajakapotasana on boulder by emerald Ganga
  gangaDancerRock: '/images/uploaded/3.jpg', // 3:2 — Natarajasana balancing with sacred coconut
  gangaWheel: '/images/uploaded/4.jpg', // 3:2 — Urdhva Dhanurasana on riverside stones
  gangaMeditation: '/images/uploaded/5.jpg', // 3:2 — Seated meditative pose looking left over Ganga
  gangaWarrior: '/images/uploaded/6.jpg', // 5:4 — Virabhadrasana III above river valley
  gangaBackbendSky: '/images/uploaded/7.jpg', // 3:2 — Anjaneyasana looking skyward with calm river left
  gangaMudraBalance: '/images/uploaded/8.jpg', // 3:2 — Standing balance with Chin Mudra in golden light
  gangaSplit: '/images/uploaded/9.jpg', // 3:2 — Hanumanasana profile along riverside boulders
}

export const EDITORIAL_PHOTOS = {
  heroHimalayas: '/images/editorial/hero-himalayas.jpg',
  destHimalayas: '/images/editorial/dest-himalayas.jpg',
  destRajasthan: '/images/editorial/dest-rajasthan.jpg',
  destHampi: '/images/editorial/dest-hampi.jpg',
  destOdisha: '/images/editorial/dest-odisha.jpg',
  destUP: '/images/editorial/dest-up.jpg',
  destBihar: '/images/editorial/dest-bihar.jpg',
  marqueeWood: '/images/editorial/marquee-wood.jpg',
  marqueeMoss: '/images/editorial/marquee-moss.jpg',
  expArchitecture: '/images/editorial/exp-architecture.jpg',
  expCraft: '/images/editorial/exp-craft.jpg',
  expCulture: '/images/editorial/exp-culture.jpg',
  expNature: '/images/editorial/exp-nature.jpg',
  // Easily swap with dedicated moodboard / courtyard photos when available
  moodboard: '/images/editorial/exp-craft.jpg',
  contactCourtyard: '/images/editorial/exp-culture.jpg',
}

export const FLOATING_COLLAGE = [
  {
    src: UPLOADED_PHOTOS.gangaMudraBalance,
    alt: 'Standing yoga balance with Chin Mudra above the emerald Ganga river',
    side: 'left' as const,
    offset: '2.5%',
    widthClass: 'w-[220px] md:w-[270px] lg:w-[295px]',
    aspectClass: 'aspect-[3/2]',
    top: '8%',
  },
  {
    src: UPLOADED_PHOTOS.waterfallTreePose,
    alt: 'Tree Pose practised in dappled golden sunlight beside a mossy Himalayan waterfall',
    side: 'right' as const,
    offset: '3%',
    widthClass: 'w-[195px] md:w-[235px] lg:w-[255px]',
    aspectClass: 'aspect-[2/3]',
    top: '19%',
  },
  {
    src: UPLOADED_PHOTOS.gangaPigeon,
    alt: 'One-legged king pigeon posture practised upon river-smoothed stones in Rishikesh',
    side: 'left' as const,
    offset: '4%',
    widthClass: 'w-[215px] md:w-[260px] lg:w-[285px]',
    aspectClass: 'aspect-[3/2]',
    top: '39%',
  },
  {
    src: UPLOADED_PHOTOS.gangaWarrior,
    alt: 'Warrior III held serenely high above the Himalayan river valley',
    side: 'right' as const,
    offset: '2.5%',
    widthClass: 'w-[210px] md:w-[255px] lg:w-[280px]',
    aspectClass: 'aspect-[5/4]',
    top: '54%',
  },
  {
    src: UPLOADED_PHOTOS.gangaWheel,
    alt: 'Wheel pose framed against river boulders and forested foothills along the Ganga',
    side: 'left' as const,
    offset: '3.5%',
    widthClass: 'w-[215px] md:w-[260px] lg:w-[285px]',
    aspectClass: 'aspect-[3/2]',
    top: '72%',
  },
  {
    src: UPLOADED_PHOTOS.gangaSplit,
    alt: 'Hanumanasana practised quietly in profile beside calm Himalayan waters',
    side: 'right' as const,
    offset: '3%',
    widthClass: 'w-[220px] md:w-[270px] lg:w-[295px]',
    aspectClass: 'aspect-[3/2]',
    top: '83%',
  },
]

export const NAV_ITEMS = [
  { num: '01.', label: 'Home', to: '/' },
  { num: '02.', label: 'Destinations', to: '/destinations' },
  { num: '03.', label: 'Experiences', to: '/#experiences' },
  { num: '04.', label: 'Our Philosophy', to: '/#philosophy' },
  { num: '05.', label: 'Journal', to: '/#journal' },
  { num: '06.', label: 'Contact', to: '/#contact' },
]

export const DESTINATIONS: Destination[] = [
  {
    slug: 'himalayas',
    index: '01',
    name: 'Himalayas',
    displayName: 'HIMALAYAS',
    subtitle: 'The Silence of the Mountains.',
    region: 'Uttarakhand & Himachal Foothills',
    duration: '10 — 14 Days',
    season: 'March to May · September to November',
    coverImage: EDITORIAL_PHOTOS.destHimalayas,
    coverAlt: 'Quiet stone and deodar timber mountain village resting in misty Himalayan ridges',
    layout: 'tall-left',
    leadQuote: 'Where the river is still young, the air grows thin enough to hear your own breath.',
    overview: [
      'Above the plains of northern India, life slows to the cadence of dawn bells, glacier-fed rivers, and woodsmoke rising through cedar groves. Here, ancient stone villages keep rhythms laid down centuries before modern roads arrived.',
      'Our Himalayan journeys move gently between riverside Hatha Yoga sadhana in the foothills of Rishikesh and quiet stays in forgotten mountain hamlets—pairing classical practice with forest walks, hearth-cooked meals, and unhurried silence.',
    ],
    highlights: [
      'Dawn classical Hatha Yoga and pranayama beside the Ganga',
      'Forest immersion walks through ancient deodar and rhododendron trails',
      'Homestays inside timber-and-stone mountain villages',
      'Evening temple chants and quiet fireside philosophical dialogues',
    ],
    spiritualFocus: 'Hatha Yoga, Pranayama & Mountain Stillness',
    gallery: [
      {
        src: UPLOADED_PHOTOS.gangaMudraBalance,
        alt: 'Standing balance with Chin Mudra above the emerald Ganga river',
        caption: 'Morning sadhana on river-carved boulders below the forested foothills.',
      },
      {
        src: UPLOADED_PHOTOS.waterfallTreePose,
        alt: 'Tree pose beneath sunlit forest canopy and mountain waterfall',
        caption: 'Finding quiet equilibrium in the sunlit canopy of a Himalayan stream.',
      },
      {
        src: UPLOADED_PHOTOS.gangaWarrior,
        alt: 'Warrior III above the river valley',
        caption: 'Poise held gently against the wide valley wind.',
      },
    ],
  },
  {
    slug: 'rajasthan',
    index: '02',
    name: 'Rajasthan',
    displayName: 'RAJASTHAN',
    subtitle: 'Stories Written in Stone.',
    region: 'Mewar, Shekhawati & Thar Borderlands',
    duration: '8 — 12 Days',
    season: 'October to March',
    coverImage: EDITORIAL_PHOTOS.destRajasthan,
    coverAlt: 'Carved sandstone haveli courtyard and jali archway bathed in late-afternoon Rajasthani light',
    layout: 'wide-right',
    leadQuote: 'Every courtyard remembers a song; every carved screen turns harsh sunlight into lace.',
    overview: [
      'Beyond fortified palaces and well-worn tourist circuits lies an intimate Rajasthan—of quiet lime-washed havelis, stepwells engineered like sacred geometry, and desert villages where textile, clay, and music remain daily prayers.',
      'Move at dusk through golden sandstone lanes, spend mornings sketching or studying beside master craftspeople, and rest under vast desert skies where stillness arrives the moment the wind settles.',
    ],
    highlights: [
      'Private architectural walks through lesser-known stepwells and carved havelis',
      'Natural indigo, block-printing, and handloom sessions with generational artisans',
      'Twilight folk ballads shared inside rural mud-and-sandstone courtyards',
      'Slow sunrise meditation amidst quiet Aravalli hills',
    ],
    spiritualFocus: 'Sacred Geometry, Craft Lineage & Desert Silence',
    gallery: [
      {
        src: EDITORIAL_PHOTOS.expArchitecture,
        alt: 'Sunlit colonnade of an ancient Indian carved stone stepwell',
        caption: 'Light descending geometrically into still subterranean water.',
      },
      {
        src: EDITORIAL_PHOTOS.expCraft,
        alt: 'Master weaver hands working natural cotton on an antique wooden loom',
        caption: 'Patient hands keeping generational textile traditions alive.',
      },
      {
        src: EDITORIAL_PHOTOS.contactCourtyard,
        alt: 'Sunlit courtyard sanctuary with sandstone pillars and earthen vessels',
        caption: 'Quiet courtyards crafted to shelter conversation and rest.',
      },
    ],
  },
  {
    slug: 'hampi',
    index: '03',
    name: 'Hampi',
    displayName: 'HAMPI',
    subtitle: 'The Forgotten Kingdom.',
    region: 'Tungabhadra Valley, Karnataka',
    duration: '6 — 9 Days',
    season: 'November to February',
    coverImage: EDITORIAL_PHOTOS.destHampi,
    coverAlt: 'Ancient carved granite temple colonnade surrounded by giant boulders in Hampi at sunrise',
    layout: 'wide-left',
    leadQuote: 'Among granite giants scattered by time, stone still hums with devotion.',
    overview: [
      'Once the luminous capital of the Vijayanagara Empire, Hampi rests inside a dreamscape of sculpted boulders, quiet banana groves, and the winding Tungabhadra river. Morning arrives slowly across monolithic pillars that have watched five centuries pass.',
      'We walk the ruins before the sun climbs high—pausing beneath cool mandapas for contemplation, crossing the river in woven coracles, and listening to stone narrate stories of astronomy, music, and impermanence.',
    ],
    highlights: [
      'Sunrise walks through silent temple corridors and boulder-strewn hills',
      'Acoustic exploration of carved musical pillars and sacred architecture',
      'Coracle river crossings and village meals among riverside palms',
      'Contemplative evening meditation watching granite turn amber to indigo',
    ],
    spiritualFocus: 'Impermanence, Sacred Architecture & Contemplative Walking',
    gallery: [
      {
        src: EDITORIAL_PHOTOS.destHampi,
        alt: 'Carved granite temple pillars at sunrise',
        caption: 'Dawn light warming five-hundred-year-old Vijayanagara granite.',
      },
      {
        src: UPLOADED_PHOTOS.gangaMeditation,
        alt: 'Seated meditation overlooking serene river water',
        caption: 'Quiet seated reflection by flowing sacred water.',
      },
      {
        src: EDITORIAL_PHOTOS.expNature,
        alt: 'Quiet ancient stone footpath winding through lush trees',
        caption: 'Ancient stone footpaths meant to be traversed at the pace of breath.',
      },
    ],
  },
  {
    slug: 'odisha',
    index: '04',
    name: 'Odisha',
    displayName: 'ODISHA',
    subtitle: 'Sacred Landscapes.',
    region: 'Bhubaneswar, Konark & Eastern Highlands',
    duration: '9 — 12 Days',
    season: 'October to March',
    coverImage: EDITORIAL_PHOTOS.destOdisha,
    coverAlt: 'Weathered Kalinga sandstone temple spire rising above lush misty green trees and sacred pond',
    layout: 'tall-right',
    leadQuote: 'Where stone temples mirror lotus ponds and ancient lineages live undisturbed in green hills.',
    overview: [
      'Odisha holds one of India’s quietest and most deeply layered cultural worlds. Centuries-old Kalinga sandstone temples stand beside shaded tanks, while forested hills cradle indigenous art traditions passed down without interruption.',
      'From Pattachitra scroll painters preparing earth pigments by hand to quiet mornings beside ancient temple courtyards, Odisha invites travellers into humility, curiosity, and genuine human exchange.',
    ],
    highlights: [
      'Study of Kalinga temple architecture and carved celestial iconography',
      'Unhurried studio visits with Pattachitra painters and bell-metal smiths',
      'Ethical, community-guided visits introducing indigenous highland craft',
      'Morning yoga and breathwork beside tranquil mangrove and lotus landscapes',
    ],
    spiritualFocus: 'Indigenous Wisdom, Living Arts & Sacred Ecology',
    gallery: [
      {
        src: EDITORIAL_PHOTOS.destOdisha,
        alt: 'Weathered Kalinga temple spire reflected in calm sacred pond',
        caption: 'Monsoon-softened sandstone framed by morning mist and lotus water.',
      },
      {
        src: EDITORIAL_PHOTOS.expCraft,
        alt: 'Artisan hands crafting traditional handloom fabric',
        caption: 'Earth pigments, raw linen, and unhurried mastery.',
      },
      {
        src: EDITORIAL_PHOTOS.expCulture,
        alt: 'Morning brass tea cups inside a mud-plastered village courtyard',
        caption: 'Conversations unfolding quietly over morning tea.',
      },
    ],
  },
  {
    slug: 'uttar-pradesh',
    index: '05',
    name: 'Uttar Pradesh',
    displayName: 'UTTAR PRADESH',
    subtitle: 'The Spiritual Heartland.',
    region: 'Varanasi, Sarnath & the Gangetic Plain',
    duration: '7 — 10 Days',
    season: 'October to March',
    coverImage: EDITORIAL_PHOTOS.destUP,
    coverAlt: 'Quiet sandstone ghats descending into mist-veiled river waters in Varanasi at blue-gold dawn',
    layout: 'tall-left',
    leadQuote: 'Older than history, older than tradition, a city built on the edge between shadow and light.',
    overview: [
      'Along the sweeping crescent of Varanasi’s sandstone ghats, devotion is not hidden behind closed doors—it breathes aloud in dawn fog, oars dipping silently through water, classical ragas echoing in narrow alleys, and lamps drifting after dusk.',
      'Our journeys approach the spiritual heartland with gentleness and depth: drifting by rowboat at first light, visiting Sarnath where the first teachings of the Middle Way were spoken, and sitting with weavers and classical musicians away from crowded spectacle.',
    ],
    highlights: [
      'First-light wooden rowboat journeys along quiet southern ghats',
      'Contemplative half-day among the ancient ruins and gardens of Sarnath',
      'Private intimate classical Indian flute or sitar listening session',
      'Visits with generational Banarasi handloom silk-weaving families',
    ],
    spiritualFocus: 'Devotion, Classical Sound & Witnessing Presence',
    gallery: [
      {
        src: EDITORIAL_PHOTOS.destUP,
        alt: 'Misty Varanasi sandstone ghats and lone wooden rowboat at dawn',
        caption: 'First light rising silently over the sweeping bend of the river.',
      },
      {
        src: UPLOADED_PHOTOS.gangaBackbendSky,
        alt: 'Low lunge backbend turned skyward beside serene green water',
        caption: 'Surrender and openness facing the river horizon.',
      },
      {
        src: UPLOADED_PHOTOS.gangaDancerRock,
        alt: 'Balancing dancer posture near a riverside offering stone',
        caption: 'Devotion expressed through stillness, balance, and breath.',
      },
    ],
  },
  {
    slug: 'bihar',
    index: '06',
    name: 'Bihar',
    displayName: 'BIHAR',
    subtitle: 'The Roots of Ancient Wisdom.',
    region: 'Bodh Gaya, Nalanda & Rajgir',
    duration: '6 — 9 Days',
    season: 'November to February',
    coverImage: EDITORIAL_PHOTOS.destBihar,
    coverAlt: 'Sunlit weathered brick monastery courtyard and sacred Bodhi tree roots in Bihar',
    layout: 'wide-right',
    leadQuote: 'Walk softly across earth where questions of suffering, mind, and awakening shaped the world.',
    overview: [
      'Beneath the broad shade of ancient fig trees and across weathered terracotta ruins, Bihar guards some of humanity’s oldest universities and quietest sites of awakening. Time seems to deepen here, inviting study as much as stillness.',
      'Spend unhurried mornings in seated meditation near Bodh Gaya, trace the brick foundations of Nalanda’s ancient monastic halls, and walk the forested hills of Rajgir where scholars and pilgrims have reflected for millennia.',
    ],
    highlights: [
      'Early morning silent meditation beneath sacred canopy trees',
      'Guided historical immersion across the ancient monastic ruins of Nalanda',
      'Quiet ridge walks in Rajgir inspired by timeless contemplative traditions',
      'Evening reading circles exploring foundational yogic and Buddhist philosophy',
    ],
    spiritualFocus: 'Vipassana, Monastic Heritage & Self-Inquiry',
    gallery: [
      {
        src: EDITORIAL_PHOTOS.destBihar,
        alt: 'Ancient terracotta brick courtyard and Bodhi tree canopy in morning light',
        caption: 'Dappled morning light falling across swept terracotta and ancient roots.',
      },
      {
        src: UPLOADED_PHOTOS.gangaMeditation,
        alt: 'Quiet seated meditative posture by stone and river',
        caption: 'Returning attention inward, breath by unhurried breath.',
      },
      {
        src: EDITORIAL_PHOTOS.expNature,
        alt: 'Stone footpath curving quietly through sunlit forest',
        caption: 'Walking paths trodden for over two thousand years.',
      },
    ],
  },
]

export const EXPERIENCES: Experience[] = [
  {
    id: 'hatha-yoga',
    roman: 'I.',
    title: 'TRADITIONAL HATHA YOGA',
    subtitle: 'Classical lineage & mindful alignment',
    description: 'Discover traditional yogic practices and experience mindful living.',
    image: UPLOADED_PHOTOS.gangaDancerRock,
    imageAlt: 'Traditional Hatha Yoga dancer pose practised on boulders beside the emerald Ganga river',
    durationNote: 'Daily Dawn & Dusk Sadhana',
    locations: 'Rishikesh · Himalayan Foothills · River Valleys',
    aspect: 'aspect-[3/2]',
  },
  {
    id: 'meditation',
    roman: 'II.',
    title: 'MEDITATION & SPIRITUALITY',
    subtitle: 'Breath, mantra & contemplative silence',
    description: 'Find moments of stillness through meditation and spiritual exploration.',
    image: UPLOADED_PHOTOS.gangaMeditation,
    imageAlt: 'Seated meditation posture overlooking calm Himalayan waters in morning light',
    durationNote: 'Silent Mornings & Evening Inquiry',
    locations: 'Bodh Gaya · Varanasi · High Mountain Villages',
    aspect: 'aspect-[3/2]',
  },
  {
    id: 'architecture',
    roman: 'III.',
    title: 'ANCIENT ARCHITECTURE',
    subtitle: 'Stepwells, temples & sacred geometry',
    description: "Explore India's extraordinary architectural heritage and sacred spaces.",
    image: EDITORIAL_PHOTOS.expArchitecture,
    imageAlt: 'Sunlit carved sandstone colonnade inside an ancient Indian stepwell',
    durationNote: 'Architect-Led Field Walks',
    locations: 'Hampi · Rajasthan · Odisha',
    aspect: 'aspect-[3/2]',
  },
  {
    id: 'craft',
    roman: 'IV.',
    title: 'INDIGENOUS ARTS & CRAFTSMANSHIP',
    subtitle: 'Handloom, earth pigments & living skill',
    description: 'Discover the knowledge, artistry and traditions preserved by local communities.',
    image: EDITORIAL_PHOTOS.expCraft,
    imageAlt: 'Indian master weaver hands guiding natural unbleached cotton threads on a wooden loom',
    durationNote: 'Unhurried Atelier Visits',
    locations: 'Kutch · Odisha · Varanasi · Mewar',
    aspect: 'aspect-[3/2]',
  },
  {
    id: 'culture',
    roman: 'V.',
    title: 'CULTURAL ENCOUNTERS',
    subtitle: 'Shared hearths, music & daily wisdom',
    description: 'Connect with local people, their traditions and their everyday way of life.',
    image: EDITORIAL_PHOTOS.expCulture,
    imageAlt: 'Warm brass cups of morning tea resting in a traditional lime-plastered village courtyard',
    durationNote: 'Small-Group Intimate Gatherings',
    locations: 'Rural Villages Across Six Regions',
    aspect: 'aspect-[3/2]',
  },
  {
    id: 'slow-travel',
    roman: 'VI.',
    title: 'NATURE & SLOW TRAVEL',
    subtitle: 'Unhurried trails & quiet rhythms',
    description: 'Reconnect with nature through mindful journeys and meaningful exploration.',
    image: EDITORIAL_PHOTOS.expNature,
    imageAlt: 'Stone footpath winding through a tranquil misty Himalayan deodar cedar forest',
    durationNote: 'Unrushed Seasonal Itineraries',
    locations: 'Himalayas · Tungabhadra · Eastern Ghats',
    aspect: 'aspect-[3/2]',
  },
]

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'geometry-of-breath-along-the-ganga',
    category: 'Yoga & Wellness',
    title: 'The Geometry of Breath: Hatha Yoga Along the Ganga',
    excerpt:
      'Before yoga became choreography inside mirrored rooms, it was a quiet dialogue between spine, stone, water, and the cold mountain dawn.',
    readTime: '6 min read',
    date: 'Autumn 2026',
    author: 'Ananya Deshmukh',
    image: UPLOADED_PHOTOS.gangaWheel,
    imageAlt: 'Wheel pose practised on smooth riverside boulders along the Ganga river',
    body: [
      'Just after five in the morning, the valley holds its breath. The river is the color of crushed jade, moving over boulders shaped smoother than river glass. Before the first bell rings from the ashram across the water, there is only the hush of current against granite.',
      'Classical Hatha Yoga was never meant to be rushed through a midday gap between errands. On flat river stone, the soles of the feet immediately register balance, cold, and stillness. Backbends open toward actual sky rather than painted ceilings; exhale meets moving water.',
      'When practice returns to the elements that first inspired it, ambition dissolves quietly. What remains is steadiness, warmth, and an unmistakable sense of belonging to something far older than oneself.',
    ],
  },
  {
    slug: 'light-descending-stepwells-of-western-india',
    category: 'Architecture',
    title: 'Where Water Becomes a Temple: Notes on the Ancient Stepwells',
    excerpt:
      'Carved downward into arid sandstone, India’s baoris turned survival into a meditation on cool shade, rhythm, and geometry.',
    readTime: '7 min read',
    date: 'Monsoon 2026',
    author: 'Raghavendra Kulkarni',
    image: EDITORIAL_PHOTOS.expArchitecture,
    imageAlt: 'Descending sunlit carved sandstone stairs inside an ancient Indian stepwell',
    body: [
      'Most monuments rise toward the horizon to proclaim power. Stepwells vanish politely beneath the earth, announcing themselves only when you stand at their rim and feel the temperature drop by ten quiet degrees.',
      'Each landing acts as a threshold—from noon glare to sandstone penumbra, from village bustle to the faint echo of doves roosting in carved niches. At the lowest stair, water reflects the sky as a narrow rectangle of emerald light.',
      'To sit quietly inside a baori is to understand architecture not as spectacle, but as hospitality offered across centuries.',
    ],
  },
  {
    slug: 'silence-before-dawn-on-the-southern-ghats',
    category: 'Spirituality',
    title: 'Silence Before Dawn on the Southern Ghats',
    excerpt:
      'Leaving the tourist boats behind to drift quietly at blue hour, when Varanasi sounds like oars, distant conch shells, and rising mist.',
    readTime: '5 min read',
    date: 'Winter 2026',
    author: 'Meera Iyer',
    image: EDITORIAL_PHOTOS.destUP,
    imageAlt: 'Misty dawn sandstone ghats and lone wooden rowboat in Varanasi',
    body: [
      'People often speak of Varanasi as overwhelming—a place of heat, crowds, and relentless sound. Yet there exists an hour before sunrise when the city exhales every hurried footstep and settles into pale ivory mist.',
      'From a weathered wooden boat pushed softly away from Assi or Shivala Ghat, the stone steps unfold like pages of an ancient manuscript. Elderly bathers lower brass pots without haste; a solitary lamp drifts past the reflection of weathered spires.',
      'In that quiet crossing between night and day, India teaches its simplest lesson: reverence and everyday life were never meant to live apart.',
    ],
  },
  {
    slug: 'threads-of-memory-rural-handlooms',
    category: 'People & Traditions',
    title: 'Threads of Memory: Spending a Week Beside Rural Handlooms',
    excerpt:
      'Watching unbleached cotton and earth-dyed weft emerge centimeter by patient centimeter—a quiet rebellion against hurried living.',
    readTime: '6 min read',
    date: 'Spring 2026',
    author: 'Siddharth Rao',
    image: EDITORIAL_PHOTOS.expCraft,
    imageAlt: 'Master weaver hands guiding natural threads on an antique wooden handloom',
    body: [
      'The shuttle moves with a sound almost indistinguishable from steady breathing: wood meeting warp, pedal rising, comb drawing tight. No stopwatch hangs in the workshop window.',
      'Over several mornings in a lime-washed courtyard, we learned how indigo vats respond to monsoon humidity, why older looms wear grooves matching the posture of a grandfather’s shoulders, and why imperfection signals a living hand.',
      'Slow travel begins the moment we stop measuring days by landmarks collected and start measuring them by conversations we truly listened to.',
    ],
  },
]

export const JOURNAL_CATEGORIES = [
  'All',
  'Culture & Heritage',
  'Spirituality',
  'Yoga & Wellness',
  'Architecture',
  'People & Traditions',
  'Slow Travel',
] as const
