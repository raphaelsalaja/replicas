"use client";

import "./switcher.js";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ApiReference, partId } from "@/components/api-reference";
import { CodeBlock } from "@/components/code-block";
import { Demo } from "@/components/demo";
import { Examples, visibleExamples } from "@/components/examples";
import { Installation } from "@/components/installation";
import { useStyle } from "@/components/style-provider";
import { StyleSwitcher } from "@/components/style-switcher";
import { Toc } from "@/components/toc";
import { demos } from "@/demos";
import type { ExampleDoc } from "@/lib/docs";
import type { Part } from "@/lib/extras";
import { styles, type StyleId } from "@/lib/styles";

type Doc = { slug: string; title: string; subtitle: string; source: "base-ui" | "replicas"; anatomy?: string; parts: Part[] };
type Props = { components: { slug: string; title: string }[]; doc: Doc; demoCode?: string; examples: ExampleDoc[] };

const exportName = (slug: string) => slug.replace(/(^|-)([a-z])/g, (_, __, letter: string) => letter.toUpperCase());

function Mark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="9" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="5.5" y="5.5" width="9" height="9" rx="2.5" fill="currentColor" />
    </svg>
  );
}

function Nav({ components, slug }: { components: Props["components"]; slug: string }) {
  return (
    <>
      <div className="p-nav-group">
        <span className="p-nav-label">Overview</span>
        <Link href="/overview/quick-start" className="p-nav-link">
          Quick Start
        </Link>
      </div>
      <div className="p-nav-group">
        <span className="p-nav-label">Components</span>
        {components.map((component) => (
          <Link
            key={component.slug}
            href={`/components/${component.slug}`}
            className="p-nav-link"
            aria-current={component.slug === slug ? "page" : undefined}
          >
            {component.title}
          </Link>
        ))}
      </div>
    </>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useStyle();
  return (
    <div className="p-theme" role="group" aria-label="Theme">
      {(["light", "dark"] as const).map((value) => (
        <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}>
          {value === "light" ? "Light" : "Dark"}
        </button>
      ))}
    </div>
  );
}

function StyleSelect() {
  const { style, setStyle } = useStyle();
  return (
    <select className="p-select" aria-label="Style" value={style} onChange={(event) => setStyle(event.target.value as StyleId)}>
      {Object.entries(styles).map(([id, { name }]) => (
        <option key={id} value={id}>
          {name}
        </option>
      ))}
    </select>
  );
}

function StyleChips() {
  const { style, setStyle } = useStyle();
  return (
    <div className="p-chips" role="group" aria-label="Style">
      {Object.entries(styles).map(([id, { name }]) => (
        <button key={id} type="button" aria-pressed={style === id} onClick={() => setStyle(id as StyleId)}>
          {name}
        </button>
      ))}
    </div>
  );
}

function PageToc({ doc, examples }: { doc: Doc; examples: ExampleDoc[] }) {
  return (
    <Toc
      slug={doc.slug}
      examples={examples}
      before={[{ id: "installation", title: "Installation" }, ...(doc.anatomy ? [{ id: "usage", title: "Usage" }] : [])]}
      after={
        doc.parts.length
          ? [
              {
                id: "api-reference",
                title: "API Reference",
                children: doc.parts.map(({ name }) => ({ id: partId(name), title: name })),
              },
            ]
          : []
      }
    />
  );
}

