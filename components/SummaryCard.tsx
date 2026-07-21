import { ReactNode } from "react";

interface SummaryCardProps {
  label: string;
  value: string;
  sublabel?: string;
  accent?: "ledger" | "clay" | "ink";
  icon?: ReactNode;
}

const accentStyles: Record<string, string> = {
  ledger: "text-ledger-dark bg-ledger-tint",
  clay: "text-clay bg-clay-tint",
  ink: "text-ink bg-rule/40",
};

export default function SummaryCard({
  label,
  value,
  sublabel,
  accent = "ink",
  icon,
}: SummaryCardProps) {
  return (
    <div className="bg-card border border-rule rounded-card px-5 py-4 shadow-card">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">
          {label}
        </p>
        {icon && (
          <span
            className={`inline-flex h-7 w-7 items-center justify-center rounded-md ${accentStyles[accent]}`}
          >
            {icon}
          </span>
        )}
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-ink tabular">
        {value}
      </p>
      {sublabel && (
        <p className="mt-1 text-xs text-ink-faint">{sublabel}</p>
      )}
    </div>
  );
}
