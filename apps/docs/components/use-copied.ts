import { useRef, useState } from "react";

// Copies text and holds a label that says so for a moment. A browser can refuse the clipboard, and then there is none.
export function useCopied() {
  const [copied, setCopied] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = (text: string, label = "Copied") =>
    navigator.clipboard.writeText(text).then(
      () => {
        clearTimeout(timer.current);
        setCopied(label);
        timer.current = setTimeout(() => setCopied(undefined), 1500);
      },
      () => {},
    );

  return { copied, copy };
}
