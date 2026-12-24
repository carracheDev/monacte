"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiteHeader } from "@/components/site-header";
import { getDraft, saveDraft, TYPES_ACTE, type TypeActe } from "@/lib/mockApi";
import { useToast } from "@/components/toast-provider";

const schema = z.object({
  nom: z.string().trim().min(2, "Saisissez un nom fictif."),
  lieuNaissance: z.string().trim().min(2, "Saisissez un lieu fictif."),
  dateNaissance: z.string().refine((value) => {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return false;
    const [day, month, year] = value.split("/").map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  }, "Cette date n’existe pas. Exemple : 28/02/1998."),
  telephone: z.string().trim().min(8, "Saisissez un numéro fictif valide."),
  typeActe: z.enum(TYPES_ACTE),
});

type FormValues = z.infer<typeof schema>;

const defaults: FormValues = {
  nom: "Afi Exemple",
  lieuNaissance: "Cotonou",
  dateNaissance: "28/02/1998",
  telephone: "+229 01 00 00 00 01",
  typeActe: "Naissance",
};

export default function FormulairePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [draftStatus, setDraftStatus] = useState("Brouillon enregistré automatiquement.");
  const [formError, setFormError] = useState("");
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: defaults,
  });
  const values = useWatch({ control: form.control });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = getDraft();
        if (saved) {
          form.reset(saved);
        } else {
          const requestedType = new URLSearchParams(window.location.search).get("type");
          if (requestedType && TYPES_ACTE.includes(requestedType as TypeActe)) {
            form.setValue("typeActe", requestedType as TypeActe);
          }
        }
      } catch (error) {
        setDraftStatus(error instanceof Error ? error.message : "Le brouillon n’a pas pu être lu.");
      } finally {
        setDraftLoaded(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [form]);

  useEffect(() => {
    if (!draftLoaded) return;
    try {
      saveDraft(values);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Le brouillon n’a pas pu être enregistré.";
      window.setTimeout(() => setDraftStatus(message), 0);
    }
  }, [draftLoaded, values]);

  const submit = form.handleSubmit(
    (data) => {
      try {
        saveDraft(data);
        toast({ kind: "success", title: "Informations vérifiées", description: "Votre brouillon fictif est enregistré. Vous pouvez encore le modifier." });
        router.push("/recapitulatif");
      } catch (error) {
        const message = error instanceof Error ? error.message : "Le brouillon n’a pas pu être enregistré.";
        setFormError(message);
        toast({ kind: "error", title: "Enregistrement impossible", description: message });
      }
    },
    (errors) => {
      const firstError = Object.values(errors).find((fieldError) => fieldError?.message)?.message;
      toast({
        kind: "error",
        title: "Vérifiez le formulaire",
        description: typeof firstError === "string" ? firstError : "Corrigez les champs signalés avant de continuer.",
      });
    },
  );

  function preserveDraft() {
    try {
      saveDraft(form.getValues());
    } catch (error) {
      const message = error instanceof Error ? error.message : "Le brouillon n’a pas pu être enregistré.";
      setDraftStatus(message);
      toast({ kind: "error", title: "Brouillon non enregistré", description: message });
    }
  }

  const fields = [
    { name: "nom", label: "Nom complet", type: "text" },
    { name: "lieuNaissance", label: "Lieu de naissance", type: "text" },
    { name: "dateNaissance", label: "Date de naissance", type: "text" },
    { name: "telephone", label: "Téléphone", type: "tel" },
  ] as const;

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pb-10 pt-4 md:px-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[40px] leading-[1.2] font-bold">Vos informations</h1>
            <p aria-live="polite" className="mt-2 text-sm text-slate-600">{draftStatus}</p>
            <p className="mt-1 text-sm font-bold text-rose-800">N’entrez aucune donnée réelle.</p>
          </div>
          <ol className="flex gap-4 text-sm" aria-label="Étapes">
            {["Acte", "Informations", "Vérification"].map((label, index) => (
              <li key={label} className={index === 1 ? "font-bold text-violet-700" : "text-slate-500"}><span className="mr-2 inline-grid size-7 place-items-center rounded-full border">{index + 1}</span>{label}</li>
            ))}
          </ol>
        </div>
        <form onSubmit={submit} className="max-w-[760px] rounded-[24px] border border-slate-200 bg-white p-6 md:p-8" noValidate>
          {formError && <p role="alert" className="mb-5 text-sm font-bold text-rose-700">{formError}</p>}
          <div className="grid gap-6 md:grid-cols-2">
            {fields.map(({ name, label, type }) => (
              <label key={name} className="grid gap-2 text-sm font-bold text-slate-700">
                {label}
                <input type={type} {...form.register(name)} aria-invalid={!!form.formState.errors[name]} aria-describedby={`${name}-error`} className="h-12 rounded-xl border border-slate-300 px-4 font-normal text-slate-900" />
                {form.formState.errors[name] && <span id={`${name}-error`} role="alert" className="text-sm font-normal text-rose-700">{form.formState.errors[name]?.message}</span>}
              </label>
            ))}
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Type d’acte
              <select {...form.register("typeActe")} className="h-12 rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-900">
                {TYPES_ACTE.map((typeActe) => <option key={typeActe} value={typeActe}>{typeActe}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-8 flex justify-between">
            <Link href="/demarches" onClick={preserveDraft} className="grid h-12 place-items-center rounded-full bg-slate-100 px-7 font-bold">Retour</Link>
            <button type="submit" disabled={!draftLoaded || form.formState.isSubmitting} className="h-12 rounded-full bg-gradient-to-r from-violet-700 to-blue-600 px-7 font-bold text-white disabled:opacity-60">
              {form.formState.isSubmitting ? "Enregistrement…" : "Continuer"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
