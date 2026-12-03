import { describe, expect, test } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { WorkSection } from "@/components/WorkSection";
import { projects } from "@/content/projects";

describe("WorkSection", () => {
  test("links to all 11 project pages", () => {
    render(<WorkSection />);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href")).filter((h) => h?.startsWith("/work/"));
    expect(new Set(hrefs)).toEqual(new Set(projects.map((p) => `/work/${p.slug}`)));
  });

  test("featured cards come first in agreed order", () => {
    render(<WorkSection />);
    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual([
      "Stride", "Cashier System", "Meander", "Chain-Go",
      "More projects", "MazDu", "RestMe", "Gym Front Desk", "K3Mart", "BadminKuy", "TriVoi",
    ]);
  });

  test("each featured card shows its one-liner and role", () => {
    render(<WorkSection />);
    const stride = screen.getByRole("article", { name: "Stride" });
    expect(within(stride).getByText(projects.find((p) => p.slug === "stride")!.oneLiner)).toBeInTheDocument();
    expect(within(stride).getByText("Lead Product Designer")).toBeInTheDocument();
  });

  test("section is anchored and offers the portfolio PDF", () => {
    const { container } = render(<WorkSection />);
    expect(container.querySelector("section#work")).not.toBeNull();
    expect(screen.getByRole("link", { name: /portfolio pdf/i })).toHaveAttribute("href", "/Rahmandhika-Portfolio.pdf");
  });

  test("filters by overlapping categories and restores the default order", () => {
    render(<WorkSection />);
    const titles = () => screen.getAllByRole("article").map((article) =>
      within(article).getByRole("heading").textContent,
    );
    const filters = within(screen.getByRole("group", { name: "Filter projects" }));

    fireEvent.click(filters.getByRole("button", { name: "Web" }));
    expect(filters.getByRole("button", { name: "Web", pressed: true })).toBeVisible();
    expect(titles()).toEqual(["Cashier System", "Gym Front Desk", "Mentoring"]);
    expect(screen.getByRole("status")).toHaveTextContent("3 projects shown");

    fireEvent.click(filters.getByRole("button", { name: "UI/UX" }));
    expect(titles()).toEqual(["Stride", "Cashier System", "Meander", "Chain-Go", "Gym Front Desk", "K3Mart", "BadminKuy", "TriVoi"]);

    fireEvent.click(filters.getByRole("button", { name: "iOS & Games" }));
    expect(titles()).toEqual(["Stride", "Meander", "Chain-Go", "MazDu", "RestMe", "BadminKuy", "TriVoi"]);

    fireEvent.click(filters.getByRole("button", { name: "All" }));
    expect(titles()).toEqual(["Stride", "Cashier System", "Meander", "Chain-Go", "MazDu", "RestMe", "Gym Front Desk", "K3Mart", "BadminKuy", "TriVoi"]);
    expect(screen.getByRole("link", { name: /Mentoring/ })).toHaveAttribute("href", "/work/mentoring");
  });
});

describe("More projects", () => {
  test("start minimized, expand to the full playable card, and minimize again", () => {
    render(<WorkSection />);
    const expand = screen.getByRole("button", { name: "BadminKuy", expanded: false });
    expect(screen.queryByRole("group", { name: "BadminKuy interactive scorekeeper" })).toBeNull();
    expect(screen.getAllByRole("link", { name: /read case study/i }).map((a) => a.getAttribute("href"))).toContain("/work/badminkuy");

    fireEvent.click(expand);
    expect(screen.getByRole("group", { name: "BadminKuy interactive scorekeeper" })).toBeInTheDocument();
    const minimize = screen.getByRole("button", { name: "Minimize BadminKuy" });
    expect(minimize).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(minimize);
    expect(screen.getByRole("button", { name: "BadminKuy", expanded: false })).toBeInTheDocument();
  });
});