function Article({ doc, demoCode, examples, demo, exampleList }: Omit<Props, "components"> & { demo?: ReactNode; exampleList?: ReactNode }) {
  return (
    <>
      <header className="p-header">
        <h1>{doc.title}</h1>
        <p className="subtitle p-subtitle">{doc.subtitle}</p>
        {doc.source === "base-ui" ? (
          <a className="source" href={`https://base-ui.com/react/components/${doc.slug}`}>
            View on Base UI
          </a>
        ) : (
          <span className="source">Built on Base UI primitives</span>
        )}
      </header>
      {demo ?? <Demo slug={doc.slug} code={demoCode} />}

      <h2 id="installation">Installation</h2>
      <Installation name={exportName(doc.slug)} />

      {doc.anatomy ? (
        <>
          <h2 id="usage">Usage</h2>
          <p>Import the component and assemble its parts.</p>
          <CodeBlock code={doc.anatomy} />
        </>
      ) : null}

      {exampleList ?? <Examples slug={doc.slug} examples={examples} />}

      {doc.parts.length ? (
        <>
          <h2 id="api-reference">API Reference</h2>
          <ApiReference parts={doc.parts} />
        </>
      ) : null}
    </>
  );
}

function CurrentSite({ components, ...props }: Props) {
  return (
    <div className="shell">
      <nav className="sidebar" aria-label="Main navigation">
        <Link href="/" className="logo">
          Replicas
        </Link>
        <StyleSwitcher />
        <div className="nav-group">
          <span className="nav-label">Overview</span>
          <Link href="/overview/quick-start" className="nav-link">
            Quick Start
          </Link>
        </div>
        <div className="nav-group">
          <span className="nav-label">Components</span>
          {components.map(({ slug, title }) => (
            <Link key={slug} href={`/components/${slug}`} className="nav-link" aria-current={slug === props.doc.slug ? "page" : undefined}>
              {title}
            </Link>
          ))}
        </div>
      </nav>
      <main className="content">
        <Article {...props} />
      </main>
      <PageToc doc={props.doc} examples={props.examples} />
    </div>
  );
}

function Refined({ components, ...props }: Props) {
  return (
    <div className="r-shell">
      <nav className="r-sidebar" aria-label="Main navigation">
        <Link href="/" className="p-logo">
          <Mark />
          Replicas
        </Link>
        <StyleSwitcher />
        <Nav components={components} slug={props.doc.slug} />
      </nav>
      <main className="p-article">
        <Article {...props} />
      </main>
      <PageToc doc={props.doc} examples={props.examples} />
    </div>
  );
}

function TopBar({ components, ...props }: Props) {
  return (
    <div className="b-root">
      <header className="b-header">
        <Link href="/" className="p-logo">
          <Mark />
          Replicas
        </Link>
        <span className="b-divider" aria-hidden="true" />
        <StyleChips />
        <ThemeToggle />
      </header>
      <div className="b-shell">
        <nav className="b-sidebar" aria-label="Main navigation">
          <Nav components={components} slug={props.doc.slug} />
        </nav>
        <main className="p-article">
          <Article {...props} />
        </main>
        <PageToc doc={props.doc} examples={props.examples} />
      </div>
    </div>
  );
}

function TabbedDemo({ code, stack, toolbar, children }: { code?: string; stack?: boolean; toolbar?: ReactNode; children: ReactNode }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  return (
    <div className="t-card">
      <div className="t-toolbar">
        <div className="t-tabs" role="tablist">
          {(["preview", "code"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              disabled={value === "code" && !code}
              onClick={() => setTab(value)}
            >
              {value === "preview" ? "Preview" : "Code"}
            </button>
          ))}
        </div>
        {toolbar}
      </div>
      {tab === "preview" || !code ? (
        <div className="demo-stage" data-stack={stack || undefined}>
          {children}
        </div>
      ) : (
        <CodeBlock code={code} className="t-code" />
      )}
    </div>
  );
}

