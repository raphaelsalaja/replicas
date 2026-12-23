"use client";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { type ReactNode, useEffect, useState } from "react";
import { styles } from "@/lib/styles";
import { type PageActionsProps, setPageActions } from "./agent-actions";
import { ZoomLevel } from "./canvas";
import { InspectDetails, InspectHint, useDev, usePicked } from "./inspector";
import { useStyle } from "./style-provider";
import { StyleIcon } from "./style-switcher";

type PanelProps = { title: string; aside?: ReactNode; note?: ReactNode; actions?: PageActionsProps; children?: ReactNode };

// Each selection is its own page, so the tab someone chose is kept for the next one.
let chosen = "design";

export function Panel({ title, aside, note, actions, children }: PanelProps) {
  const { style } = useStyle();
  const [tab, setTab] = useState(chosen);
  const { name, url } = styles[style];
  const { dev } = useDev();
  const picked = usePicked();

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
        <a className="panel-source" href={url} aria-label={`Open ${name}`} title={url.replace(/^https:\/\/(www\.)?/, "")}>
          <StyleIcon id={style} />
        </a>
        <h1>{picked?.name ?? title}</h1>
        {aside}
      </header>
      <TabsPanel className="panel-body" value="design">
        {picked ? (
          <InspectDetails />
        ) : (
          <>
            {dev && <InspectHint />}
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
