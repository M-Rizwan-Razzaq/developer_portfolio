import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../App";
import { articles, articlePath } from "../articles";

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it.each(["/", "/blog"])("reads a post in a modal from %s and returns to the list", async path => {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
  const post = articles[0];
  const card = screen.getByText(post.title).closest("a")!;
  expect(card).toHaveAttribute("href", articlePath(post));
  fireEvent.click(card);
  const dialog = await screen.findByRole("dialog");
  expect(within(dialog).getByText(post.intro)).toBeInTheDocument();
  expect(document.title).toContain(post.title);
  fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.title).not.toContain(post.title);
});

it("renders a shared URL as an article with breadcrumbs", () => {
  const post = articles[2];
  render(<MemoryRouter initialEntries={[articlePath(post)]}><App /></MemoryRouter>);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(post.title);
  const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
  expect(within(trail).getByText("Blog")).toHaveAttribute("href", "/blog");
});
