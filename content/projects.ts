import type { Project } from "./types";

// Project summaries are shared with the portfolio slides in Figma.
export const projects: Project[] = [
  {
    "slug": "stride",
    "title": "Stride",
    "subtitle": "Group ride companion app",
    "oneLiner": "On a group motorcycle tour, riders get split up and lose signal.",
    "story": "On a group motorcycle tour, riders can get split up and lose signal. Stride helps riders stay together and talk offline. I led the UI and design system. Our team interviewed eight people during research and spoke with two more during a field test on a group ride.",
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
        "value": "6",
        "label": "Team members"
      },
      {
        "value": "1",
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
    "title": "ChainGO",
    "subtitle": "Fruit delivery monitoring",
    "oneLiner": "Fruit often spoils on the way to the store, and nobody finds out until it arrives.",
    "story": "ChainGO uses sensors to monitor fruit in transit and shows temperature, humidity, and ripeness on a Mac dashboard. Our six-person team built it in 20 days. I designed the dashboard and helped build reusable SwiftUI components.",
    "chips": {
      "role": "Designer + SwiftUI",
      "period": "Jul – Aug 2026",
      "tools": [
        "SwiftUI",
        "Swift Charts",
        "MapKit"
      ]
    },
    "stats": [
      {
        "value": "6",
        "label": "Team members"
      },
      {
        "value": "20",
        "label": "Days"
      },
      {
        "value": "3",
        "label": "Live sensors"
      }
    ],
    "footerLeft": "Product Design",
    "footerRight": "Apple Developer Academy",
    "accent": "green",
    "cover": {
      "src": "/work/chaingo/dashboard.webp",
      "width": 1512,
      "height": 982,
      "alt": "ChainGO Mac dashboard showing days until the fruit spoils"
    },
    "gallery": [
      {
        "src": "/work/chaingo/truck-detail.webp",
      "width": 1512,
      "height": 1534,
        "alt": "ChainGO truck detail with crate list, map, and sensor readings",
        "caption": "Truck detail"
      },
      {
        "src": "/work/chaingo/mascot.webp",
      "width": 800,
      "height": 805,
        "alt": "ChainGO mango mascot sitting on a crate",
        "caption": "Mascot sticker"
      }
    ],
    "featured": true,
    "order": 3
  },
  {
    "slug": "meander",
    "title": "Meander",
    "subtitle": "Quests for city explorers",
    "oneLiner": "A city exploration app: quests lead you to hidden spots and local community events, so a walk becomes more than a trip to one place.",
    "story": "A city exploration app: quests lead you to hidden spots and local community events, so a walk becomes more than a trip to one place. Our new 6-person team got an open theme, urban lifestyle. I was the design lead: I split the design work and guided teammates new to design. We ran 2 days of street interviews, and user testing led to 3 rounds of redesign, like cutting quests from 6 to 3.",
    "chips": {
      "role": "Design Lead",
      "period": "Jun – Jul 2026",
      "tools": [
        "Figma"
      ]
    },
    "stats": [
      {
        "value": "6",
        "label": "Team members"
      },
      {
        "value": "2",
        "label": "Days of interviews"
      },
      {
        "value": "3",
        "label": "Redesign rounds"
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
        "alt": "Slide showing how user feedback changed Meander's screens",
        "caption": "How feedback shaped Meander"
      }
    ],
    "featured": true,
    "order": 4
  },
  {
    "slug": "badminkuy",
    "title": "BadminKuy",
    "subtitle": "Hands-free badminton scoring",
    "oneLiner": "Casual badminton players lose track of the score mid-rally.",
    "story": "Casual badminton players lose track of the score mid-rally. BadminKuy keeps score without touching the phone: a player shows a hand sign and the iPhone camera reads it. In a 6-person team I was Project Manager and Designer. Later, working solo, I learned SwiftUI from zero and built a feature that shows which side serves next.",
    "chips": {
      "role": "PM, Designer, iOS Dev",
      "period": "Apr – May 2026",
      "tools": [
        "SwiftUI",
        "Vision"
      ]
    },
    "stats": [
      {
        "value": "6",
        "label": "Team members"
      },
      {
        "value": "2",
        "label": "User test rounds"
      },
      {
        "value": "1",
        "label": "iPhone needed"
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
    "featured": true,
    "order": 5
  },
  {
    "slug": "restme",
    "title": "RestMe",
    "subtitle": "Pixel-art cooking game",
    "oneLiner": "A tap-to-cook game: a hungry pixel-art fire-fox orders food, and you grill it, assemble it, and serve it before time runs out.",
    "story": "A tap-to-cook game: a hungry pixel-art fire-fox orders food, and you grill it, assemble it, and serve it before time runs out. A solo 10-day challenge. I set the scope, the game rules, and the grading, and built it in SwiftUI and SpriteKit, with AI helping on environment art and debugging.",
    "chips": {
      "role": "Solo: design + build",
      "period": "Sep 2026",
      "tools": [
        "SwiftUI",
        "SpriteKit"
      ]
    },
    "stats": [
      {
        "value": "10",
        "label": "Days"
      },
      {
        "value": "1",
        "label": "Person"
      },
      {
        "value": "3",
        "label": "Dish grades"
      }
    ],
    "footerLeft": "Game Design",
    "footerRight": "Apple Developer Academy",
    "accent": "yellow",
    "cover": {
      "src": "/work/restme/grill.webp",
      "width": 1600,
      "height": 900,
      "alt": "RestMe kitchen with a burger patty on the grill and the fire-fox customer"
    },
    "gallery": [
      {
        "src": "/work/restme/serve.webp",
      "width": 1600,
      "height": 900,
        "alt": "RestMe order served to the fire-fox on time",
        "caption": "Order served on time"
      }
    ],
    "featured": true,
    "order": 2
  },
  {
    "slug": "trivoi",
    "title": "TriVoi",
    "subtitle": "Voice + karaoke prototype",
    "oneLiner": "A voice and karaoke prototype set in a top-down pixel-art world.",
    "story": "TriVoi is my first solo project at the Academy. I designed a voice and karaoke prototype set in a top-down world. I created six pixel-art characters in Aseprite by tracing references I made with Gemini. Four are shown here.",
    "chips": {
      "role": "Solo designer",
      "period": "Mar – Apr 2026",
      "tools": [
        "Pixel art",
        "Prototype"
      ]
    },
    "stats": [
      {
        "value": "1",
        "label": "Person"
      },
      {
        "value": "2",
        "label": "Weeks"
      },
      {
        "value": "6",
        "label": "Pixel-art characters"
      }
    ],
    "footerLeft": "UI/UX Design",
    "footerRight": "Apple Developer Academy",
    "accent": "yellow",
    "cover": {
      "src": "/work/trivoi/characters.webp",
      "width": 1322,
      "height": 700,
      "alt": "Four pixel-art TriVoi characters standing on their bases"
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
    "featured": true,
    "order": 6
  },
  {
    "slug": "cashier-system",
    "title": "Cashier System",
    "subtitle": "Live client project · Retail",
    "oneLiner": "A family-owned retail business with several branches ran its sales by hand.",
    "story": "I refined the front end of a retail cashier and inventory system that has been live since August 2026. For the same client, I designed a gym cashier and membership system in Figma and worked on its front end. Both are live. My tickets can involve front-end or back-end changes.",
    "chips": {
      "role": "Designer + Front-End",
      "period": "Jul 2026 – now",
      "tools": [
        "Next.js",
        "React",
        "TS"
      ]
    },
    "stats": [
      {
        "value": "Live",
        "label": "Since Aug 2026"
      },
      {
        "value": "3",
        "label": "Access levels"
      },
      {
        "value": "2",
        "label": "Live systems"
      }
    ],
    "footerLeft": "Client Work",
    "footerRight": "Paid contract · 2026",
    "accent": "yellow",
    "cover": {
      "src": "/work/cashier-system/diagram.webp",
      "width": 885,
      "height": 866,
      "alt": "Diagram of how the cashier system works: three roles, web app, database, server, invoices, and login"
    },
    "gallery": [
      {
        "src": "/work/cashier-system/screen.webp",
      "width": 1187,
      "height": 800,
        "alt": "The sales screen of the cashier system, recreated with made-up data",
        "caption": "Recreated with made-up data to protect the client"
      }
    ],
    "featured": false,
    "order": 7
  },
  {
    "slug": "mazdu",
    "title": "MazDu",
    "subtitle": "Two-phone maze duel",
    "oneLiner": "A 1v1 maze duel for two iPhones that connect straight to each other, with no server or internet.",
    "story": "A 1v1 maze duel for two iPhones that connect straight to each other, with no server or internet. Made for an Apple Developer Academy game jam with the theme Compact. Teams needed at least three people; I built it solo in a few weeks and ran the booth on my own at the exhibition.",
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
        "value": "1",
        "label": "Person team"
      },
      {
        "value": "3",
        "label": "Min. team size"
      },
      {
        "value": "2",
        "label": "iPhones per match"
      }
    ],
    "footerLeft": "Personal Project",
    "footerRight": "Game Jam 2026",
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
      "width": 600,
      "height": 1304,
        "alt": "MazDu title screen styled like a handheld console",
        "caption": "Title screen"
      },
      {
        "src": "/work/mazdu/gameplay.webp",
      "width": 600,
      "height": 1304,
        "alt": "A MazDu player moving through the maze with the timer and enemy indicator",
        "caption": "In the maze"
      }
    ],
    "featured": false,
    "order": 8
  },
  {
    "slug": "mentoring",
    "title": "Mentoring",
    "subtitle": "Teaching back-end at BNCC",
    "oneLiner": "For two batches at BNCC, BINUS's computer club, I taught students how to build the back end of a website with Laravel.",
    "story": "For two batches at BNCC, BINUS's computer club, I taught students how to build the back end of a website with Laravel. Every one of my learners finished and put a website online. I also wrote the brief for an inventory website, Toko Meksiko, and built it myself in 3 days. It was chosen as Batch 36's official final project.",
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
        "label": "Put a site online"
      }
    ],
    "footerLeft": "Teaching",
    "footerRight": "BNCC · BINUS University",
    "accent": "blue",
    "cover": {
      "src": "/work/mentoring/toko-meksiko.webp",
      "width": 813,
      "height": 412,
      "alt": "Toko Meksiko inventory website, the brief Dika wrote and built"
    },
    "gallery": [],
    "featured": false,
    "order": 9
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
