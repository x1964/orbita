"use client";

import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function Toaster() {
  const { toasts } = useToast();
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm">
      {toasts.map(t => (
        <div
          key={t.id}
          className={cn(
            "rounded-xl border p-4 shadow-lg transition-all",
            t.open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2",
            t.variant === "destructive"
              ? "border-destructive bg-destructive text-destructive-foreground"
              : "border-border bg-card text-foreground"
          )}
        >
          {t.title && <p className="font-semibold text-sm">{t.title}</p>}
          {t.description && <p className="text-sm opacity-80 mt-1">{t.description}</p>}
        </div>
      ))}
    </div>
  );
}
