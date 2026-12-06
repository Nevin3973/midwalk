export const HOME_SEO = {
  path: '/',
  title: 'Midwalk Advertising | Mobile LED Vans Across Kerala, Karnataka & Tamil Nadu',
  description:
    'Mobile LED advertising vans and promotional roadshow vehicles across Kerala, Karnataka, and Tamil Nadu, plus fixed outdoor LED walls at SM Street & Nadakkavu in Kozhikode. Call +91 9061 259 745.',
};

export const DISTRICT_GROUPS = [
  {
    state: 'Kerala',
    statePath: '/kerala',
    districts: [
      { slug: '/kozhikode', name: 'Kozhikode (Calicut)' },
      { slug: '/kochi', name: 'Kochi (Ernakulam)' },
      { slug: '/thrissur', name: 'Thrissur' },
      { slug: '/malappuram', name: 'Malappuram' },
      { slug: '/kannur', name: 'Kannur' },
      { slug: '/kottayam', name: 'Kottayam' },
      { slug: '/thiruvananthapuram', name: 'Thiruvananthapuram' },
      { slug: '/palakkad', name: 'Palakkad' },
      { slug: '/kollam', name: 'Kollam' },
    ],
  },
  {
    state: 'Karnataka',
    statePath: '/karnataka',
    districts: [
      { slug: '/bengaluru', name: 'Bengaluru' },
      { slug: '/mysuru', name: 'Mysuru' },
      { slug: '/mangaluru', name: 'Mangaluru' },
    ],
  },
  {
    state: 'Tamil Nadu',
    statePath: '/tamil-nadu',
    districts: [
      { slug: '/coimbatore', name: 'Coimbatore' },
      { slug: '/chennai', name: 'Chennai' },
      { slug: '/madurai', name: 'Madurai' },
    ],
  },
];

function buildDistrictPage({
  slug,
  district,
  state,
  statePath,
  seoTitle,
  seoDescription,
  intro,
  heroImage = '/instagram/midwalk_van_clean.jpg',
  heroAlt,
  extraPoints = [],
  photos,
}) {
  const stateGroup = DISTRICT_GROUPS.find((g) => g.state === state);
  const siblingLinks = (stateGroup?.districts || [])
    .filter((d) => d.slug !== slug)
    .slice(0, 5)
    .map((d) => ({ to: d.slug, label: d.name }));

  return {
    path: slug,
    areaName: `${district}, ${state}`,
    parentCrumb: { label: state, to: statePath },
    eyebrow: `${district}, ${state}`,
    breadcrumb: district,
    seoTitle: seoTitle || `Mobile LED Van Advertising in ${district}, ${state} | Midwalk Advertising`,
    seoDescription:
      seoDescription ||
      `Book Midwalk mobile LED advertising vans and custom promotional roadshow vehicles in ${district}, ${state} for retail launches, store openings, events, and regional campaigns. Call +91 9061 259 745.`,
    h1: `Mobile LED Van Advertising in ${district}, ${state}`,
    intro:
      intro ||
      `Midwalk’s mobile LED advertising vans and custom-branded roadshow vehicles are available for brand launches, showroom openings, events, and multi-day outdoor campaigns in ${district}, ${state}.`,
    heroImage,
    heroAlt: heroAlt || `Midwalk mobile LED advertising van available in ${district}, ${state}`,
    defaultFormat: 'Mobile LED Advertising Van',
    defaultCity: `${district}, ${state}`,
    pointsTitle: `Services in ${district}`,
    points: [
      ...extraPoints,
      {
        title: `Mobile LED advertising vans in ${district}`,
        body: `Compact white outdoor LED display vans built to carry your video commercial and brand message through busy retail areas, markets, and town junctions across ${district}.`,
      },
      {
        title: 'Custom-wrapped promotional roadshow vans',
        body: `Full-body branded promotional vehicles available for extended brand activations, launches, and multi-day roadshows in ${district} and surrounding towns.`,
      },
      {
        title: 'Events, festivals & state-level campaigns',
        body: `Dedicated mobile LED and campaign vehicles supporting inaugurations, cultural events, summits, and election drives across ${state}.`,
      },
      {
        title: 'Direct scheduling & availability',
        body: `Call or WhatsApp +91 9061 259 745 with your preferred dates and locations in ${district} to check van availability and rates.`,
      },
    ].slice(0, 4),
    photos: photos || [
      {
        image: '/instagram/midwalk_van_clean.jpg',
        title: 'Midwalk Mobile LED Van',
        caption: 'Compact daylight-ready outdoor LED advertising van.',
        postUrl: 'https://www.instagram.com/p/DXtBAuAkSD5/',
      },
      {
        image: '/instagram/pizzahut_van.jpg',
        title: 'Custom-Wrapped Roadshow Format',
        caption: 'Full-body branded roadshow van executed by Midwalk.',
        postUrl: 'https://www.instagram.com/reel/Df10h36oZ1V/',
      },
      {
        image: '/instagram/tiara_van.jpg',
        title: 'Brand Campaign LED Van',
        caption: 'Elevated outdoor LED screen paired with lower side branding.',
        postUrl: 'https://www.instagram.com/p/DaCib_mxg-U/',
      },
    ],
    related: [
      { to: statePath, label: state },
      { to: '/mobile-led-vans', label: 'Mobile LED Vans' },
      { to: '/roadshow-vans', label: 'Custom Roadshow Vans' },
      ...siblingLinks,
    ],
  };
}

