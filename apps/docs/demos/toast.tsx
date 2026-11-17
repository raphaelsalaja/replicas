"use client";

import { Button, Toast } from "@replicas/ui";
import { useRef } from "react";

function CreateIssue() {
  const toastManager = Toast.useToastManager();
  const issue = useRef(12);

  const create = () => {
    toastManager.add({
      title: `Issue PGD-${issue.current} created`,
      description: "Fix sync on reconnect",
      actionProps: { children: "View issue" },
    });
    issue.current += 1;
  };

  return (
    <Button variant="primary" onClick={create}>
      Create issue
    </Button>
  );
}

export default function ToastDemo() {
  return (
    <Toast.Provider>
      <CreateIssue />
    </Toast.Provider>
  );
}
