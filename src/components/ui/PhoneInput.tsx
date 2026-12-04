import { useEffect, useMemo, useRef, useState } from "react";
import { COUNTRIES, DEFAULT_COUNTRY, type Country, findCountryByCode } from "@/lib/countries";

type Props = {
  countryCode: string;
  localNumber: string;
  onChange: (next: { countryCode: string; localNumber: string }) => void;
  id?: string;
  invalid?: boolean;
  describedBy?: string;
};

export function PhoneInput({ countryCode, localNumber, onChange, id, invalid, describedBy }: Props) {
  const country = findCountryByCode(countryCode) ?? DEFAULT_COUNTRY;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [query]);

  function select(c: Country) {
    onChange({ countryCode: c.code, localNumber });
    setOpen(false);
    setQuery("");
  }

  function onNumber(e: React.ChangeEvent<HTMLInputElement>) {
    // keep only digits and spaces for display
    const cleaned = e.target.value.replace(/[^\d\s]/g, "");
    onChange({ countryCode, localNumber: cleaned });
  }

  return (
    <div className="relative" ref={ref}>
      <div
        className="flex items-stretch rounded-xl bg-white text-[var(--ms-nuit)] transition-shadow focus-within:shadow-[inset_0_0_0_2px_var(--ms-nuit),0_0_0_3px_var(--ms-jaune)]"
        style={invalid ? { boxShadow: "inset 0 0 0 2px #c2261d" } : undefined}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-[3.25rem] items-center gap-2 pl-4 pr-3 text-base shrink-0 border-r border-[var(--ms-trait)]"
          aria-label={`Indicatif du pays : ${country.name} ${country.dial}. Changer`}
          aria-expanded={open}
          aria-haspopup="listbox"
        >
          <span className="text-xl leading-none" aria-hidden>{country.flag}</span>
          <span className="text-sm tabular-nums text-[var(--ms-ardoise)]">{country.dial}</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="text-muted-foreground">
            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          value={localNumber}
          onChange={onNumber}
          placeholder="612 345 678"
          autoComplete="tel-national"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base focus:outline-none placeholder:text-[#7b7f92]"
        />
      </div>

      {open && (
        <div
          className="absolute z-50 mt-2 w-full max-w-sm rounded-xl border bg-white text-[var(--ms-nuit)] shadow-xl overflow-hidden"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="p-2 border-b" style={{ borderColor: "var(--color-border)" }}>
            <input
              autoFocus
              aria-label="Rechercher un pays"
              onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un pays…"
              className="w-full rounded-md px-3 py-2 text-sm bg-transparent focus:outline-none border"
              style={{ borderColor: "var(--color-border)" }}
            />
          </div>
          <ul className="max-h-64 overflow-y-auto" role="listbox" aria-label="Pays" data-lenis-prevent>
            {filtered.map((c) => (
              <li key={c.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={c.code === country.code}
                  onClick={() => select(c)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-muted text-left ${c.code === country.code ? "bg-muted" : ""}`}
                >
                  <span className="text-lg">{c.flag}</span>
                  <span className="flex-1 truncate">{c.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">{c.dial}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-4 text-sm text-muted-foreground text-center">
                Aucun pays trouvé.
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
