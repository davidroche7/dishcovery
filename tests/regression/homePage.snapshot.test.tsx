import { describe, it, expect, vi } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import HomePage from "@/pages/HomePage";

vi.mock("@/components/WorldMap", () => ({
  default: () => <div data-testid="mock-world-map" />
}));

describe("HomePage regression", () => {
  it("matches snapshot", () => {
    const { asFragment } = render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
