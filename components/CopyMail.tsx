"use client";
import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/site";

export default function CopyMail() {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 3500);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setState("ok"); } catch { setState("fail"); }
  };
  return (
    <>
      <button className="btn btn-plain" type="button" onClick={copy}>{state === "ok" ? "Adresă copiată" : "Copiați adresa"}</button>
      <span role="status">
        {state === "ok" && <span className="sr">Adresa de e-mail a fost copiată.</span>}
        {state === "fail" && "Nu am putut copia. Selectați adresa de mai sus."}
      </span>
    </>
  );
}
