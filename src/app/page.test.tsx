import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ToastProvider } from "@/components/toast-provider";
import Home from "./page";

describe("Page d’accueil", () => {
  it("affiche l’appel principal et les démarches", () => {
    const { getByRole, getByText } = render(<ToastProvider><Home /></ToastProvider>);
    expect(getByRole("heading", { name: /Vos actes en ligne/i })).toBeTruthy();
    expect(getByText("Acte de naissance")).toBeTruthy();
  });
});
