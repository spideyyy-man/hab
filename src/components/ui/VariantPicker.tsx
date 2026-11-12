import { useId, useRef, type KeyboardEvent } from 'react';
import type { Variant } from '../../data/products';

interface Props {
  variants: Variant[];
  value: string;
  onChange: (variantId: string) => void;
  /** Accessible group name, e.g. "HAB Rose option". */
  label: string;
  /** Ink colour of the selected chip. */
  ink: string;
  showWeight?: boolean;
}

const NEXT_KEYS = new Set(['ArrowRight', 'ArrowDown']);
const PREV_KEYS = new Set(['ArrowLeft', 'ArrowUp']);

/**
 * WAI-ARIA radio group of variant chips: one tab stop, arrow keys move and select,
 * Home/End jump to the ends. Used by collection cards and the product dialog.
 */
export function VariantPicker({ variants, value, onChange, label, ink, showWeight = false }: Props) {
  const labelId = useId();
  const group = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const idx = variants.findIndex((v) => v.id === value);
    let next = -1;
    if (NEXT_KEYS.has(e.key)) next = (idx + 1) % variants.length;
    else if (PREV_KEYS.has(e.key)) next = (idx - 1 + variants.length) % variants.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = variants.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const id = variants[next].id;
    onChange(id);
    group.current?.querySelector<HTMLButtonElement>(`[data-v="${id}"]`)?.focus();
  };

  return (
    <div style={{ '--chip-ink': ink } as React.CSSProperties}>
      <p id={labelId} className="label mb-3 text-ink-soft">
        Option <span className="sr-only">for {label}</span>
      </p>
      <div ref={group} role="radiogroup" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {variants.map((v) => {
          const checked = v.id === value;
          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              data-v={v.id}
              className="chip"
              onClick={() => onChange(v.id)}
              onKeyDown={onKeyDown}
            >
              {v.label}
              {showWeight && <span className="ml-2 text-xs opacity-70">{v.weightLabel}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
