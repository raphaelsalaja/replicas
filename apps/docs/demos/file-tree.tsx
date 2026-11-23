"use client";

import { FileTree } from "@replicas/ui";
import { useState } from "react";

export default function FileTreeDemo() {
  const [selected, setSelected] = useState("app/page.tsx");
  const file = (path: string, name: string, change?: "added" | "modified" | "deleted", added?: number, removed?: number) => (
    <FileTree.File
      name={name}
      change={change}
      selected={selected === path}
      onClick={() => setSelected(path)}
      stats={
        change ? (
          <>
            {added ? <FileTree.Additions>+{added}</FileTree.Additions> : null}
            {removed ? <FileTree.Deletions>−{removed}</FileTree.Deletions> : null}
          </>
        ) : undefined
      }
    />
  );

  return (
    <FileTree.Root style={{ width: "100%", maxWidth: 300 }}>
      <FileTree.Folder name="app" defaultOpen>
        <FileTree.Folder name="api" defaultOpen>
          {file("app/api/route.ts", "route.ts", "modified", 12, 3)}
        </FileTree.Folder>
        {file("app/layout.tsx", "layout.tsx")}
        {file("app/page.tsx", "page.tsx", "modified", 4, 1)}
        {file("app/theme.ts", "theme.ts", "added", 38)}
      </FileTree.Folder>
      <FileTree.Folder name="components">
        {file("components/button.tsx", "button.tsx")}
      </FileTree.Folder>
      {file("package.json", "package.json")}
    </FileTree.Root>
  );
}
