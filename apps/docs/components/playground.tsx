"use client";

import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@ui-sdk/react/select";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import { type ReactNode, useId } from "react";
import { resolvePlayground } from "@/lib/playgrounds";
import { useDemoState } from "./demo-state";
import { ChevronDownIcon, MoonIcon, SunIcon } from "./icons";
import { Preview } from "./preview";
import { useStyle } from "./style-provider";
import { StyleMenu, type StyleOption } from "./style-switcher";

export function usePlayground(slug: string | undefined) {
  const { style } = useStyle();
  const { settings } = useDemoState();
  return slug ? resolvePlayground(style, slug, settings[slug]) : undefined;
}

function PreviewTheme() {
  const { theme, setTheme } = useDemoState();

  return (
    <div className="preview-theme" data-theme={theme}>
      <button type="button" className="preview-theme-choice" data-choice="light" aria-label="Preview in Light" onClick={() => setTheme("light")}>
        <SunIcon />
      </button>
      <button type="button" className="preview-theme-choice" data-choice="dark" aria-label="Preview in Dark" onClick={() => setTheme("dark")}>
        <MoonIcon />
      </button>
    </div>
  );
}

const titleCase = (value: string) => value.replace(/(^|-)(\w)/g, (_, dash, letter) => `${dash && " "}${letter.toUpperCase()}`);

type PlaygroundProps = { slug: string; options: StyleOption[]; children: ReactNode };

export function Playground({ slug, options, children }: PlaygroundProps) {
  const { style } = useStyle();
  const { theme, change } = useDemoState();
  const playground = usePlayground(slug);
  const id = useId();

  return (
    <div className="example playground" id="demo">
      <Preview style={style} theme={theme}>{playground ? playground.render(playground.settings) : children}</Preview>
      <PreviewTheme />
      <div className="controls" role="group" aria-label="Customise">
        <div className="control-fields">
          <div className="control">
            <span className="control-label" aria-hidden>
              Style
            </span>
            <StyleMenu options={options} control="field" className="control-select" />
          </div>
          {playground?.text.map(({ name, title }) => (
            <div key={name} className="control">
              <label className="control-label" htmlFor={`${id}-${name}`}>
                {title}
              </label>
              <input
                id={`${id}-${name}`}
                className="control-input"
                value={String(playground.settings[name])}
                onChange={(event) => change(slug, name, event.target.value)}
                autoComplete="off"
              />
            </div>
          ))}
          {playground?.choices.map(({ name, values }) => (
            <div key={name} className="control">
              <Select
                items={values.map((value) => ({ value, label: titleCase(value) }))}
                value={String(playground.settings[name])}
                onValueChange={(value) => change(slug, name, String(value))}
              >
                <SelectLabel className="control-label">{titleCase(name)}</SelectLabel>
                <SelectTrigger className="docs-button control-select">
                  <SelectValue />
                  <ChevronDownIcon />
                </SelectTrigger>
                <SelectContent className="menu control-menu" sideOffset={6} align="start">
                  {values.map((value) => (
                    <SelectItem key={value} value={value} className="menu-item">
                      {titleCase(value)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
        {playground && (
          <div className="control-flags">
            {playground.flags.map(({ name, title }) => (
              <label key={name} className="control-flag">
                <Switch
                  className="docs-switch"
                  checked={playground.settings[name] === true}
                  onCheckedChange={(checked) => change(slug, name, checked)}
                >
                  <SwitchThumb className="docs-switch-thumb" />
                </Switch>
                {title}
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
