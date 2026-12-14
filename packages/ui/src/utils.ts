import { useEffect, useState } from "react";

export const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

export function useCopy(value: string) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return { copied, copy: () => navigator.clipboard.writeText(value).then(() => setCopied(true), () => {}) };
}
