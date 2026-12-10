"use client";

import { useState } from "react";
import { Pencil, Save } from "lucide-react";
import { STORE_THEMES, darkenHex, type StoreTheme, type ThemeChoice } from "@/lib/store-themes";
import { cn } from "@/lib/utils";

function Preview({ theme, color }: { theme: StoreTheme; color: string }) {
  const dark = theme.mood === "dark";
  return (
    <div
      className="relative aspect-[16/10] overflow-hidden rounded-xl"
      style={{ background: theme.canvas, color: dark ? "#fafafa" : "#1f2937" }}
    >
      <div className="flex h-6 items-center justify-between px-2 text-[8px]" style={{ background: theme.header }}>
        <span className="flex items-center gap-1 font-extrabold uppercase tracking-tight" style={{ color: "#0F182C" }}>
          NOFIANO
          <span className="inline-block h-1.5 w-3 rounded-full" style={{ background: color }} />
        </span>
        <span className="rounded px-1.5 py-0.5 text-white" style={{ background: color }}>
          Shop
        </span>
      </div>
      <div className="grid h-[calc(100%-1.5rem)] grid-cols-[1.2fr_0.8fr] gap-1 p-1.5">
        <div
          className="relative overflow-hidden rounded-md bg-cover bg-center"
          style={{ backgroundImage: `url(${theme.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          <p className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-bold leading-tight text-white">
            {theme.headline}
          </p>
        </div>
        <div className="grid grid-rows-2 gap-1">
          <div className="rounded-md" style={{ background: theme.panel }} />
          <div className="rounded-md" style={{ background: color, opacity: 0.85 }} />
        </div>
      </div>
    </div>
  );
}

export function ThemeBoard({ initial }: { initial: ThemeChoice }) {
  const [choice, setChoice] = useState<ThemeChoice>(initial);
  const [saved, setSaved] = useState<ThemeChoice>(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const dirty = choice.id !== saved.id || choice.color !== saved.color;

  function pickTheme(theme: StoreTheme) {
    setChoice({
      id: theme.id,
      color: theme.colors.includes(choice.color) ? choice.color : theme.colors[0],
    });
  }

  async function save() {
    setBusy(true);
    const res = await fetch("/api/admin/theme", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(choice),
    });
    setBusy(false);
    if (!res.ok) {
      setMsg("Could not save theme.");
      return;
    }
    setSaved(choice);
    setMsg("Theme saved. Storefront will use it on the next load.");
    document.documentElement.style.setProperty("--color-brand", choice.color);
    document.documentElement.style.setProperty("--color-brand-dark", darkenHex(choice.color));
    document.documentElement.style.setProperty("--color-gold", choice.color);
  }

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-[#2b2f33]">Manage Themes</h1>
          <p className="mt-1 text-xs text-[#9aa0a6]">
            Home <span className="text-brand">{" > "}Themes</span>
          </p>
        </div>
        <button
          type="button"
          disabled={!dirty || busy}
          onClick={save}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#22c55e] px-4 text-sm font-semibold text-white disabled:opacity-50"
        >
          <Save size={15} /> Save Changes
        </button>
      </div>
      {msg ? <p className="mb-4 text-sm text-[#6b7280]">{msg}</p> : null}

      <h2 className="mb-4 text-lg font-semibold text-[#2b2f33]">Themes</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STORE_THEMES.map((theme) => {
          const active = choice.id === theme.id;
          const color = active ? choice.color : theme.colors[0];
          return (
            <article
              key={theme.id}
              className={cn(
                "rounded-2xl border-2 bg-white p-3 shadow-sm transition",
                active ? "border-[#86efac]" : "border-[#eef0f2]",
              )}
            >
              <button type="button" className="block w-full text-left" onClick={() => pickTheme(theme)}>
                <Preview theme={theme} color={color} />
              </button>
              <div className="mt-3 flex items-end justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#2b2f33]">{theme.name}</p>
                  <p className="text-[11px] text-[#9aa0a6]">Select Sub-Color</p>
                  <div className="mt-2 flex gap-1.5">
                    {theme.colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-label={c}
                        onClick={() => setChoice({ id: theme.id, color: c })}
                        className={cn(
                          "h-5 w-5 rounded-full border border-black/10",
                          active && choice.color === c ? "ring-2 ring-offset-1 ring-[#16a34a]" : "",
                        )}
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
                {active ? (
                  <span className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#22d3ee] px-2.5 text-xs font-semibold text-white">
                    <Pencil size={12} /> Edit
                  </span>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
