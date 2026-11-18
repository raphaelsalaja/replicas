"use client";

import { createContext, type ReactNode, type RefObject, use } from "react";

type Container = HTMLElement | null | RefObject<HTMLElement | null>;

const Context = createContext<Container | undefined>(undefined);

export function PortalContainer({ container, children }: { container: Container; children: ReactNode }) {
  return <Context value={container}>{children}</Context>;
}

export const usePortalContainer = () => use(Context);
