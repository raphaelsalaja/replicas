import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";

const join = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

function Root({ className, ...props }: Omit<BaseScrollArea.Root.Props, "className"> & { className?: string }) {
  return <BaseScrollArea.Root className={join("ui-scroll-area", className)} {...props} />;
}

function Viewport({ className, ...props }: Omit<BaseScrollArea.Viewport.Props, "className"> & { className?: string }) {
  return <BaseScrollArea.Viewport className={join("ui-scroll-area-viewport", className)} {...props} />;
}

function Scrollbar({
  className,
  ...props
}: Omit<BaseScrollArea.Scrollbar.Props, "className" | "children"> & { className?: string }) {
  return (
    <BaseScrollArea.Scrollbar className={join("ui-scroll-area-scrollbar", className)} {...props}>
      <BaseScrollArea.Thumb className="ui-scroll-area-thumb" />
    </BaseScrollArea.Scrollbar>
  );
}

export const ScrollArea = {
  Root,
  Viewport,
  Content: BaseScrollArea.Content,
  Scrollbar,
  Corner: BaseScrollArea.Corner,
};