function PreviewTabs({ components, ...props }: Props) {
  const { style } = useStyle();
  const { doc, demoCode, examples } = props;
  const Component = demos[doc.slug];
  const sections = visibleExamples(style, doc.slug, examples);

  return (
    <div className="t-shell">
      <nav className="t-sidebar" aria-label="Main navigation">
        <Link href="/" className="p-logo">
          <Mark />
          Replicas
        </Link>
        <Nav components={components} slug={doc.slug} />
      </nav>
      <main className="p-article">
        <Article
          {...props}
          demo={
            <div className="t-hero">
              <TabbedDemo
                code={demoCode}
                toolbar={
                  <div className="t-controls">
                    <StyleSelect />
                    <ThemeToggle />
                  </div>
                }
              >
                {Component ? <Component /> : <p className="demo-empty">Not built yet</p>}
              </TabbedDemo>
            </div>
          }
          exampleList={
            sections.length ? (
              <>
                <h2 id="examples">Examples</h2>
                {sections.map(({ id, title, stack, render, code }) => (
                  <section key={id} className="t-example">
                    <h3 id={id}>{title}</h3>
                    <TabbedDemo code={code} stack={stack}>
                      {render()}
                    </TabbedDemo>
                  </section>
                ))}
              </>
            ) : null
          }
        />
      </main>
    </div>
  );
}

function Inset({ components, ...props }: Props) {
  return (
    <div className="i-root">
      <nav className="i-sidebar" aria-label="Main navigation">
        <Link href="/" className="p-logo">
          <Mark />
          Replicas
        </Link>
        <div className="i-nav">
          <Nav components={components} slug={props.doc.slug} />
        </div>
        <div className="i-card">
          <StyleSelect />
          <ThemeToggle />
        </div>
      </nav>
      <div className="i-panel">
        <main className="p-article">
          <Article {...props} />
        </main>
        <PageToc doc={props.doc} examples={props.examples} />
      </div>
    </div>
  );
}

function Editorial({ components, ...props }: Props) {
  return (
    <div className="e-root">
      <header className="e-header">
        <Link href="/" className="e-logo">
          Replicas
        </Link>
        <details className="e-index">
          <summary>Components</summary>
          <div className="e-index-panel">
            {components.map(({ slug, title }) => (
              <Link key={slug} href={`/components/${slug}`} aria-current={slug === props.doc.slug ? "page" : undefined}>
                {title}
              </Link>
            ))}
          </div>
        </details>
        <div className="e-controls">
          <StyleSelect />
          <ThemeToggle />
        </div>
      </header>
      <main className="p-article e-article">
        <Article {...props} />
      </main>
    </div>
  );
}

function CopyLine({ text, label, className }: { text: string; label: string; className: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button type="button" className={className} aria-label={`Copy ${label}`} onClick={copy}>
      <span className="s-copy-text">{label}</span>
      <span className="s-copy-hint">{copied ? "[copied]" : "[copy]"}</span>
    </button>
  );
}

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "dark" ? (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 1.75v1M8 13.25v1M1.75 8h1M13.25 8h1M3.58 3.58l.7.7M11.72 11.72l.7.7M3.58 12.42l.7-.7M11.72 4.28l.7-.7" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.25 9.5A5.5 5.5 0 0 1 6.5 2.75a5.5 5.5 0 1 0 6.75 6.75Z" />
    </svg>
  );
}

