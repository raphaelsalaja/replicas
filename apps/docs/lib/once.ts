import { readFile } from "node:fs/promises";
import { cache } from "react";

/**
 * Loads something once for each key and hands the same value to everyone after. A build draws thousands of pages from
 * the same few files, and they can't change under it. In dev they can, so there it only lasts for one request. What
 * failed to load isn't kept, so the next page tries again.
 */
export const once: <Key extends string, Value>(load: (key: Key) => Value) => (key: Key) => Value =
  process.env.NODE_ENV === "production"
    ? (load) => {
        const loaded = new Map<string, ReturnType<typeof load>>();
        return (key) => {
          if (loaded.has(key)) return loaded.get(key)!;
          const value = load(key);
          loaded.set(key, value);
          if (value instanceof Promise) value.catch(() => loaded.delete(key));
          return value;
        };
      }
    : cache;

/** Nothing when there is no such file. Any other trouble reading it is thrown, or `once` would keep it as nothing. */
export const readIfThere = (file: string) =>
  readFile(file, "utf8").catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return undefined;
    throw error;
  });
