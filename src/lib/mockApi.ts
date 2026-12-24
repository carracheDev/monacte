export const STATUTS = ["Reçue", "En vérification", "Signature", "Prête", "Rejetée"] as const;
export type Statut = (typeof STATUTS)[number];

export const TYPES_ACTE = ["Naissance", "Mariage", "Résidence", "Décès", "Rectification"] as const;
export type TypeActe = (typeof TYPES_ACTE)[number];

export type EntreeHistorique = {
  statut: Statut;
  date: string;
};

export type Demande = {
  reference: string;
  nom: string;
  typeActe: TypeActe;
  date: string;
  statut: Statut;
  historique: EntreeHistorique[];
  dateNaissance: string;
  lieuNaissance: string;
  telephone: string;
};

export type NouvelleDemande = Omit<Demande, "reference" | "date" | "statut" | "historique">;
export type BrouillonDemande = Partial<NouvelleDemande>;

export type StatistiquesDemandes = {
  total: number;
  parStatut: Record<Statut, number>;
  parType: Record<TypeActe, number>;
};

const STORAGE_KEY = "monacte-demandes-v1";
const DRAFT_KEY = "monacte-brouillon-v1";
const CHANGE_EVENT = "monacte:demandes-changed";

const fakeNames = [
  "Afi Exemple", "Koffi Test", "Sena Démo", "Ayo Modèle", "Mina Fictive",
  "Toni Essai", "Lila Exemple", "Noé Démonstration", "Ema Test", "Yao Modèle",
  "Nora Fictive", "Sami Exemple", "Ina Démo", "Léon Test", "Malo Essai",
];
const fakePlaces = ["Cotonou", "Porto-Novo", "Parakou", "Abomey", "Ouidah"];
const fakeTypes: TypeActe[] = [
  "Naissance", "Mariage", "Résidence", "Naissance", "Décès",
  "Rectification", "Mariage", "Décès", "Résidence", "Naissance",
  "Mariage", "Rectification", "Décès", "Résidence", "Naissance",
];
const fakeStatuses: Statut[] = ["Reçue", "En vérification", "Signature", "Prête", "Rejetée"];
const historyOrder: Statut[] = ["Reçue", "En vérification", "Signature"];

function initialRequests(): Demande[] {
  return fakeNames.map((nom, index) => {
    const statut = fakeStatuses[index % fakeStatuses.length];
    const progression = statut === "Reçue" ? ["Reçue"]
      : statut === "En vérification" ? ["Reçue", "En vérification"]
      : statut === "Signature" ? historyOrder
      : statut === "Prête" ? [...historyOrder, "Prête"]
      : ["Reçue", "En vérification", "Rejetée"];
    const date = new Date(Date.UTC(2026, 11, 1 + index, 10, 0, 0)).toISOString();
    return {
      reference: `DEMO-${String(index + 1).padStart(4, "0")}`,
      nom,
      typeActe: fakeTypes[index],
      date,
      statut,
      historique: progression.map((item, step) => ({
        statut: item as Statut,
        date: new Date(Date.UTC(2026, 11, 1 + index, 10 + step, 0, 0)).toISOString(),
      })),
      dateNaissance: `${String(3 + index).padStart(2, "0")}/04/199${index % 10}`,
      lieuNaissance: fakePlaces[index % fakePlaces.length],
      telephone: `+229 01 00 00 00 ${String(index + 1).padStart(2, "0")}`,
    };
  });
}

function requireBrowserStorage(): Storage {
  if (typeof window === "undefined") {
    throw new Error("Les données de démonstration sont disponibles uniquement dans le navigateur.");
  }
  return window.localStorage;
}

function reportStorageError(action: string, error: unknown): never {
  const reason = error instanceof Error ? error.message : "Erreur inconnue";
  throw new Error(`Impossible de ${action} les données de démonstration : ${reason}`);
}

function notifyChange(): void {
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

function readRequests(): Demande[] {
  try {
    const storage = requireBrowserStorage();
    const serialized = storage.getItem(STORAGE_KEY);
    if (!serialized) {
      const seeded = initialRequests();
      storage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }

    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed) || !parsed.every(isDemande)) {
      throw new Error("Le contenu enregistré n’a pas le format attendu.");
    }
    return parsed;
  } catch (error) {
    return reportStorageError("lire", error);
  }
}

function isDemande(value: unknown): value is Demande {
  if (!value || typeof value !== "object") return false;
  const demande = value as Partial<Demande>;
  return typeof demande.reference === "string"
    && typeof demande.nom === "string"
    && typeof demande.typeActe === "string"
    && TYPES_ACTE.includes(demande.typeActe as TypeActe)
    && typeof demande.date === "string"
    && typeof demande.statut === "string"
    && STATUTS.includes(demande.statut as Statut)
    && Array.isArray(demande.historique)
    && demande.historique.every((entry) => Boolean(entry)
      && typeof entry === "object"
      && typeof entry.date === "string"
      && typeof entry.statut === "string"
      && STATUTS.includes(entry.statut as Statut))
    && typeof demande.dateNaissance === "string"
    && typeof demande.lieuNaissance === "string"
    && typeof demande.telephone === "string";
}