function SkillsLayout({ components, doc, demoCode, examples }: Props) {
  const { style, theme, setTheme } = useStyle();
  const Component = demos[doc.slug];
  const name = exportName(doc.slug);
  const index = components.findIndex((component) => component.slug === doc.slug);
  const previous = components[index - 1];
  const next = components[index + 1];

  return (
    <div className="s-root">
      <header className="s-header">
        <Link href="/" className="s-logo" aria-label="Replicas">
          <Mark />
        </Link>
        <div className="s-actions">
          <button
            type="button"
            className="s-icon-button"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <ThemeIcon theme={theme} />
          </button>
          <StyleSelect />
        </div>
      </header>
      <div className="s-shell">
        <nav className="s-sidebar" aria-label="Main navigation">
          <Nav components={components} slug={doc.slug} />
        </nav>
        <main className="s-main">
          <div className="s-content">
            <div className="s-hero">
              <div>
                <p className="s-kicker">@replicas/ui</p>
                <h1>{doc.title}</h1>
                <p className="s-desc">{doc.subtitle}</p>
                <CopyLine
                  className="s-command"
                  label={`import { ${name} } from "@replicas/ui"`}
                  text={`import "@replicas/${style}/styles.css";\nimport { ${name} } from "@replicas/ui";`}
                />
                <p className="s-meta">
                  {styles[style].name} style ·{" "}
                  {doc.source === "base-ui" ? (
                    <a href={`https://base-ui.com/react/components/${doc.slug}`}>Built on Base UI</a>
                  ) : (
                    "Built on Base UI primitives"
                  )}
                </p>
              </div>
              <div className="s-preview">
                <div className="demo-stage">{Component ? <Component /> : <p className="demo-empty">Not built yet</p>}</div>
              </div>
            </div>

            <div className="s-body">
              <div className="s-sections">
                <h2 id="installation">Installation</h2>
                <Installation name={name} />

                {demoCode ? (
                  <>
                    <h2 id="source">Source</h2>
                    <p>The code behind the preview above.</p>
                    <CodeBlock code={demoCode} />
                  </>
                ) : null}

                {doc.anatomy ? (
                  <>
                    <h2 id="usage">Usage</h2>
                    <p>Import the component and assemble its parts.</p>
                    <CodeBlock code={doc.anatomy} />
                  </>
                ) : null}

                <Examples slug={doc.slug} examples={examples} />

                {doc.parts.length ? (
                  <>
                    <h2 id="api-reference">API Reference</h2>
                    <ApiReference parts={doc.parts} />
                  </>
                ) : null}
              </div>

              <aside className="s-rail">
                <div className="s-rail-group">
                  <p className="s-rail-label">Import with</p>
                  <CopyLine className="s-pill" label={`<${name} />`} text={`import { ${name} } from "@replicas/ui";`} />
                </div>
                <div className="s-rail-group">
                  <p className="s-rail-label">On this page</p>
                  <Toc
                    slug={doc.slug}
                    examples={examples}
                    before={[
                      { id: "installation", title: "Installation" },
                      ...(demoCode ? [{ id: "source", title: "Source" }] : []),
                      ...(doc.anatomy ? [{ id: "usage", title: "Usage" }] : []),
                    ]}
                    after={doc.parts.length ? [{ id: "api-reference", title: "API Reference" }] : []}
                  />
                </div>
              </aside>
            </div>

            <nav className="s-pager" aria-label="More components">
              {previous ? (
                <Link href={`/components/${previous.slug}`} className="s-pager-link">
                  <span className="s-pager-label">Previous</span>
                  <span className="s-pager-title">{previous.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`/components/${next.slug}`} className="s-pager-link" data-next>
                  <span className="s-pager-label">Next</span>
                  <span className="s-pager-title">{next.title}</span>
                </Link>
              ) : null}
            </nav>
          </div>
        </main>
      </div>
    </div>
  );
}

export function Variants(props: Props) {
  return (
    <prototype-switcher>
      <section data-variant="Current Site" data-note="Today's page, kept for comparison">
        <CurrentSite {...props} />
      </section>
      <section data-variant="Skills Layout" data-note="After aiforui.dev/skills: split hero with the live demo as the preview card, sticky right rail">
        <SkillsLayout {...props} />
      </section>
      <section data-variant="Refined Classic" data-note="Same three columns, tighter type, dot-grid stages, hairline TOC">
        <Refined {...props} />
      </section>
      <section data-variant="Top Bar Styles" data-note="Every style as a one-click chip in a sticky header, sidebar is nav only">
        <TopBar {...props} />
      </section>
      <section data-variant="Preview Tabs" data-note="Preview and Code tabs per demo, style picker sits on the hero demo">
        <PreviewTabs {...props} />
      </section>
      <section data-variant="Inset Panel" data-note="App shell: grey canvas, content on a raised panel, style card in the sidebar">
        <Inset {...props} />
      </section>
      <section data-variant="Editorial" data-note="Single column, serif headings, numbered sections, demos break out wide">
        <Editorial {...props} />
      </section>
    </prototype-switcher>
  );
}
