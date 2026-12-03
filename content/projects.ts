import type { Project } from "./types";

// Project summaries are shared with the portfolio slides in Figma.
export const projects: Project[] = [
  {
    "slug": "stride",
    "title": "Stride",
    "subtitle": "Group ride companion app",
    "oneLiner": "When group motorcycle riders get split up and lose signal, nobody can regroup. Stride keeps them on route and talking.",
    "story": "On a group motorcycle tour, riders can get split up and lose signal. Stride helps riders stay together and talk offline. I led the UI and design system. Our team interviewed eight people during research and spoke with two more at a BSD Bikers ride.",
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
    "title": "ChainGO",
    "subtitle": "Fruit delivery monitoring",
    "oneLiner": "An IoT prototype and Mac dashboard that help logistics admins spot which mango crates need attention in transit.",
    "story": "Our research pointed to a problem: mangoes could arrive overripe or damaged. Our team built a prototype that turned sensor readings into shelf-life estimates and crate-level warnings. I designed the macOS dashboard and the physical IoT units, assembled and secured their components, and helped build reusable SwiftUI components.",
    "chips": {
      "role": "Product Designer · macOS & IoT",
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
        "label": "Readings tracked"
      }
    ],
    "footerLeft": "Product Design",
    "footerRight": "Apple Developer Academy",
    "accent": "green",
    "cover": {
      "src": "/work/chaingo/truck-detail.webp",
      "width": 1512,
      "height": 1534,
      "alt": "ChainGO truck detail showing crate KRT-03 marked overripe in red with three days remaining",
      "caption": "Shipment detail with ripeness and estimated shelf life per crate"
    },
    "gallery": [
      {
        "src": "/work/chaingo/dashboard.webp",
      "width": 1512,
        "height": 982,
        "alt": "Revised ChainGO home screen showing a priority alert, active shipments, and crate ripeness across trucks"
      }
    ],
    "featured": true,
    "order": 4
  },
  {
    "slug": "meander",
    "title": "Meander",
    "subtitle": "Quests for city explorers",
    "oneLiner": "Follow quests to discover places and community events nearby.",
    "story": "Meander was an iPhone prototype for discovering local places and community events on foot. I led design for our six-person team, divided the work, and guided teammates who were new to design. We interviewed people on the street and used feedback on the prototype to revise the experience.",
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
    "oneLiner": "Keep score on an iPhone during badminton using hand gestures.",
    "story": "BadminKuy helps doubles players keep score with hand gestures. I handled project management and design in the team challenge. In a later solo Tech challenge, I built a SwiftUI feature that shows who serves next and from which side.",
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
    "featured": false,
    "order": 5
  },
  {
    "slug": "restme",
    "title": "RestMe",
    "subtitle": "Pixel-art cooking game",
    "oneLiner": "An iOS cooking game I built to learn SpriteKit. Time the grill, assemble a burger, and drag the plate to a hungry monster.",
    "story": "For the Academy’s 10-day challenge, I chose to make a game so I could learn how iOS games work. I built RestMe solo and kept it to one recipe so I could focus on touch input, cooking timers, and the steps in an order.",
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
      "src": "/work/restme/serve.webp",
      "width": 1600,
      "height": 900,
      "alt": "A plated burger ready to serve to the hungry monster in RestMe"
    },
    "gallery": [
      {
        "src": "/work/restme/grill.webp",
      "width": 1600,
      "height": 900,
        "alt": "RestMe kitchen with a burger patty on the grill and the hungry monster",
        "caption": "Timing the grill"
      }
    ],
    "featured": false,
    "order": 6
  },
  {
    "slug": "trivoi",
    "title": "TriVoi",
    "subtitle": "Voice + karaoke prototype",
    "oneLiner": "A voice and karaoke prototype set in a top-down pixel-art world.",
    "story": "I built TriVoi as a keepsake for my first mentoring group at the Apple Developer Academy. I turned our group into pixel-art characters in a top-down world and added voice recording and karaoke.",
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
        "value": "1",
        "label": "Person"
      },
      {
        "value": "2",
        "label": "Weeks"
      },
      {
        "value": "2",
        "label": "Recording modes"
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
    "order": 8
  },
  {
    "slug": "cashier-system",
    "title": "Cashier System",
    "subtitle": "Live client project · Retail",
    "oneLiner": "A point-of-sale and inventory system used in multiple stores.",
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
      "src": "/work/cashier-system/system-overview.webp",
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
    "featured": true,
    "order": 2
  },
  {
    "slug": "mazdu",
    "title": "MazDu",
    "subtitle": "Two-phone maze duel",
    "oneLiner": "A 1v1 maze duel for two iPhones that connect straight to each other, with no server or internet.",
    "story": "In MazDu, two players race through a maze on iPhones that connect directly, so the game works offline. I built it solo for the Apple Developer Academy’s Compact game jam and ran the booth at the exhibition.",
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
        "value": "0",
        "label": "Servers needed"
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
    "order": 7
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
        "label": "Published a project"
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
    "compact": true,
    "order": 9
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