const DISTRICT_PAGES = {
  '/kozhikode': buildDistrictPage({
    slug: '/kozhikode',
    district: 'Kozhikode (Calicut)',
    state: 'Kerala',
    statePath: '/kerala',
    seoTitle: 'LED Van Advertising & SM Street LED Walls in Kozhikode (Calicut) | Midwalk',
    seoDescription:
      'Midwalk Advertising in Kozhikode (Calicut) — fixed outdoor LED walls at SM Street & Nadakkavu, mobile LED advertising vans, and roadshow vehicles across Calicut & Koyilandi. Call +91 9061 259 745.',
    intro:
      'Based in Kozhikode, Midwalk operates prime fixed outdoor LED walls at SM Street (Mittayi Theruvu) and Nadakkavu alongside mobile LED advertising vans across Calicut and Koyilandi.',
    heroImage: '/instagram/calicut_screens.jpg',
    heroAlt: 'Midwalk Calicut LED wall and mobile LED advertising van in Kozhikode',
    extraPoints: [
      {
        title: 'Fixed LED walls at SM Street & Nadakkavu',
        body: 'Continuous outdoor digital screen presence at two of Kozhikode’s busiest shopping and commercial corridors — SM Street and Nadakkavu.',
      },
    ],
    photos: [
      {
        image: '/instagram/sm_street_wall.jpg',
        title: 'SM Street LED Wall, Kozhikode',
        caption: 'Prime outdoor LED display at SM Street (Mittayi Theruvu), Calicut.',
        postUrl: 'https://www.instagram.com/reel/Dbu7_mQRTgy/',
      },
      {
        image: '/instagram/van_event_2.jpg',
        title: 'HeadX Future 2.0 — Kozhikode',
        caption: 'Midwalk mobile LED van on-site in Kozhikode.',
        postUrl: 'https://www.instagram.com/p/DYBN9sakunw/',
      },
      {
        image: '/instagram/vibrance_roadshow.jpg',
        title: 'Vibrance Salon — Koyilandi Roadshow',
        caption: '3-day Grand Opening mobile LED van roadshow in Koyilandi, Kozhikode.',
        postUrl: 'https://www.instagram.com/p/DYtvPT6RfMP/',
      },
    ],
  }),
  '/kochi': buildDistrictPage({
    slug: '/kochi',
    district: 'Kochi (Ernakulam)',
    state: 'Kerala',
    statePath: '/kerala',
  }),
  '/thrissur': buildDistrictPage({
    slug: '/thrissur',
    district: 'Thrissur',
    state: 'Kerala',
    statePath: '/kerala',
  }),
  '/malappuram': buildDistrictPage({
    slug: '/malappuram',
    district: 'Malappuram',
    state: 'Kerala',
    statePath: '/kerala',
  }),
  '/kannur': buildDistrictPage({
    slug: '/kannur',
    district: 'Kannur',
    state: 'Kerala',
    statePath: '/kerala',
  }),
  '/kottayam': buildDistrictPage({
    slug: '/kottayam',
    district: 'Kottayam',
    state: 'Kerala',
    statePath: '/kerala',
    seoTitle: 'Mobile LED Van & Roadshow Advertising in Kottayam, Kerala | Midwalk',
    seoDescription:
      'Mobile LED advertising vans and custom-wrapped promotional roadshow vehicles in Kottayam, Kerala (including our 1-month Pizza Hut Kottayam roadshow). Call +91 9061 259 745.',
    intro:
      'Midwalk deploys mobile LED display vans and custom-wrapped promotional roadshow vehicles across Kottayam — including our month-long Pizza Hut roadshow campaign.',
    heroImage: '/instagram/pizzahut_van.jpg',
    heroAlt: 'Pizza Hut custom roadshow van executed by Midwalk in Kottayam',
  }),
  '/thiruvananthapuram': buildDistrictPage({
    slug: '/thiruvananthapuram',
    district: 'Thiruvananthapuram',
    state: 'Kerala',
    statePath: '/kerala',
  }),
  '/palakkad': buildDistrictPage({
    slug: '/palakkad',
    district: 'Palakkad',
    state: 'Kerala',
    statePath: '/kerala',
  }),
  '/kollam': buildDistrictPage({
    slug: '/kollam',
    district: 'Kollam',
    state: 'Kerala',
    statePath: '/kerala',
  }),
  '/bengaluru': buildDistrictPage({
    slug: '/bengaluru',
    district: 'Bengaluru',
    state: 'Karnataka',
    statePath: '/karnataka',
  }),
  '/mysuru': buildDistrictPage({
    slug: '/mysuru',
    district: 'Mysuru',
    state: 'Karnataka',
    statePath: '/karnataka',
  }),
  '/mangaluru': buildDistrictPage({
    slug: '/mangaluru',
    district: 'Mangaluru',
    state: 'Karnataka',
    statePath: '/karnataka',
  }),
  '/coimbatore': buildDistrictPage({
    slug: '/coimbatore',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    statePath: '/tamil-nadu',
  }),
  '/chennai': buildDistrictPage({
    slug: '/chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    statePath: '/tamil-nadu',
  }),
  '/madurai': buildDistrictPage({
    slug: '/madurai',
    district: 'Madurai',
    state: 'Tamil Nadu',
    statePath: '/tamil-nadu',
  }),
};

