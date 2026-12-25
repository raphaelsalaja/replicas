"use client";

import { Button, Toast } from "@replicas/ui";

function SaveChanges() {
  const toastManager = Toast.useToastManager();

  const save = () => {
    toastManager.add({
      title: "Changes saved",
      description: "Your profile has been updated.",
      action: { label: "Undo" },
    });
  };

  return (
    <Button variant="primary" onClick={save}>
      Save changes
    </Button>
  );
}

export default function ToastDemo() {
  return (
    <Toast.Provider>
      <SaveChanges />
    </Toast.Provider>
  );
}
