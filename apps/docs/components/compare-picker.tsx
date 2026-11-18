"use client";

import { useRouter } from "next/navigation";

type ComparePickerProps = { slug: string; components: { slug: string; title: string }[] };

export function ComparePicker({ slug, components }: ComparePickerProps) {
  const router = useRouter();

  return (
    <select aria-label="Component" value={slug} onChange={(event) => router.push(`/compare/${event.target.value}`)}>
      {components.map((component) => (
        <option key={component.slug} value={component.slug}>
          {component.title}
        </option>
      ))}
    </select>
  );
}
