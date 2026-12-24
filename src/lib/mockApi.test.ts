import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  computeStats,
  createDemande,
  getDraft,
  getDemande,
  listDemandes,
  resetDemo,
  saveDraft,
  updateStatut,
} from "./mockApi";

async function completeDelay<T>(request: Promise<T>): Promise<T> {
  await vi.runAllTimersAsync();
  return request;
}

describe("mockApi", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("initializes fifteen fictitious requests", async () => {
    const requests = await completeDelay(listDemandes());
    expect(requests).toHaveLength(15);
    expect(requests[0].reference).toBe("DEMO-0001");
    expect(requests[14].reference).toBe("DEMO-0015");
    expect(new Set(requests.map((request) => request.statut)).size).toBe(5);
    expect(new Set(requests.map((request) => request.typeActe)).size).toBe(5);
  });

  it("preserves partial drafts so the user can return and continue editing", () => {
    saveDraft({ nom: "", lieuNaissance: "Cotonou" });
    expect(getDraft()).toEqual({ nom: "", lieuNaissance: "Cotonou" });
  });

  it("creates a request and updates status, history, and computed counts", async () => {
    const created = await completeDelay(createDemande({
      nom: "Afi Exemple",
      typeActe: "Naissance",
      dateNaissance: "28/02/1998",
      lieuNaissance: "Cotonou",
      telephone: "+229 01 00 00 00 01",
    }));

    expect(created.reference).toBe("DEMO-0016");
    expect(created.statut).toBe("Reçue");
    const updated = await completeDelay(updateStatut(created.reference, "Prête"));
    expect(updated.statut).toBe("Prête");
    expect(updated.historique.at(-1)?.statut).toBe("Prête");
    expect(await completeDelay(getDemande(created.reference))).toEqual(updated);

    const stats = computeStats(await completeDelay(listDemandes()));
    expect(stats.total).toBe(16);
    expect(stats.parStatut.Prête).toBe(4);
    expect(stats.parStatut.Reçue).toBe(3);
    expect(Object.values(stats.parType).reduce((sum, count) => sum + count, 0)).toBe(16);
  });

  it("restores initial requests and computed counts on reset", async () => {
    await completeDelay(createDemande({
      nom: "Afi Exemple",
      typeActe: "Naissance",
      dateNaissance: "28/02/1998",
      lieuNaissance: "Cotonou",
      telephone: "+229 01 00 00 00 01",
    }));
    await completeDelay(resetDemo());

    const stats = computeStats(await completeDelay(listDemandes()));
    expect(stats.total).toBe(15);
    expect(stats.parStatut.Prête).toBe(3);
    expect(await completeDelay(getDemande("DEMO-0016"))).toBeNull();
  });
});
