"use client";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { type StyleId, styles } from "@/lib/styles";
import { useVersion, versionPrompt } from "@/lib/version";
import { type PageActionsProps, setPageActions } from "./agent-actions";
import { ZoomLevel } from "./canvas";
import { InspectDetails, InspectHint, useDev, usePicked } from "./inspector";
import { useDocsPath } from "./nav-link";
import { useStyle } from "./style-provider";
import { StyleIcon } from "./style-switcher";
import { VersionDetails } from "./version-details";

// `style` is for a page about another style than the one the canvas shows.
type PanelProps = { style?: StyleId; icon?: boolean; title: string; aside?: ReactNode; note?: ReactNode; concept?: boolean; actions?: Omit<PageActionsProps, "style">; children?: ReactNode };

// Each selection is its own page, so the tab someone chose is kept for the next one.
let chosen = "design";

export function Panel({ style: own, icon = true, title, aside, note, concept, actions: page, children }: PanelProps) {
  const { style: shown } = useStyle();
  const style = own ?? shown;
  const [tab, setTab] = useState(chosen);
  const { name, url } = styles[style];
  const { dev } = useDev();
  const picked = usePicked();

  const path = useDocsPath();
  const last = useVersion();
  const version = !dev && last?.item === path && last.style === style ? last : undefined;

  // With one version picked, that is all the prompt is about.
  const actions = useMemo(() => {
    if (!page) return undefined;
    const text = version ? versionPrompt(version, title, `${page.origin}${page.source}`, concept) : page.text;
    return { ...page, style, text };
  }, [page, style, title, version, concept]);

  useEffect(() => setPageActions(actions), [actions]);

  return (
    <Tabs
      className="panel"
      value={actions ? tab : "design"}
      onValueChange={(value) => {
        if (!value) return;
        chosen = value;
        setTab(value);
      }}
    >
      <div className="panel-tabs">
        <TabsList aria-label="Details">
          <TabsTab className="panel-tab" value="design">
            {dev ? "Inspect" : "Design"}
          </TabsTab>
          {actions && (
            <TabsTab className="panel-tab" value="prompt">
              Prompt
            </TabsTab>
          )}
        </TabsList>
        <ZoomLevel />
      </div>
      <header className="panel-title">
        {icon && (
          <a className="panel-source" href={url} aria-label={`Open ${name}`} title={url.replace(/^https:\/\/(www\.)?/, "")}>
            <StyleIcon id={style} />
          </a>
        )}
        <h1>{picked?.name ?? title}</h1>
        {aside}
      </header>
      <TabsPanel className="panel-body" value="design">
        {picked ? (
          <InspectDetails />
        ) : (
          <>
            {dev && <InspectHint />}
            {version && <VersionDetails version={version} />}
            {note && (
              <div className="panel-section">
                <p>{note}</p>
              </div>
            )}
            {children}
          </>
        )}
      </TabsPanel>
      {actions && (
        <TabsPanel className="panel-body" value="prompt">
          <pre className="panel-prompt">{actions.text}</pre>
        </TabsPanel>
      )}
    </Tabs>
  );
}
