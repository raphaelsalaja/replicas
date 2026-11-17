import Link from "next/link";
import { styles } from "@/lib/styles";

export const metadata = { title: "Quick Start" };

export default function QuickStart() {
  return (
    <>
      <main className="content">
        <h1>Quick Start</h1>
        <p className="subtitle">Base UI components rebuilt in the style of real apps.</p>

        <h2 id="styles">Styles</h2>
        <p>
          Every style shares one set of Base UI components from <code>@replicas/ui</code>. Each app ships only its
          tokens and a stylesheet, measured from the running app. Pick one with the switcher in the sidebar and every
          demo restyles in place.
        </p>
        <ul>
          {Object.entries(styles).map(([id, { name }]) => (
            <li key={id}>
              <code>@replicas/{id}</code> {name}
            </li>
          ))}
        </ul>

        <h2 id="usage">Usage</h2>
        <p>Import a stylesheet once, set the style on the root element, then use the components.</p>
        <pre className="code">{`import "@replicas/linear/styles.css";
import { Button, Menu } from "@replicas/ui";

<html data-style="linear" data-theme="light">`}</pre>

        <p>
          Start with <Link href="/components/button">Button</Link> or pick any component from the sidebar.
        </p>
      </main>
      <aside className="toc" aria-label="On this page">
        <a href="#">(Top)</a>
        <a href="#styles">Styles</a>
        <a href="#usage">Usage</a>
      </aside>
    </>
  );
}
