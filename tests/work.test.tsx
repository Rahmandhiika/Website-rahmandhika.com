import { describe, expect, test } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { WorkSection } from "@/components/WorkSection";
import { projects } from "@/content/projects";

describe("WorkSection", () => {
  test("links to all 9 project pages", () => {
    render(<WorkSection />);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href")).filter((h) => h?.startsWith("/work/"));
    expect(new Set(hrefs)).toEqual(new Set(projects.map((p) => `/work/${p.slug}`)));
  });

  test("featured cards come first in agreed order", () => {
    render(<WorkSection />);
    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual([
      "Stride", "Cashier System", "RestMe", "MazDu",
      "More projects", "ChainGO", "Meander", "BadminKuy", "TriVoi",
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

    fireEvent.click(filters.getByRole("button", { name: "Games" }));
    expect(filters.getByRole("button", { name: "Games", pressed: true })).toBeVisible();
    expect(titles()).toEqual(["RestMe", "MazDu"]);
    expect(screen.getByRole("status")).toHaveTextContent("2 projects shown");

    fireEvent.click(filters.getByRole("button", { name: "Engineering" }));
    expect(titles()).toEqual(["Cashier System", "RestMe", "MazDu", "ChainGO", "BadminKuy", "Mentoring"]);

    fireEvent.click(filters.getByRole("button", { name: "Product Design" }));
    expect(titles()).toEqual(["Stride", "Cashier System", "ChainGO", "Meander", "BadminKuy", "TriVoi"]);

    fireEvent.click(filters.getByRole("button", { name: "All" }));
    expect(titles()).toEqual(["Stride", "Cashier System", "RestMe", "MazDu", "ChainGO", "Meander", "BadminKuy", "TriVoi"]);
    expect(screen.getByRole("link", { name: /Mentoring/ })).toHaveAttribute("href", "/work/mentoring");
  });
});
