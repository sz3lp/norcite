"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintSummaryButton() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => window.print()}
      className="no-print"
    >
      <span className="inline-flex items-center gap-1.5">
        <Printer className="h-3.5 w-3.5" aria-hidden="true" />
        Print Due-Diligence Sheet
      </span>
    </Button>
  );
}