function writeRequests(demandes: Demande[]): void {
  try {
    requireBrowserStorage().setItem(STORAGE_KEY, JSON.stringify(demandes));
    notifyChange();
  } catch (error) {
    return reportStorageError("enregistrer", error);
  }
}

function simulateLatency(): Promise<void> {
  if (typeof window === "undefined") {
    throw new Error("L’API de démonstration est disponible uniquement dans le navigateur.");
  }
  const delay = 300 + Math.floor(Math.random() * 301);
  return new Promise((resolve) => window.setTimeout(resolve, delay));
}

export async function listDemandes(): Promise<Demande[]> {
  await simulateLatency();
  return readRequests();
}

export async function getDemande(reference: string): Promise<Demande | null> {
  await simulateLatency();
  return readRequests().find((demande) => demande.reference === reference) ?? null;
}

export async function createDemande(input: NouvelleDemande): Promise<Demande> {
  await simulateLatency();
  const demandes = readRequests();
  const nextId = demandes.reduce((max, demande) => {
    const match = /^DEMO-(\d{4})$/.exec(demande.reference);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0) + 1;
  const now = new Date().toISOString();
  const created: Demande = {
    ...input,
    reference: `DEMO-${String(nextId).padStart(4, "0")}`,
    date: now,
    statut: "Reçue",
    historique: [{ statut: "Reçue", date: now }],
  };
  writeRequests([created, ...demandes]);
  return created;
}

export async function updateStatut(reference: string, statut: Statut): Promise<Demande> {
  await simulateLatency();
  const demandes = readRequests();
  const index = demandes.findIndex((demande) => demande.reference === reference);
  if (index < 0) throw new Error(`La demande ${reference} est introuvable.`);

  const current = demandes[index];
  if (current.statut === statut) return current;
  const updatedHistory = [...current.historique];
  const addHistoryEntry = (nextStatus: Statut) => {
    if (!updatedHistory.some((entry) => entry.statut === nextStatus)) {
      updatedHistory.push({ statut: nextStatus, date: new Date().toISOString() });
    }
  };
  if (statut === "Prête") {
    for (const step of ["Reçue", "En vérification", "Signature", "Prête"] as const) {
      addHistoryEntry(step);
    }
  } else if (statut === "Rejetée") {
    addHistoryEntry("Reçue");
    addHistoryEntry("En vérification");
    addHistoryEntry("Rejetée");
  } else {
    addHistoryEntry(statut);
  }
  const updated = {
    ...current,
    statut,
    historique: updatedHistory,
  };
  const next = [...demandes];
  next[index] = updated;
  writeRequests(next);
  return updated;
}

export async function resetDemo(): Promise<void> {
  await simulateLatency();
  writeRequests(initialRequests());
  clearDraft();
}

export function computeStats(demandes: Demande[]): StatistiquesDemandes {
  const parStatut = Object.fromEntries(STATUTS.map((statut) => [
    statut,
    demandes.filter((demande) => demande.statut === statut).length,
  ])) as Record<Statut, number>;
  const parType = Object.fromEntries(TYPES_ACTE.map((typeActe) => [
    typeActe,
    demandes.filter((demande) => demande.typeActe === typeActe).length,
  ])) as Record<TypeActe, number>;
  return { total: demandes.length, parStatut, parType };
}

export function getDraft(): BrouillonDemande | null {
  try {
    const serialized = requireBrowserStorage().getItem(DRAFT_KEY);
    if (!serialized) return null;
    const draft: unknown = JSON.parse(serialized);
    if (!isBrouillon(draft)) throw new Error("Le brouillon enregistré est invalide.");
    return draft;
  } catch (error) {
    return reportStorageError("lire le brouillon", error);
  }
}

function isBrouillon(value: unknown): value is BrouillonDemande {
  if (!value || typeof value !== "object") return false;
  const draft = value as Record<string, unknown>;
  const textFields = ["nom", "lieuNaissance", "dateNaissance", "telephone"];
  return textFields.every((field) => draft[field] === undefined || typeof draft[field] === "string")
    && (draft.typeActe === undefined || (typeof draft.typeActe === "string" && TYPES_ACTE.includes(draft.typeActe as TypeActe)));
}

export function saveDraft(draft: BrouillonDemande): void {
  try {
    requireBrowserStorage().setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    return reportStorageError("enregistrer le brouillon", error);
  }
}

export function clearDraft(): void {
  try {
    requireBrowserStorage().removeItem(DRAFT_KEY);
  } catch (error) {
    return reportStorageError("effacer le brouillon", error);
  }
}

export function subscribeToDemandes(onChange: () => void): () => void {
  if (typeof window === "undefined") {
    throw new Error("Les demandes de démonstration sont disponibles uniquement dans le navigateur.");
  }
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
