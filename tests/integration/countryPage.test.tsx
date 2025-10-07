import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import CountryPage from "@/pages/CountryPage";
import { SessionProvider, sessionAgent } from "@/agents/session";

describe("CountryPage integration", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const renderPage = async (iso2 = "IT") => {
    await sessionAgent.register({
      username: "guest",
      email: "guest@example.com",
      password: "password123"
    });

    return render(
      <SessionProvider>
        <MemoryRouter initialEntries={[`/country/${iso2}`]}>
          <Routes>
            <Route path="/country/:iso2" element={<CountryPage />} />
          </Routes>
        </MemoryRouter>
      </SessionProvider>
    );
  };

  it("allows authenticated user to toggle passport state", async () => {
    await renderPage();

    const toggle = await screen.findByRole("button", { name: /passport/i });
    expect(toggle).toHaveTextContent("Add to passport");

    fireEvent.click(toggle);
    expect(await screen.findByText(/Added to passport!/i)).toBeInTheDocument();
  });
});
