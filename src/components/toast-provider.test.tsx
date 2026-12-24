import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ToastProvider, useToast } from "./toast-provider";

function ToastTrigger() {
  const { toast } = useToast();
  return <button onClick={() => toast({ kind: "success", title: "Demande enregistrée" })}>Afficher notification</button>;
}

describe("ToastProvider", () => {
  it("announces notifications and allows the user to dismiss them", () => {
    render(<ToastProvider><ToastTrigger /></ToastProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Afficher notification" }));
    expect(screen.getByRole("status").textContent?.includes("Demande enregistrée")).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Fermer la notification" }));
    expect(screen.queryByRole("status")).toBeNull();
  });
});
