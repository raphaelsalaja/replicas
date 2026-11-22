import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

const folderIcon = (
  <svg viewBox="0 0 16 16" fill="none">
    <path
      d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5a1.5 1.5 0 0 1 1.5 1.5v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
  </svg>
);

const fileIcon = (
  <svg viewBox="0 0 16 16" fill="none">
    <path
      d="M4 2.5h5l3 3v8a.5.5 0 0 1-.5.5h-7.5a.5.5 0 0 1-.5-.5v-10.5a.5.5 0 0 1 .5-.5zM9 2.5v3h3"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
  </svg>
);

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-file-tree", className)} {...props} />;
}

type FolderProps = Omit<BaseCollapsible.Root.Props, "className"> & {
  className?: string;
  name: ReactNode;
  icon?: ReactNode;
};

function Folder({ className, name, icon = folderIcon, children, ...props }: FolderProps) {
  return (
    <BaseCollapsible.Root className={join("ui-file-tree-folder", className)} {...props}>
      <BaseCollapsible.Trigger className="ui-file-tree-row ui-file-tree-folder-trigger">
        <svg className="ui-file-tree-chevron" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="ui-file-tree-icon" aria-hidden>{icon}</span>
        <span className="ui-file-tree-name">{name}</span>
      </BaseCollapsible.Trigger>
      <BaseCollapsible.Panel className="ui-file-tree-children">{children}</BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}

type FileProps = Omit<ComponentProps<"button">, "name"> & {
  name: ReactNode;
  icon?: ReactNode;
  selected?: boolean;
  change?: "added" | "modified" | "deleted" | "renamed";
  stats?: ReactNode;
};

function File({ className, name, icon = fileIcon, selected = false, change, stats, ...props }: FileProps) {
  return (
    <button
      type="button"
      className={join("ui-file-tree-row ui-file-tree-file", className)}
      data-selected={selected || undefined}
      data-change={change}
      aria-current={selected || undefined}
      {...props}
    >
      <span className="ui-file-tree-icon" aria-hidden>{icon}</span>
      <span className="ui-file-tree-name">{name}</span>
      {stats ? <span className="ui-file-tree-stats">{stats}</span> : null}
    </button>
  );
}

function Additions({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-file-tree-additions", className)} {...props} />;
}

function Deletions({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-file-tree-deletions", className)} {...props} />;
}

export const FileTree = {
  Root,
  Folder,
  File,
  Additions,
  Deletions,
};
