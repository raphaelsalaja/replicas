import { Toast as BaseToast } from "@base-ui/react/toast";
import { usePortalContainer } from "./portal";

function List() {
  const { toasts } = BaseToast.useToastManager();

  return toasts.map((toast) => (
    <BaseToast.Root key={toast.id} toast={toast} className="ui-toast">
      <BaseToast.Content className="ui-toast-content">
        <div className="ui-toast-text">
          <BaseToast.Title className="ui-toast-title" />
          <BaseToast.Description className="ui-toast-description" />
        </div>
        <BaseToast.Action className="ui-toast-action" />
        <BaseToast.Close className="ui-toast-close" aria-label="Dismiss">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  ));
}

function Provider({ children, ...props }: BaseToast.Provider.Props) {
  return (
    <BaseToast.Provider {...props}>
      {children}
      <BaseToast.Portal container={usePortalContainer()}>
        <BaseToast.Viewport className="ui-toast-viewport">
          <List />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

export const Toast = {
  Provider,
  useToastManager: BaseToast.useToastManager,
  createToastManager: BaseToast.createToastManager,
};
