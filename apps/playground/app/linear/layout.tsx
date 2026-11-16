import "@replicas/linear/styles.css";
import { TooltipProvider } from "@replicas/linear";
import type { ReactNode } from "react";

export default function LinearLayout({ children }: { children: ReactNode }) {
  return <TooltipProvider>{children}</TooltipProvider>;
}
