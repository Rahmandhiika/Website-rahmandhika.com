import { describe, expect, test } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { ChipRow } from "@/components/ChipRow";
import { StatRow } from "@/components/StatRow";
import { DisplayTitle } from "@/components/DisplayTitle";
import { Polaroid } from "@/components/Polaroid";
import { Footer } from "@/components/Footer";
import { BadminKuyCardPreview } from "@/components/BadminKuyCardPreview";
import { TriVoiCardPreview } from "@/components/TriVoiCardPreview";
import { RestMeCardPreview } from "@/components/RestMeCardPreview";
import { CaseSection, Decision, Evidence } from "@/components/CaseStudyKit";

describe("ChipRow", () => {
  test("renders role, period, then each tool in order", () => {
    render(<ChipRow chips={{ role: "Product Designer", period: "Sep 2026 – now", tools: ["Figma", "SwiftUI"] }} />);
    const items = screen.getAllByRole("listitem").map((li) => li.textContent);
    expect(items).toEqual(["Product Designer", "Sep 2026 – now", "Figma", "SwiftUI"]);
  });
});

describe("StatRow", () => {
  test("renders each value with its label", () => {
    render(<StatRow stats={[{ value: "6", label: "Team members" }, { value: "1", label: "Real tour test" }, { value: "Beta", label: "In beta testing" }]} />);
    expect(screen.getByText("Beta")).toBeInTheDocument();
    expect(screen.getByText("In beta testing")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
});

describe("DisplayTitle", () => {
  test("puts the title in the accessible tree exactly once", () => {
    render(<DisplayTitle text="STRIDE" as="h1" />);
    expect(screen.getAllByRole("heading", { name: "STRIDE" })).toHaveLength(1);
    expect(screen.getAllByText("STRIDE")).toHaveLength(1);
  });
});

describe("Polaroid", () => {
  test("image carries the alt text and caption shows", () => {
    render(<Polaroid src="/me/photo.webp" alt="Dika smiling" caption="Jakarta, 2026" width={800} height={800} />);
    expect(screen.getByAltText("Dika smiling")).toBeInTheDocument();
    expect(screen.getByText("Jakarta, 2026")).toBeInTheDocument();
  });
});

describe("Footer", () => {
  test("has email, LinkedIn, GitHub and portfolio PDF links", () => {
    render(<Footer />);
    const f = within(screen.getByRole("contentinfo"));
    expect(f.getByRole("link", { name: /email/i })).toHaveAttribute("href", "mailto:rahmandhika19@gmail.com");
    expect(f.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", "https://www.linkedin.com/in/rahmandhika");
    expect(f.getByRole("link", { name: /github/i })).toHaveAttribute("href", "https://github.com/Rahmandhiika");
    const pdf = f.getByRole("link", { name: /portfolio pdf/i });
    expect(pdf).toHaveAttribute("href", "/Rahmandhika-Portfolio.pdf");
    expect(pdf).toHaveAttribute("target", "_blank");
    expect(pdf.getAttribute("rel")).toContain("noopener");
  });
});

describe("BadminKuyCardPreview", () => {
  test("tracks 4-4 -> 5-4 -> 5-5 serving rotation and resets cleanly", () => {
    render(<BadminKuyCardPreview />);
    const blue = screen.getByRole("button", { name: /\+1 Blue/ });
    const red = screen.getByRole("button", { name: /\+1 Red/ });
    expect(blue).toHaveTextContent("4");
    expect(red).toHaveTextContent("4");
    expect(screen.getByText("Team Blue · Player 1")).toBeInTheDocument();
    expect(screen.getByText(/Serve from Right/)).toBeInTheDocument();

    fireEvent.click(blue);
    expect(blue).toHaveTextContent("5");
    expect(screen.getByText("Team Blue · Player 1")).toBeInTheDocument();
    expect(screen.getByText(/Serve from Left/)).toBeInTheDocument();

    fireEvent.click(red);
    expect(red).toHaveTextContent("5");
    expect(screen.getByText("Team Red · Player 1")).toBeInTheDocument();
    expect(screen.getByText(/Serve from Left/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(blue).toHaveTextContent("4");
    expect(red).toHaveTextContent("4");
    expect(screen.getByText("Team Blue · Player 1")).toBeInTheDocument();
    expect(screen.getByText(/Serve from Right/)).toBeInTheDocument();

    for (let i = 0; i < 17; i++) fireEvent.click(blue);
    expect(blue).toHaveTextContent("21");
    expect(screen.getByText("Team Blue Wins!")).toBeInTheDocument();
    expect(blue).toBeDisabled();
    expect(red).toBeDisabled();
  });
});

describe("TriVoiCardPreview", () => {
  test("toggles choir members and plays/stops singing", () => {
    render(<TriVoiCardPreview />);
    expect(screen.getByText("4/4 active")).toBeInTheDocument();
    const dika = screen.getByRole("button", { name: /Dika/ });
    fireEvent.click(dika);
    expect(dika).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("3/4 active")).toBeInTheDocument();

    const play = screen.getByRole("button", { name: "Play choir" });
    fireEvent.click(play);
    expect(screen.getByText("3 parts singing together!")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Stop" })).toBeInTheDocument();
  });
});

describe("RestMeCardPreview", () => {
  test("shows recorded gameplay first, then swaps to the playable demo and back", () => {
    const { container } = render(<RestMeCardPreview />);
    expect(container.querySelector("video")).toHaveAttribute("src", "/work/restme/card-gameplay.mp4");
    expect(screen.queryByRole("group", { name: "RestMe playable preview" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Try it yourself" }));
    expect(screen.getByRole("group", { name: "RestMe playable preview" })).toBeInTheDocument();
    expect(container.querySelector("video")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Watch gameplay" }));
    expect(container.querySelector("video")).not.toBeNull();
  });
});

describe("CaseStudyKit", () => {
  test("numbers the four parts in guide order and lays out a decision", () => {
    render(<>
      <CaseSection part="validation" title="Evidence"><p>x</p></CaseSection>
      <CaseSection part="problem" title="Problem"><Decision title="Bigger controls" chose="A" alternatives="B" why="Gloves" tradeoff="Space" /></CaseSection>
    </>);
    expect(screen.getByText("04 · Validation & reflection")).toBeInTheDocument();
    expect(screen.getByText("01 · Problem & context")).toBeInTheDocument();
    for (const label of ["What I chose", "Alternatives", "Why", "Trade-off"]) expect(screen.getByText(label)).toBeInTheDocument();
  });

  test("Evidence hides a column with nothing in it", () => {
    render(<Evidence proven={["Shipped to the App Store"]} assumed={[]} />);
    expect(screen.getByRole("heading", { name: "What we know" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Still assumptions" })).toBeNull();
  });
});
