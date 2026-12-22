"use client";

import { Toast as SdkToast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle, createToaster } from "@ui-sdk/react/toast";
import { createContext, type ReactNode, use, useState } from "react";

type ToastOptions = {
  title: string;
  description?: string;
  icon?: ReactNode;
  actionProps?: { children?: ReactNode };
};

type Manager = {
  add: (toast: ToastOptions) => void;
};

const Context = createContext<Manager | null>(null);

function Provider({ children }: { children: ReactNode }) {
  const [toaster] = useState(() => createToaster());
  const manager: Manager = {
    add: (toast) => {
      toaster(toast.title, {
        description: toast.description,
        data: toast.icon,
        action: toast.actionProps?.children ? { label: toast.actionProps.children } : undefined,
      });
    },
  };

  return (
    <Context value={manager}>
      {children}
      <ToastRegion toaster={toaster} className="ui-toast-viewport">
        {({ data: icon }: { data?: unknown }) => (
          <SdkToast className="ui-toast">
            <div className="ui-toast-content">
              {icon ? <span className="ui-toast-icon">{icon as ReactNode}</span> : null}
              <div className="ui-toast-text">
                <ToastTitle className="ui-toast-title" />
                <ToastDescription className="ui-toast-description" />
              </div>
              <ToastAction className="ui-toast-action" />
              <ToastClose className="ui-toast-close" aria-label="Dismiss">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </ToastClose>
            </div>
          </SdkToast>
        )}
      </ToastRegion>
    </Context>
  );
}

function useToastManager() {
  const manager = use(Context);
  if (!manager) throw new Error("Toast.useToastManager must be used inside Toast.Provider.");
  return manager;
}

export const Toast = {
  Provider,
  useToastManager,
  createToastManager: createToaster,
};
