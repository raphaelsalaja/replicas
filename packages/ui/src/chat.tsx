import { Button as SdkButton } from "@ui-sdk/react/button";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { join } from "./utils";

type ChatState = {
  viewport: RefObject<HTMLDivElement | null>;
  atBottom: boolean;
  setAtBottom: (atBottom: boolean) => void;
};

const ChatContext = createContext<ChatState | null>(null);

function useChat() {
  const chat = useContext(ChatContext);
  if (!chat) throw new Error("Chat parts must be inside Chat.Root.");
  return chat;
}

function Root({ className, ...props }: ComponentProps<"div">) {
  const viewport = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);
  const value = useMemo(() => ({ viewport, atBottom, setAtBottom }), [atBottom]);
  return (
    <ChatContext value={value}>
      <div className={join("ui-chat", className)} {...props} />
    </ChatContext>
  );
}

function Viewport({ className, children, onScroll, ...props }: ComponentProps<"div">) {
  const { viewport, setAtBottom } = useChat();
  const content = useRef<HTMLDivElement>(null);
  const stuck = useRef(true);

  useEffect(() => {
    const element = viewport.current;
    if (!element || !content.current) return;
    element.scrollTop = element.scrollHeight;
    const observer = new ResizeObserver(() => {
      if (stuck.current) element.scrollTop = element.scrollHeight;
    });
    observer.observe(content.current);
    return () => observer.disconnect();
  }, [viewport]);

  return (
    <div
      ref={viewport}
      className={join("ui-chat-viewport", className)}
      onScroll={(event) => {
        const element = event.currentTarget;
        const bottom = element.scrollHeight - element.scrollTop - element.clientHeight < 8;
        stuck.current = bottom;
        setAtBottom(bottom);
        onScroll?.(event);
      }}
      {...props}
    >
      <div ref={content} className="ui-chat-content">
        {children}
      </div>
    </div>
  );
}

function ScrollButton({ className, children, ...props }: Omit<ComponentProps<typeof SdkButton>, "className"> & { className?: string }) {
  const { viewport, atBottom } = useChat();
  if (atBottom) return null;
  return (
    <SdkButton
      className={join("ui-chat-scroll-button", className)}
      aria-label="Scroll to latest message"
      onClick={() => viewport.current?.scrollTo({ top: viewport.current.scrollHeight, behavior: "smooth" })}
      {...props}
    >
      {children ?? (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </SdkButton>
  );
}

function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-chat-header", className)} {...props} />;
}

function Title({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={join("ui-chat-title", className)} {...props} />;
}

function Footer({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-chat-footer", className)} {...props} />;
}

function Disclaimer({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-chat-disclaimer", className)} {...props} />;
}

function Typing({ className, ...props }: Omit<ComponentProps<"span">, "children">) {
  return (
    <span role="status" aria-label="Thinking" className={join("ui-chat-typing", className)} {...props}>
      <span className="ui-chat-typing-dot" />
      <span className="ui-chat-typing-dot" />
      <span className="ui-chat-typing-dot" />
    </span>
  );
}

function Empty({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-chat-empty", className)} {...props} />;
}

function EmptyTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={join("ui-chat-empty-title", className)} {...props} />;
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={join("ui-chat-empty-description", className)} {...props} />;
}

export const Chat = {
  Root,
  Header,
  Title,
  Viewport,
  ScrollButton,
  Typing,
  Footer,
  Disclaimer,
  Empty,
  EmptyTitle,
  EmptyDescription,
};
