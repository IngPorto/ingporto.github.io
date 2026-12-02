'use client';

import { Printer } from 'lucide-react';

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-stone bg-cream px-4 text-xs font-medium text-carbon transition-colors hover:bg-sand"
    >
      <Printer className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
