import type { Service } from "./types";

// Each skill points to the project that proves it (workshop 2026-12-03: show where you used a skill).
export const services: Service[] = [
  {
    number: "01",
    title: "UI/UX & design systems",
    body: "I interview users, map the steps they take, and design screens and reusable components in Figma.",
    proof: { label: "See it in Stride", href: "/work/stride" },
  },
  {
    number: "02",
    title: "Front-end with Next.js",
    body: "I turn designs into working web apps, like the point-of-sale screens staff use in a retail client's stores.",
    proof: { label: "See it in Cashier System", href: "/work/cashier-system" },
  },
  {
    number: "03",
    title: "iOS prototypes in SwiftUI",
    body: "I design and code iPhone apps on my own, from game logic to a public TestFlight build people can try.",
    proof: { label: "See it in MazDu", href: "/work/mazdu" },
  },
  {
    number: "04",
    title: "Ship and maintain",
    body: "I deploy web apps, set up role-based access and invoicing, and handle fixes through ticket-based maintenance.",
    proof: { label: "See it in Cashier System", href: "/work/cashier-system" },
  },
];