export const SEO_PAGES = {
  '/mobile-led-vans': {
    path: '/mobile-led-vans',
    areaName: 'Kerala, Karnataka, Tamil Nadu',
    eyebrow: 'Mobile LED Vans',
    breadcrumb: 'Mobile LED Vans',
    seoTitle: 'Mobile LED Advertising Vans in Kerala, Karnataka & Tamil Nadu | Midwalk',
    seoDescription:
      'Book compact mobile LED advertising vans across Kerala, Karnataka, and Tamil Nadu for store openings, brand launches, festivals, and town-to-town roadshows. Call +91 9061 259 745.',
    h1: 'Mobile LED Advertising Vans Across Kerala, Karnataka & Tamil Nadu',
    intro:
      'Compact, city-ready white outdoor LED display vans built to take your video and brand message directly through busy commercial streets, markets, town junctions, and launch venues.',
    heroImage: '/instagram/midwalk_van_clean.jpg',
    heroAlt: 'Midwalk Mobile LED Advertising Van',
    defaultFormat: 'Mobile LED Advertising Van',
    defaultCity: 'Kerala / Karnataka / Tamil Nadu',
    pointsTitle: 'Where mobile LED vans work best',
    points: [
      {
        title: 'Compact city-friendly mini-trucks',
        body: 'Built on agile mini-truck platforms so the vehicle can navigate busy commercial roads, market pockets, and town centers with ease.',
      },
      {
        title: 'Elevated outdoor LED screen + lower branding panel',
        body: 'High-visibility elevated LED display paired with a clean lower side panel for co-branding, offers, and QR codes.',
      },
      {
        title: 'Store openings, launches & regional campaigns',
        body: 'Proven across retail grand openings (such as Vibrance Salon in Koyilandi), hospitality brands (Tiara by MPS), business summits (HeadX Future 2.0), and regional drives.',
      },
      {
        title: 'Available across three southern states',
        body: 'Mobile LED vans deploy across Kerala, Karnataka, and Tamil Nadu for single-town runs or multi-district routes.',
      },
    ],
    photos: [
      {
        image: '/instagram/van_event_2.jpg',
        title: 'HeadX Future 2.0 — On-Site LED Van',
        caption: 'Midwalk mobile LED van running in daylight.',
        postUrl: 'https://www.instagram.com/p/DYBN9sakunw/',
      },
      {
        image: '/instagram/tiara_van.jpg',
        title: 'Tiara by MPS Campaign',
        caption: 'Mobile LED van campaign for Tiara by MPS.',
        postUrl: 'https://www.instagram.com/p/DaCib_mxg-U/',
      },
      {
        image: '/instagram/vibrance_roadshow.jpg',
        title: 'Vibrance Salon — Koyilandi',
        caption: '3-day Grand Opening mobile LED van roadshow in Koyilandi.',
        postUrl: 'https://www.instagram.com/p/DYtvPT6RfMP/',
      },
    ],
    related: [
      { to: '/led-walls-kozhikode', label: 'SM Street & Nadakkavu LED Walls' },
      { to: '/roadshow-vans', label: 'Custom Roadshow Vans' },
      { to: '/kozhikode', label: 'Kozhikode' },
      { to: '/kochi', label: 'Kochi' },
      { to: '/bengaluru', label: 'Bengaluru' },
      { to: '/coimbatore', label: 'Coimbatore' },
    ],
  },

  '/led-walls-kozhikode': {
    path: '/led-walls-kozhikode',
    areaName: 'Kozhikode, Kerala',
    eyebrow: 'Kozhikode',
    breadcrumb: 'LED Walls Kozhikode',
    seoTitle: 'Outdoor LED Walls at SM Street & Nadakkavu, Kozhikode | Midwalk Advertising',
    seoDescription:
      'Advertise on Midwalk’s prime fixed outdoor LED walls at SM Street (Mittayi Theruvu) and Nadakkavu in Kozhikode (Calicut). High-footfall digital billboard visibility. Call +91 9061 259 745.',
    h1: 'Fixed Outdoor LED Walls at SM Street & Nadakkavu, Kozhikode',
    intro:
      'Put your brand in front of everyday shoppers and commuters on Midwalk’s fixed outdoor LED screens at two of Kozhikode’s highest-footfall locations — SM Street and Nadakkavu.',
    heroImage: '/instagram/sm_street_wall.jpg',
    heroAlt: 'Midwalk Outdoor LED Wall at SM Street, Kozhikode',
    defaultFormat: 'Fixed LED Wall — SM Street / Nadakkavu',
    defaultCity: 'Kozhikode (SM Street / Nadakkavu)',
    pointsTitle: 'Fixed LED screen locations in Calicut',
    points: [
      {
        title: 'SM Street (Mittayi Theruvu)',
        body: 'Known as the heart of Kozhikode — continuous pedestrian shoppers, families, and visitors walking directly beneath the screen.',
      },
      {
        title: 'Nadakkavu, Kozhikode',
        body: 'Major commercial and commuter corridor in Kozhikode capturing daily vehicular and local retail traffic.',
      },
      {
        title: 'Combine fixed screens with mobile LED vans',
        body: 'Pair steady everyday visibility on Calicut’s fixed LED walls with mobile LED van runs covering nearby towns and wider Kerala routes.',
      },
      {
        title: 'Direct slot enquiries',
        body: 'Call or WhatsApp +91 9061 259 745 with your preferred dates to check current screen slot availability.',
      },
    ],
    photos: [
      {
        image: '/instagram/sm_street_wall.jpg',
        title: 'SM Street — Evening Crowd',
        caption: 'Prime outdoor LED display above SM Street in Kozhikode.',
        postUrl: 'https://www.instagram.com/reel/Dbu7_mQRTgy/',
      },
      {
        image: '/instagram/calicut_screens.jpg',
        title: 'Calicut Fixed LED Wall & Mobile Van',
        caption: 'Building-mounted Calicut LED wall alongside a Midwalk mobile LED van.',
        postUrl: 'https://www.instagram.com/reel/DY5LtfNBGQe/',
      },
      {
        image: '/instagram/sm_street_cover.jpg',
        title: 'Heart of Kozhikode — SM Street',
        caption: 'SM Street outdoor digital screen campaign showcase.',
        postUrl: 'https://www.instagram.com/p/DcxeGzkEWR_/',
      },
    ],
    related: [
      { to: '/kozhikode', label: 'Kozhikode' },
      { to: '/mobile-led-vans', label: 'Mobile LED Advertising Vans' },
      { to: '/roadshow-vans', label: 'Custom Roadshow Vans' },
      { to: '/kerala', label: 'Kerala' },
    ],
  },

  '/roadshow-vans': {
    path: '/roadshow-vans',
    areaName: 'Kerala, Karnataka, Tamil Nadu',
    eyebrow: 'Roadshows & Events',
    breadcrumb: 'Roadshow Vans',
    seoTitle: 'Custom Promotional Roadshow & Election Campaign Vans | Midwalk Advertising',
    seoDescription:
      'Custom-wrapped promotional roadshow vans, grand opening vehicles, festival activations, and state-level election campaign vans across Kerala, Karnataka, and Tamil Nadu. Call +91 9061 259 745.',
    h1: 'Custom Promotional Roadshow Vans, Events & Election Campaigns',
    intro:
      'Full-body wrapped promotional vehicles, rooftop displays, and mobile LED roadshow setups built for extended brand activations, grand openings, cultural festivals, and state-level election campaigns.',
    heroImage: '/instagram/pizzahut_van.jpg',
    heroAlt: 'Pizza Hut Custom-Wrapped Promotional Roadshow Van in Kottayam by Midwalk',
    defaultFormat: 'Custom-Wrapped Roadshow Van',
    defaultCity: 'Kerala / Karnataka / Tamil Nadu',
    pointsTitle: 'Roadshow & activation formats',
    points: [
      {
        title: 'Full-body custom-wrapped roadshow vehicles',
        body: 'Dedicated vehicles wrapped completely in your campaign artwork and rooftop display — as executed for Pizza Hut’s month-long roadshow in Kottayam.',
      },
      {
        title: 'Grand openings & multi-day town drives',
        body: 'Targeted 3-day and multi-day town roadshows built around store openings, launches, and local promotions.',
      },
      {
        title: 'Festivals & business summits',
        body: 'On-site mobile LED presence and event partnerships, including KLF 2026 and HeadX Future 2.0 (HiLITE Group).',
      },
      {
        title: 'State-level election campaigns',
        body: 'Dedicated election campaign vehicles available for state-level and multi-constituency outreach.',
      },
    ],
    photos: [
      {
        image: '/instagram/pizzahut_van.jpg',
        title: 'Pizza Hut — Kottayam Roadshow',
        caption: 'Custom-wrapped roadshow van for Pizza Hut’s ₹99 4-Course Meal campaign.',
        postUrl: 'https://www.instagram.com/reel/Df10h36oZ1V/',
      },
      {
        image: '/instagram/vibrance_roadshow.jpg',
        title: 'Vibrance Salon — 3-Day Koyilandi Roadshow',
        caption: 'Grand opening roadshow campaign in Koyilandi.',
        postUrl: 'https://www.instagram.com/p/DYtvPT6RfMP/',
      },
      {
        image: '/instagram/hilite_award.jpg',
        title: 'HeadX Future 2.0 — Event Partnership',
        caption: 'Midwalk Ads recognized as official sponsor at HeadX Future 2.0.',
        postUrl: 'https://www.instagram.com/p/DYJnKfXEpcx/',
      },
    ],
    related: [
      { to: '/mobile-led-vans', label: 'Mobile LED Advertising Vans' },
      { to: '/led-walls-kozhikode', label: 'SM Street & Nadakkavu LED Walls' },
      { to: '/kottayam', label: 'Kottayam' },
      { to: '/kerala', label: 'Kerala' },
    ],
  },

  '/kerala': {
    path: '/kerala',
    areaName: 'Kerala',
    eyebrow: 'Kerala',
    breadcrumb: 'Kerala',
    seoTitle: 'LED Van Advertising & Outdoor LED Walls in Kerala | Midwalk Advertising',
    seoDescription:
      'Mobile LED advertising vans across Kerala districts (Kozhikode, Kochi, Thrissur, Malappuram, Kannur, Kottayam, Trivandrum, Palakkad, Kollam) plus SM Street & Nadakkavu LED walls. Call +91 9061 259 745.',
    h1: 'Mobile LED Van Advertising & LED Walls in Kerala',
    intro:
      'Headquartered in Kozhikode, Midwalk operates fixed outdoor LED walls at SM Street and Nadakkavu alongside mobile LED advertising vans and custom roadshow vehicles across Kerala.',
    heroImage: '/instagram/calicut_screens.jpg',
    heroAlt: 'Midwalk Outdoor LED Wall and Mobile LED Van in Kerala',
    defaultFormat: 'Mobile LED Advertising Van',
    defaultCity: 'Kerala',
    districtsList: DISTRICT_GROUPS[0].districts,
    pointsTitle: 'Outdoor advertising options across Kerala',
    points: [
      {
        title: 'Kozhikode (Calicut) — Fixed LED Walls & Vans',
        body: 'Fixed digital LED walls at SM Street (Mittayi Theruvu) and Nadakkavu plus mobile LED van routes across the city.',
      },
      {
        title: 'Town-level roadshows (Koyilandi, Kottayam & more)',
        body: 'Recent deployments include Vibrance Salon’s 3-day Koyilandi roadshow and Pizza Hut’s month-long Kottayam roadshow.',
      },
      {
        title: 'Pan-Kerala & state-level deployments',
        body: 'Coordinated mobile LED van and election campaign vehicle coverage across Kerala districts.',
      },
      {
        title: 'Trusted by national & Kerala brands',
        body: 'Campaign highlights include Pizza Hut, Toyota, Kia Motors, ESAF Bank, KLF 2026, HeadX Future 2.0, Haritham, and Shyam Metalics.',
      },
    ],
    photos: [
      {
        image: '/instagram/sm_street_wall.jpg',
        title: 'SM Street LED Wall, Kozhikode',
        caption: 'Prime fixed screen above SM Street in Calicut.',
        postUrl: 'https://www.instagram.com/reel/Dbu7_mQRTgy/',
      },
      {
        image: '/instagram/pizzahut_van.jpg',
        title: 'Kottayam Roadshow — Pizza Hut',
        caption: 'Custom roadshow van operating in Kottayam, Kerala.',
        postUrl: 'https://www.instagram.com/reel/Df10h36oZ1V/',
      },
      {
        image: '/instagram/van_event_2.jpg',
        title: 'Kozhikode Mobile LED Van',
        caption: 'Midwalk mobile LED van on-site at HeadX Future 2.0.',
        postUrl: 'https://www.instagram.com/p/DYBN9sakunw/',
      },
    ],
    related: [
      { to: '/led-walls-kozhikode', label: 'SM Street & Nadakkavu LED Walls' },
      { to: '/mobile-led-vans', label: 'Mobile LED Vans' },
      { to: '/karnataka', label: 'Karnataka' },
      { to: '/tamil-nadu', label: 'Tamil Nadu' },
    ],
  },

  '/karnataka': {
    path: '/karnataka',
    areaName: 'Karnataka',
    eyebrow: 'Karnataka',
    breadcrumb: 'Karnataka',
    seoTitle: 'Mobile LED Advertising Vans & Roadshow Vehicles in Karnataka | Midwalk',
    seoDescription:
      'Book Midwalk mobile LED advertising vans and custom promotional roadshow vehicles across Karnataka (Bengaluru, Mysuru, Mangaluru & more). Call +91 9061 259 745.',
    h1: 'Mobile LED Advertising Vans & Roadshow Campaigns in Karnataka',
    intro:
      'Midwalk’s mobile LED display vans and custom-wrapped promotional roadshow vehicles are available for brand launches, showroom openings, and multi-day outdoor campaigns across Karnataka.',
    heroImage: '/instagram/midwalk_van_clean.jpg',
    heroAlt: 'Midwalk Mobile LED Advertising Van available across Karnataka',
    defaultFormat: 'Mobile LED Advertising Van',
    defaultCity: 'Karnataka',
    districtsList: DISTRICT_GROUPS[1].districts,
    pointsTitle: 'What you can book in Karnataka',
    points: [
      {
        title: 'Mobile LED advertising vans',
        body: 'Compact outdoor LED display vans suited for commercial streets, retail zones, and high-traffic junctions across Karnataka.',
      },
      {
        title: 'Custom-wrapped roadshow vehicles',
        body: 'Full-body branded vehicles built for multi-week regional promotions, launches, and activations.',
      },
      {
        title: 'Multi-state South India campaigns',
        body: 'Run coordinated routes seamlessly across Karnataka, Kerala, and Tamil Nadu through a single booking desk.',
      },
      {
        title: 'Direct scheduling & quotes',
        body: 'Call or WhatsApp +91 9061 259 745 with your target cities and campaign dates to confirm van availability.',
      },
    ],
    photos: [
      {
        image: '/instagram/midwalk_van_clean.jpg',
        title: 'Midwalk Mobile LED Van',
        caption: 'Compact white outdoor LED display van.',
        postUrl: 'https://www.instagram.com/p/DXtBAuAkSD5/',
      },
      {
        image: '/instagram/tiara_van.jpg',
        title: 'Branded LED Van Campaign',
        caption: 'Mobile LED screen + side branding panel.',
        postUrl: 'https://www.instagram.com/p/DaCib_mxg-U/',
      },
      {
        image: '/instagram/pizzahut_van.jpg',
        title: 'Custom-Wrapped Roadshow Format',
        caption: 'Full-body promotional wrap for extended brand roadshows.',
        postUrl: 'https://www.instagram.com/reel/Df10h36oZ1V/',
      },
    ],
    related: [
      { to: '/mobile-led-vans', label: 'Mobile LED Vans' },
      { to: '/roadshow-vans', label: 'Custom Roadshow Vans' },
      { to: '/kerala', label: 'Kerala' },
      { to: '/tamil-nadu', label: 'Tamil Nadu' },
    ],
  },

  '/tamil-nadu': {
    path: '/tamil-nadu',
    areaName: 'Tamil Nadu',
    eyebrow: 'Tamil Nadu',
    breadcrumb: 'Tamil Nadu',
    seoTitle: 'Mobile LED Advertising Vans & Roadshow Campaigns in Tamil Nadu | Midwalk',
    seoDescription:
      'Book Midwalk mobile LED advertising vans and custom promotional roadshow vehicles across Tamil Nadu (Coimbatore, Chennai, Madurai & more). Call +91 9061 259 745.',
    h1: 'Mobile LED Advertising Vans & Roadshow Campaigns in Tamil Nadu',
    intro:
      'Midwalk’s mobile LED display vans and custom promotional roadshow vehicles are available across Tamil Nadu for showroom openings, brand activations, events, and regional outdoor campaigns.',
    heroImage: '/instagram/midwalk_van_clean.jpg',
    heroAlt: 'Midwalk Mobile LED Advertising Van available across Tamil Nadu',
    defaultFormat: 'Mobile LED Advertising Van',
    defaultCity: 'Tamil Nadu',
    districtsList: DISTRICT_GROUPS[2].districts,
    pointsTitle: 'What you can book in Tamil Nadu',
    points: [
      {
        title: 'Mobile LED display vans',
        body: 'Agile outdoor LED vans engineered for busy commercial roads, market centers, and retail launch zones across Tamil Nadu.',
      },
      {
        title: 'Custom-wrapped promotional roadshow vans',
        body: 'Full-body client-branded roadshow vehicles for multi-day and multi-week regional brand pushes.',
      },
      {
        title: 'Single-point South India coordination',
        body: 'Combine Tamil Nadu routes with Kerala and Karnataka campaigns without managing separate regional vendors.',
      },
      {
        title: 'Direct scheduling & quotes',
        body: 'Call or WhatsApp +91 9061 259 745 with your target towns and dates to check van availability.',
      },
    ],
    photos: [
      {
        image: '/instagram/midwalk_van_clean.jpg',
        title: 'Midwalk Mobile LED Van',
        caption: 'Compact white outdoor LED advertising van.',
        postUrl: 'https://www.instagram.com/p/DXtBAuAkSD5/',
      },
      {
        image: '/instagram/pizzahut_van.jpg',
        title: 'Promotional Roadshow Van',
        caption: 'Custom full-body wrapped promotional vehicle.',
        postUrl: 'https://www.instagram.com/reel/Df10h36oZ1V/',
      },
      {
        image: '/instagram/tiara_van.jpg',
        title: 'Brand Launch LED Van',
        caption: 'Elevated outdoor LED screen with lower brand panel.',
        postUrl: 'https://www.instagram.com/p/DaCib_mxg-U/',
      },
    ],
    related: [
      { to: '/mobile-led-vans', label: 'Mobile LED Vans' },
      { to: '/roadshow-vans', label: 'Custom Roadshow Vans' },
      { to: '/kerala', label: 'Kerala' },
      { to: '/karnataka', label: 'Karnataka' },
    ],
  },

  ...DISTRICT_PAGES,
};
