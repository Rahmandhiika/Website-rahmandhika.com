import type { Project } from "./types";

// Project summaries are shared with the portfolio slides in Figma.
const cashierScreen = {
  "src": "/work/cashier-system/screen.webp",
  "width": 1187,
  "height": 800,
  "alt": "The sales screen of the cashier system, recreated with made-up data",
  "caption": "Recreated with made-up data to protect the client"
};

export const projects: Project[] = [
  {
    "slug": "stride",
    "title": "Stride",
    "subtitle": "Group ride companion app",
    "oneLiner": "When group motorcycle riders get split up and lose signal, nobody can regroup. Stride keeps them on route and talking.",
    "story": "I led the UI and design system in a team of six. Our team interviewed eight people during research and spoke with two more at a BSD Bikers ride. We tested Stride on a 172 km group ride and released it on the App Store.",
    "appStoreUrl": "https://apps.apple.com/id/app/stride-touring-app/id6835531980",
    "chips": {
      "role": "Lead Product Designer",
      "period": "Sep 2026 – now",
      "tools": [
        "Figma"
      ]
    },
    "stats": [
      {
        "value": "10",
        "label": "People interviewed"
      },
      {
        "value": "172 km",
        "label": "Real tour test"
      },
      {
        "value": "Live",
        "label": "On the App Store"
      }
    ],
    "footerLeft": "Product Design",
    "footerRight": "Apple Developer Academy",
    "accent": "blue",
    "cover": {
      "src": "/work/stride/tour-details.webp",
      "width": 402,
      "height": 874,
      "alt": "Stride tour details screen with the group's riders and their roles"
    },
    "gallery": [
      {
        "src": "/work/stride/off-route.webp",
      "width": 402,
      "height": 874,
        "alt": "Stride map warning that a rider is off route",
        "caption": "Off-route alert"
      },
      {
        "src": "/work/stride/anyer.webp",
      "width": 1200,
      "height": 2133,
        "alt": "The Stride team on a test ride to Anyer",
        "caption": "Test ride to Anyer"
      }
    ],
    "featured": true,
    "order": 1
  },
  {
    "slug": "chaingo",
    "title": "Chain-Go",
    "subtitle": "Fruit delivery monitoring",
    "oneLiner": "Fruit distributors only find spoiled mangoes when the truck arrives. Chain-Go shows which crate to check on the road.",
    "story": "Our partner, a fruit distributor, only learned a mango shipment had gone bad once it reached the store. In about 20 days, our team of six built sensors for the truck, a Mac dashboard and an iPhone app. I designed the macOS dashboard, designed and assembled the two IoT units, and helped build reusable SwiftUI components.",
    "chips": {
      "role": "Product Designer · macOS & IoT",
      "period": "Jul – Aug 2026",
      "tools": [
        "Figma",
        "SwiftUI",
        "ESP32"
      ]
    },
    "stats": [
      {
        "value": "3 → 1",
        "label": "Readings into days left"
      },
      {
        "value": "2",
        "label": "IoT units I built"
      },
      {
        "value": "Live",
        "label": "Demo for the distributor"
      }
    ],
    "footerLeft": "Product Design",
    "footerRight": "Apple Developer Academy",
    "accent": "green",
    "cover": {
      "src": "/work/chaingo/shipment.webp",
      "width": 1512,
      "height": 1534,
      "alt": "Chain-Go shipment detail with crates labelled by ripeness and days left: 13, 5 and 3 days, the last in red as overripe",
      "caption": "Shipment detail: every crate shows days left and a ripeness label"
    },
    "gallery": [
      {
        "src": "/work/chaingo/home.webp",
        "width": 1512,
        "height": 982,
        "alt": "Revised Chain-Go home screen leading with the crate that runs out first, 13 days left, its cause, and a button to open its truck"
      }
    ],
    "featured": true,
    "order": 4
  },
  {
    "slug": "meander",
    "title": "Meander",
    "subtitle": "Quests for city explorers",
    "oneLiner": "Urban walkers struggle to find unfamiliar places and local events because information is scattered across apps.",
    "story": "I led design for Meander, an iPhone prototype for discovering local places and community events on foot. I interviewed seven people, divided the design work, and coached two teammates in Figma. I proposed cutting the route from six quests to three and arranged the photo-strip reward layout using a teammate’s artwork.",
    "chips": {
      "role": "Design Lead",
      "period": "Jun – Jul 2026",
      "tools": [
        "Figma"
      ]
    },
    "stats": [
      {
        "value": "7",
        "label": "People I interviewed"
      },
      {
        "value": "6 → 3",
        "label": "Quests on the revised route"
      },
      {
        "value": "3",
        "label": "Feedback-driven revisions"
      }
    ],
    "footerLeft": "Product Design",
    "footerRight": "Apple Developer Academy",
    "accent": "blue",
    "cover": {
      "src": "/work/meander/screens.webp",
      "width": 1600,
      "height": 1050,
      "alt": "Three Meander screens: nearby events, a quest, and an event detail"
    },
    "gallery": [
      {
        "src": "/work/meander/feedback.webp",
      "width": 1600,
      "height": 900,
        "alt": "Meander at The Breeze BSD, with six quest cards on the left and three quests with location photos on the right",
        "caption": "The Breeze BSD route before and after testing"
      }
    ],
    "featured": true,
    "order": 3
  },
  {
    "slug": "badminkuy",
    "title": "BadminKuy",
    "subtitle": "Hands-free badminton scoring",
    "oneLiner": "Novice doubles players lose the score mid-game and argue over it. One iPhone tracks it from hand signs.",
    "story": "Team challenge: I was project manager and designer in a team of six. We interviewed 7 players, tested two concepts with 8, and dropped a two-iPhone setup for one iPhone that reads hand signs. Tech challenge, solo: I built a SwiftUI screen that shows who serves next and from which side.",
    "chips": {
      "role": "Team PM & Designer · Solo SwiftUI",
      "period": "Apr – May 2026",
      "tools": [
        "SwiftUI",
        "Vision"
      ]
    },
    "stats": [
      {
        "value": "7",
        "label": "Players interviewed"
      },
      {
        "value": "8",
        "label": "Players in concept tests"
      },
      {
        "value": "2 → 1",
        "label": "iPhones after testing"
      }
    ],
    "footerLeft": "Product Design",
    "footerRight": "Apple Developer Academy",
    "accent": "blue",
    "cover": {
      "src": "/work/badminkuy/hand-signs.webp",
      "width": 1600,
      "height": 736,
      "alt": "BadminKuy screen assigning a hand sign to each team"
    },
    "gallery": [
      {
        "src": "/work/badminkuy/before-after.webp",
      "width": 1600,
      "height": 900,
        "alt": "Concept testing slide comparing the two-iPhone idea with the one-iPhone hand-sign idea",
        "caption": "Concept testing: before vs after"
      }
    ],
    "featured": false,
    "order": 9
  },
  {
    "slug": "restme",
    "title": "RestMe",
    "subtitle": "Pixel-art cooking game",
    "oneLiner": "I had a full game concept but no game development foundation to turn it into something playable.",
    "story": "For the Academy’s 10-day Foundation Challenge, I cut my restaurant-creature concept down to one feeding loop and built it solo in SwiftUI and SpriteKit. Halfway through, review feedback pointed out it was all taps, so I studied SpriteKit touch handling and made serving a drag.",
    "chips": {
      "role": "Solo: design + build",
      "period": "Aug – Sep 2026",
      "tools": [
        "SwiftUI",
        "SpriteKit"
      ]
    },
    "stats": [
      {
        "value": "1",
        "label": "Complete loop, order to reaction"
      },
      {
        "value": "3",
        "label": "Grades the creature reacts to"
      },
      {
        "value": "12",
        "label": "Game logic checks passing"
      }
    ],
    "footerLeft": "Game Design",
    "footerRight": "Apple Developer Academy",
    "accent": "yellow",
    "cover": {
      "src": "/work/restme/ipad-order.webp",
      "width": 1400,
      "height": 987,
      "alt": "RestMe on an iPad: a pixel-art fire creature orders a burger above the kitchen counter with ingredients, a pan and a serving plate",
      "caption": "A hungry creature, one order and a timer"
    },
    "gallery": [],
    "featured": false,
    "order": 6
  },
  {
    "slug": "trivoi",
    "title": "TriVoi",
    "subtitle": "Voice + karaoke prototype",
    "oneLiner": "Challenge teams split my Academy mentoring group apart, and we had nothing that kept our voices together.",
    "story": "I drew our mentoring group as pixel-art characters in Aseprite, designed the screens and built the app in SwiftUI and SpriteKit. Gemini made the reference images I traced, AI helped me translate my Java logic into Swift, and my mentor challenged me to add recording and karaoke.",
    "chips": {
      "role": "Solo designer & prototype developer",
      "period": "Mar – Apr 2026",
      "tools": [
        "Aseprite",
        "Swift"
      ]
    },
    "stats": [
      {
        "value": "7",
        "label": "Group members drawn"
      },
      {
        "value": "2",
        "label": "Recording modes"
      },
      {
        "value": "1",
        "label": "Shared choir track"
      }
    ],
    "footerLeft": "UI/UX Design",
    "footerRight": "Apple Developer Academy",
    "accent": "yellow",
    "cover": {
      "src": "/work/trivoi/character-lineup.webp",
      "width": 752,
      "height": 330,
      "alt": "Four pixel-art TriVoi characters standing on their bases",
      "caption": "Four characters inspired by the mentoring group"
    },
    "gallery": [
      {
        "src": "/work/trivoi/idle-frames.webp",
      "width": 1600,
      "height": 467,
        "alt": "Frame-by-frame idle animation of Dika's pixel-art character",
        "caption": "Idle animation, frame by frame"
      }
    ],
    "featured": false,
    "order": 10
  },
  {
    "slug": "cashier-system",
    "title": "Cashier System",
    "subtitle": "Retail client · Interactive case study",
    "oneLiner": "A grocery owner couldn’t trust sales and stock figures because the cashier tracked both on paper.",
    "story": "I designed the UI, built the front end, and tested the sales flow with the cashier at the counter. After launch, I took over back-end fixes, testing and releases.",
    "chips": {
      "role": "Design + Full-stack",
      "period": "Jul 2026 – now",
      "tools": [
        "Next.js",
        "TypeScript"
      ]
    },
    "stats": [
      {
        "value": "2",
        "label": "Stores using it"
      },
      {
        "value": "2,900+",
        "label": "Sales line items"
      },
      {
        "value": "Live",
        "label": "Since Sep 2026"
      }
    ],
    "footerLeft": "Client Work",
    "footerRight": "Paid contract · 2026",
    "accent": "yellow",
    // Same object for cover and hero, so the page's generic "Project visuals" block stays empty:
    // the system diagram lives inside CashierSystemCaseStudy instead.
    "cover": cashierScreen,
    "gallery": [cashierScreen],
    "featured": true,
    "order": 2
  },
  {
    "slug": "mazdu",
    "title": "MazDu",
    "subtitle": "Two-phone maze duel",
    "oneLiner": "Friends side by side often need internet or a server to duel on phones, so a quick game never starts.",
    "story": "In MazDu, two players race through a maze on iPhones that connect directly, so the duel works with no internet or server. I built it alone in about a week for Very Disco Game Jam vol. 3 (theme COMPACT) at Apple Developer Academy, while also working on Stride, and ran the booth by myself at the offline showcase on 26 Sep 2026.",
    "chips": {
      "role": "Solo: design + code",
      "period": "Sep 2026",
      "tools": [
        "SwiftUI",
        "Multipeer"
      ]
    },
    "stats": [
      {
        "value": "0",
        "label": "Servers or internet needed"
      },
      {
        "value": "4",
        "label": "Written judge reviews"
      },
      {
        "value": "Public",
        "label": "TestFlight beta"
      }
    ],
    "footerLeft": "Personal Project",
    "footerRight": "Very Disco Game Jam vol. 3 · Sep 2026",
    "accent": "orange",
    "cover": {
      "src": "/work/mazdu/duel.webp",
      "width": 1000,
      "height": 1778,
      "alt": "Two people playing MazDu against each other on two iPhones"
    },
    "gallery": [
      {
        "src": "/work/mazdu/title.webp",
        "width": 610,
        "height": 1267,
        "alt": "MazDu title screen in an iPhone, styled like a handheld console",
        "caption": "Title screen"
      },
      {
        "src": "/work/mazdu/gameplay.webp",
        "width": 610,
        "height": 1268,
        "alt": "A MazDu player moving through the maze on an iPhone, with the timer and enemy indicator",
        "caption": "In the maze"
      }
    ],
    "featured": false,
    "order": 5
  },
  {
    "slug": "gym-front-desk",
    "title": "Gym Front Desk",
    "subtitle": "Client project · Live",
    "oneLiner": "Gym reception staff juggle arrivals and membership checks, making it harder to keep the front desk moving.",
    "story": "I visited the gym to learn how reception staff work across two shifts, designed the flows in Figma, and built the front end. I also shipped back-end changes for QR check-in and purchasing. Dimas built the initial back end, database and core data logic.",
    "chips": {
      "role": "Design + Full-stack",
      "period": "Oct 2026 to present",
      "tools": [
        "Figma",
        "Next.js",
        "TypeScript"
      ]
    },
    "stats": [
      { "value": "Live", "label": "Since 1 Dec 2026" },
      { "value": "2", "label": "Ways to look up a member" },
      { "value": "1", "label": "Page to register and review" }
    ],
    "footerLeft": "Client Work",
    "footerRight": "Paid contract · 2026",
    "accent": "blue",
    "cover": {
      "src": "/work/gym-front-desk/cover.webp",
      "width": 1600,
      "height": 1200,
      "alt": "Illustration of the front desk screen with scan or search, member status and a check-in confirmation",
      "caption": "Reconstructed check-in screen with sample data."
    },
    "gallery": [],
    "featured": false,
    "order": 7
  },
  {
    "slug": "k3mart",
    "title": "K3Mart",
    "subtitle": "Bootcamp design prototype",
    "oneLiner": "K3Mart shoppers looking for Korean groceries had no dedicated mobile app for ordering and tracking their purchases in 2024.",
    "story": "I designed wireframes, high-fidelity screens and interactions for K3Mart across web and mobile, including browsing, cart, checkout and order tracking. Our three-person team researched the brand and put together the design proposal for a Coding Studio Bootcamp mentor review.",
    "chips": {
      "role": "UI/UX Designer",
      "period": "2024",
      "tools": [
        "Figma"
      ]
    },
    "stats": [
      { "value": "4", "label": "Shopping flows designed" },
      { "value": "2", "label": "Formats: web and mobile" },
      { "value": "Reviewed", "label": "By a bootcamp mentor" }
    ],
    "footerLeft": "UI/UX Design",
    "footerRight": "Coding Studio Bootcamp",
    "accent": "green",
    "cover": {
      "src": "/work/k3mart/shopping-flow.webp",
      "width": 1600,
      "height": 1200,
      "alt": "Three K3Mart iPhone screens: a coffee product page, the delivery cart with the order total, and the order history with delivery statuses",
      "caption": "From product to cart to order history in the Figma prototype."
    },
    "gallery": [],
    "featured": false,
    "order": 8
  },
  {
    "slug": "mentoring",
    "title": "Mentoring",
    "subtitle": "Teaching back-end at BNCC",
    "oneLiner": "First-time back-end learners at BNCC had to put a working website online to graduate. All 36 did.",
    "story": "For two batches at BNCC, BINUS's computer club, I taught Laravel back-end development to 36 learners, most of them new to back end. I wrote the brief for Toko Meksiko, an inventory and ordering website, and built it myself in 3 days. It became Batch 36's official final project. Every learner deployed a website to graduate.",
    "chips": {
      "role": "Back-End Mentor",
      "period": "Sep 2024 – Apr 2026",
      "tools": [
        "Laravel",
        "REST APIs"
      ]
    },
    "stats": [
      {
        "value": "36",
        "label": "Learners"
      },
      {
        "value": "5",
        "label": "Classes"
      },
      {
        "value": "100%",
        "label": "Deployed a website"
      }
    ],
    "footerLeft": "Teaching",
    "footerRight": "BNCC · BINUS University",
    "accent": "blue",
    "cover": {
      "src": "/work/mentoring/toko-meksiko.webp",
      "width": 813,
      "height": 412,
      "alt": "Toko Meksiko admin product list showing a photo, name, category, price and stock for each item, with edit and delete actions",
      "caption": "The admin product list in Toko Meksiko, the reference build for the brief I wrote."
    },
    "gallery": [],
    "featured": false,
    "compact": true,
    "order": 11
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
