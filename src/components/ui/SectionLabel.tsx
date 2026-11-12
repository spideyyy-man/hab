/** Small editorial section marker: "02 — The story". */
export function SectionLabel({ n, text, className = '' }: { n: string; text: string; className?: string }) {
  return (
    <p className={`label flex items-center gap-4 text-ink-soft ${className}`}>
      <span className="tabular-nums">{n}</span>
      <span aria-hidden className="h-px w-10 bg-current opacity-50" />
      <span>{text}</span>
    </p>
  );
}

/** Specimen label used on botanical plates. */
export function SpecimenLabel({ plate, name, latin }: { plate: string; name: string; latin?: string }) {
  return (
    <div className="inline-flex flex-col gap-1 border-l border-current/30 pl-4">
      <span className="label opacity-70">{plate}</span>
      <span className="display text-2xl leading-none">{name}</span>
      {latin && <span className="text-sm italic opacity-70">{latin}</span>}
    </div>
  );
}
