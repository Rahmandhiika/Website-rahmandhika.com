import { describe, expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";

describe("Nav", () => {
  test("View CV opens the web CV in a new tab", () => {
    render(<Nav />);
    const cv = screen.getByRole("link", { name: /view cv/i });
    expect(cv).toHaveAttribute("href", "/Rahmandhika-CV.pdf");
    expect(cv).toHaveAttribute("target", "_blank");
    expect(screen.queryByText(/resume/i)).toBeNull();
  });

  test("has section anchors", () => {
    render(<Nav />);
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute("href", "/#work");
    expect(nav.getByRole("link", { name: "What I do" })).toHaveAttribute("href", "/#services");
    expect(nav.getByRole("link", { name: "About" })).toHaveAttribute("href", "/#about");
  });
});

describe("Hero", () => {
  test("shows headline, status and the two calls to action", () => {
    render(<Hero />);
    expect(screen.getByText("UI/UX Designer & Full-Stack Developer")).toBeInTheDocument();
    expect(screen.getByText(/Open to internship, full-time, part-time & freelance/)).toBeInTheDocument();
    const dl = screen.getByRole("link", { name: /download cv/i });
    expect(dl).toHaveAttribute("href", "/Rahmandhika-CV.pdf");
    expect(dl).toHaveAttribute("download", "Rahmandhika-CV.pdf");
    expect(screen.getByRole("link", { name: /see my work/i })).toHaveAttribute("href", "#work");
  });

  test("shows the full name as the only heading and links to LinkedIn, GitHub and email", () => {
    render(<Hero />);
    expect(screen.getAllByRole("heading")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Rahmandhika");
    const contacts = within(screen.getByRole("list", { name: "Contact links" }));
    expect(contacts.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("target", "_blank");
    expect(contacts.getByRole("link", { name: "GitHub" })).toHaveAttribute("rel", "noopener noreferrer");
    expect(contacts.getByRole("link", { name: "Email" }).getAttribute("href")).toMatch(/^mailto:/);
  });

  test("the page background only moves with the visitor, never on its own", () => {
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).not.toMatch(/bg-drift/);
    expect(css).toMatch(/\.bg-floor\s*\{\s*animation: floor-travel linear both; animation-timeline: scroll\(root\)/);
  });
});

describe("ToolDock", () => {
  test("lists every tool with a readable name", async () => {
    const { ToolDock } = await import("@/components/ToolDock");
    const { tools } = await import("@/content/tools");
    render(<ToolDock />);
    const list = screen.getByRole("list", { name: "Tools I use" });
    expect(within(list).getAllByRole("listitem").map((li) => li.getAttribute("aria-label"))).toEqual(tools.map((t) => t.name));
    expect(tools.every((t) => /^[0-9A-Za-z.,\- ]+$/.test(t.path))).toBe(true);
  });
});
