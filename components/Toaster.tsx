"use client";

import { useToast } from "@/hooks/useToast";

const toneStyles: Record<string, string> = {
  success: "bg-ledger text-white",
  error: "bg-danger text-white",
  info: "bg-ink text-white",
};

export default function Toaster() {
  const { toasts } = useToast();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 items-end">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`${toneStyles[t.tone]} px-4 py-2.5 rounded-card shadow-lift text-sm font-body animate-[fadein_0.2s_ease-out] max-w-xs`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
