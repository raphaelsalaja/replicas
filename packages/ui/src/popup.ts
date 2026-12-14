"use client";

import { useEffect, useState } from "react";
import { usePortalContainer } from "./portal";

export function usePopupContainer() {
  const container = usePortalContainer();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!container || !ready) return undefined;
  if (typeof container === "object" && "current" in container) return container.current ?? undefined;
  return container;
}
