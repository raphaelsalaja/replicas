import type { ComponentProps, ReactNode } from "react";
import { join } from "./utils";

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
  return <div className={join("ui-files-changed", className)} {...props} />;
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-files-changed-header", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-files-changed-title", className)} {...props} />;
}

function Additions({ className, children, ...props }: ComponentProps<"span">) {
  return (
    <span className={join("ui-files-changed-additions", className)} {...props}>
      +{children}
    </span>
  );
}

function Deletions({ className, children, ...props }: ComponentProps<"span">) {
  return (
    <span className={join("ui-files-changed-deletions", className)} {...props}>
      −{children}
    </span>
  );
}

function Actions({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-files-changed-actions", className)} {...props} />;
}

function List({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={join("ui-files-changed-list", className)} {...props} />;
}

type FileProps = Omit<ComponentProps<"li">, "children"> & {
  path: string;
  icon?: ReactNode;
  change?: "added" | "modified" | "deleted" | "renamed";
  additions?: number;
  deletions?: number;
};

function File({ className, path, icon = fileIcon, change = "modified", additions, deletions, ...props }: FileProps) {
  const slash = path.lastIndexOf("/");
  return (
    <li className={join("ui-files-changed-file", className)} data-change={change} {...props}>
      <span className="ui-files-changed-icon" aria-hidden>
        {icon}
      </span>
      <span className="ui-files-changed-path">
        {slash === -1 ? null : <span className="ui-files-changed-directory">{path.slice(0, slash + 1)}</span>}
        <span className="ui-files-changed-name">{path.slice(slash + 1)}</span>
      </span>
      <span className="ui-files-changed-stats">
        {additions ? <Additions>{additions}</Additions> : null}
        {deletions ? <Deletions>{deletions}</Deletions> : null}
      </span>
    </li>
  );
}

export const FilesChanged = {
  Root,
  Header,
  Title,
  Additions,
  Deletions,
  Actions,
  List,
  File,
};
