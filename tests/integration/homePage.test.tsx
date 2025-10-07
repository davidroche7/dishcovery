import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import HomePage from "@/pages/HomePage";

vi.mock("@/components/WorldMap", () => ({
  default: () => <div data-testid="mock-world-map" />
}));

const renderPage = () =>
  render(
    <BrowserRouter>
      <HomePage />
    </BrowserRouter>
  );

describe("HomePage integration", () => {
  beforeEach(() => {
    renderPage();
  });

  it("renders hero copy and map", () => {
    expect(
      screen.getByRole("heading", { name: /chart your next culinary journey/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("mock-world-map")).toBeInTheDocument();
    expect(
      screen.getByText(/use your keyboard or mouse to highlight countries/i)
    ).toBeInTheDocument();
  });
});
