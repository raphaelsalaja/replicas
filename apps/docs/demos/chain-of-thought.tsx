"use client";

import { ChainOfThought } from "@replicas/ui";

const search = (
  <svg viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10.25 10.25L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const file = (
  <svg viewBox="0 0 16 16" fill="none">
    <path d="M4 2.5h5l3 3v8H4zM9 2.5v3h3" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
  </svg>
);

const check = (
  <svg viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.25" />
    <path d="M5.5 8.25l1.75 1.75 3.25-3.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ChainOfThoughtDemo() {
  return (
    <ChainOfThought.Root defaultOpen style={{ width: "100%", maxWidth: 420 }}>
      <ChainOfThought.Trigger description="3 steps">Researched the image cache</ChainOfThought.Trigger>
      <ChainOfThought.Content>
        <ChainOfThought.Step icon={file} label="Read the build log" description="Image optimisation took 3m 48s." />
        <ChainOfThought.Step icon={search} label="Searched the web for image cache keys">
          <ChainOfThought.SearchResults>
            <ChainOfThought.SearchResult>nextjs.org</ChainOfThought.SearchResult>
            <ChainOfThought.SearchResult>github.com</ChainOfThought.SearchResult>
            <ChainOfThought.SearchResult>vercel.com</ChainOfThought.SearchResult>
          </ChainOfThought.SearchResults>
        </ChainOfThought.Step>
        <ChainOfThought.Step icon={check} label="The cache key includes the commit hash" />
      </ChainOfThought.Content>
    </ChainOfThought.Root>
  );
}
