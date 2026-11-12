import { Minus, Plus } from 'lucide-react';
import { MAX_QTY } from '../../state/cartReducer';

interface Props {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
  size?: 'sm' | 'md';
}

/** Accessible − / + quantity control with a live value. */
export function QuantityStepper({ value, onChange, label, min = 1, size = 'md' }: Props) {
  const h = size === 'sm' ? 'h-10' : 'h-12';
  const btn = `inline-grid ${size === 'sm' ? 'w-10' : 'w-12'} place-items-center transition-colors hover:bg-ink/5 disabled:opacity-30 disabled:hover:bg-transparent`;
  return (
    <div role="group" aria-label={label} className={`inline-flex ${h} items-stretch overflow-hidden rounded-full border border-ink/15`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Decrease ${label}`}>
        <Minus size={14} strokeWidth={1.5} aria-hidden />
      </button>
      <output aria-live="polite" className="grid min-w-9 place-items-center text-sm tabular-nums">
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label={`Increase ${label}`}>
        <Plus size={14} strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  );
}
