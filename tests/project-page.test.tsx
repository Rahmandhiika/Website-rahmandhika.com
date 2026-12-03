import { describe, expect, test, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

const notFound = vi.fn(() => { throw new Error("NEXT_NOT_FOUND"); });
vi.mock("next/navigation", () => ({ notFound: () => notFound() }));

import Page, { generateMetadata, generateStaticParams } from "@/app/work/[slug]/page";
import NotFound from "@/app/not-found";
import { projects } from "@/content/projects";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("project pages", () => {
  test("pre-renders all 9 slugs", async () => {
    expect((await generateStaticParams()).map((p) => p.slug).sort()).toEqual(projects.map((p) => p.slug).sort());
  });

  test("metadata uses the title and one-liner", async () => {
    const m = await generateMetadata(params("stride"));
    expect(m.title).toBe("Stride · Rahmandhika");
    expect(m.description).toBe(projects.find((p) => p.slug === "stride")!.oneLiner);
  });

  test("stride page shows title, story, chips, stats and links to the other 8", async () => {
    render(await Page(params("stride")));
    expect(screen.getByRole("heading", { level: 1, name: "Stride" })).toBeInTheDocument();
    expect(screen.getByText(/interviewed eight people during research and spoke with two more at a BSD Bikers ride/)).toBeInTheDocument();
    expect(screen.getByText("Lead Product Designer")).toBeInTheDocument();
    expect(screen.getByText("On the App Store")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view on the app store/i })).toHaveAttribute(
      "href",
      "https://apps.apple.com/id/app/stride-touring-app/id6835531980",
    );
    const more = within(screen.getByRole("navigation", { name: "More work" }));
    const hrefs = more.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toHaveLength(10);
    expect(hrefs).not.toContain("/work/stride");
  });

  test("keeps Stride’s product screens in the hero and field-test evidence below the contribution", async () => {
    const { container } = render(await Page(params("stride")));
    const hero = within(container.querySelector("main > header") as HTMLElement);
    const contribution = screen.getByRole("region", { name: "My contribution" });
    const evidence = screen.getByRole("region", { name: "What we tested on the road" });

    expect(hero.getAllByRole("img")).toHaveLength(4);
    expect(hero.getByRole("img", { name: /switch to offline mode/i })).toBeInTheDocument();
    expect(hero.getByRole("img", { name: "Stride app icon" })).toBeInTheDocument();
    expect(hero.getByRole("img", { name: /tour details screen/i })).toBeInTheDocument();
    expect(hero.getByRole("img", { name: /rider is off route/i })).toBeInTheDocument();
    expect(within(evidence).getByRole("img", { name: /test ride to Anyer/i })).toBeInTheDocument();
    expect(contribution.compareDocumentPosition(evidence) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(evidence).getByText(/could use the call without a cellular connection/)).toBeInTheDocument();
    const solution = screen.getByRole("region", { name: /two decisions/i });
    expect(within(solution).getByRole("heading", { name: /make navigation readable/i })).toBeInTheDocument();
    expect(within(solution).getAllByRole("button", { name: "After" })[0]).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("list", { name: "Research timeline" })).toBeInTheDocument();
  });

  test("RestMe follows the case study kit, with process before the final screens and links to its source", async () => {
    render(await Page(params("restme")));
    expect(screen.queryByRole("region", { name: "Project visuals" })).toBeNull();
    const titles = ["problem", "approach", "solution", "validation"].map((id) => document.getElementById(id));
    expect(titles.every(Boolean)).toBe(true);
    const approach = screen.getByRole("region", { name: /plan one loop/i });
    expect(within(approach).getByRole("img", { name: /rough wireframe/i })).toBeInTheDocument();
    expect(within(approach).getByRole("list", { name: "Midpoint feedback" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /watch gameplay/i })).toHaveAttribute("href", "#restme-gameplay");
    const gameplay = screen.getByRole("region", { name: /from tapping to dragging/i });
    expect(within(gameplay).getByLabelText("RestMe serving gameplay").querySelector("source")).toHaveAttribute("src", "/work/restme/serving-demo.mp4");
    expect(screen.getByRole("link", { name: /view on github/i })).toHaveAttribute("href", "https://github.com/Rahmandhiika/Restaurant-Tamer-RestMe-");
    expect(screen.getByRole("link", { name: "LinkedIn post" })).toHaveAttribute("href", expect.stringContaining("linkedin.com/posts/rahmandhika_"));
  });

  test("shows Chain-Go’s process, three decisions and evidence without naming the partner", async () => {
    render(await Page(params("chaingo")));
    expect(screen.getAllByRole("img", { name: /crates labelled by ripeness/i }).length).toBeGreaterThan(0);
    const approach = screen.getByRole("region", { name: /which crate first/i });
    expect(within(approach).getByRole("list", { name: "Research timeline" })).toBeInTheDocument();
    expect(within(approach).getByRole("list", { name: "My notes from 30 July" })).toBeInTheDocument();
    expect(within(approach).getByRole("link", { name: /lo-fi wireframe/i })).toHaveAttribute("href", "/work/chaingo/wireframe.webp");
    const solution = screen.getByRole("region", { name: "Three decisions, from crate to truck" });
    expect(within(solution).getAllByRole("group", { name: /earlier or revised design/ })).toHaveLength(2);
    expect(within(solution).getByRole("heading", { name: "Put the most urgent shipment first" }).closest("#chaingo-design")).not.toBeNull();
    expect(within(solution).getByRole("link", { name: /simulated|real mangoes/i })).toHaveAttribute("href", "/work/chaingo/iot-simulation.webp");
    expect(screen.getByText(/the partner came to see it/i)).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/biki/i);
  });

  test("shows Meander’s research route and before-and-after decisions with real screens", async () => {
    render(await Page(params("meander")));
    const approach = screen.getByRole("region", { name: /why do they/i });
    expect(within(approach).getByRole("list", { name: "Research timeline" })).toBeInTheDocument();
    expect(within(approach).getByRole("link", { name: /Today Mission/i })).toHaveAttribute("href", "/work/meander/today-mission.webp");
    const solution = screen.getByRole("region", { name: "Three changes after the first test" });
    expect(within(solution).getByRole("heading", { name: "Six quests became three" }).closest("#meander-quests")).not.toBeNull();
    expect(within(solution).getByText(/I proposed cutting the route/)).toBeInTheDocument();
    expect(within(solution).getAllByRole("group", { name: /tested or revised design/ })).toHaveLength(3);
    expect(within(solution).getByRole("img", { name: /Revised route with three quest cards/ })).toBeInTheDocument();
  });

  test("shows BadminKuy’s solo serving indicator separately from its team concept", async () => {
    render(await Page(params("badminkuy")));
    expect(screen.getByRole("region", { name: /from two iphones to one/i })).toBeInTheDocument();
    const serve = screen.getByRole("region", { name: /who serves next/i });
    expect(within(serve).getByRole("img", { name: /Service dari Kiri/i })).toBeInTheDocument();
    expect(within(serve).getByRole("img", { name: /Service dari Kanan/i })).toBeInTheDocument();
  });

  test("unknown slug calls notFound", async () => {
    await expect(Page(params("nope"))).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalled();
  });

  test("404 page links home", () => {
    render(<NotFound />);
    expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
  });
});
