import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { TryItPage } from "../TryItPage";
import { resetTryItVisitCountForTestsOnly } from "../../features/tryit/counter";

function renderTryIt() {
  return render(
    <MemoryRouter initialEntries={["/try-it"]}>
      <TryItPage />
    </MemoryRouter>
  );
}

describe("TryItPage", () => {
  beforeEach(() => {
    resetTryItVisitCountForTestsOnly();
  });

  it("increments the local counter when the page is entered", async () => {
    renderTryIt();

    const count = await screen.findByTestId("tryit-visit-count");
    expect(count.textContent).toBe("102");
  });

  it("resets the interactive demo without resetting the counter", async () => {
    const user = userEvent.setup();
    renderTryIt();

    await user.click(await screen.findByRole("button", { name: "Start" }));
    await user.click(screen.getByRole("button", { name: "Continue" })); // step 1 -> step 2

    const applyButtons = screen.getAllByRole("button", { name: "Apply as-is" });
    expect(applyButtons).toHaveLength(3);

    for (const button of applyButtons) {
      await user.click(button);
    }

    await user.click(screen.getByRole("button", { name: "Continue" })); // step 2 -> step 3

    const keptSimple = await screen.findByLabelText("What did you intentionally keep simple, and why?");
    await user.type(keptSimple, "Keep it small.");

    await user.click(screen.getByRole("button", { name: "Continue" })); // step 3 -> step 4
    await user.click(screen.getByRole("button", { name: "Reset demo" }));

    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
    expect(screen.getByTestId("tryit-visit-count").textContent).toBe("102");
  });
});
