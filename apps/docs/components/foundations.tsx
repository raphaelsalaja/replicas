"use client";

import { type CSSProperties, type ReactNode, useState } from "react";
import type { Brand, Logo } from "@/lib/brand";
import { type FoundationSlug, foundationPages } from "@/lib/foundation-pages";
import type { Motion, Token, TokenGroup, Typography } from "@/lib/foundations";
import { styles, type StyleId } from "@/lib/styles";
import { PageActions } from "./agent-actions";
import { CodeBlock } from "./code-block";
import { PageHeader } from "./page-header";
import { useStyle } from "./style-provider";
import { StylePicker } from "./style-switcher";
import { Toc } from "./toc";

export type Slice = {
  brand?: Token[];
  families?: Token[];
  colors?: TokenGroup[];
  typography?: Typography;
  radius?: Token[];
  shadows?: Token[];
  motion?: Motion;
  identity?: Brand;
};

type Section = { id: string; title: string; body: ReactNode; children?: { id: string; title: string }[] };

const SAMPLE = "The quick brown fox jumps over the lazy dog";
const label = (name: string) => name.replace(/^--/, "");

function family(value: string) {
  return value.split(",")[0].replace(/["']/g, "").trim();
}

function TokenMeta({ token }: { token: Token }) {
  return (
    <div className="token-meta">
      <code className="token-name">{label(token.name)}</code>
      {token.light === token.dark ? (
        <span className="token-value">{token.light}</span>
      ) : (
        <>
          <span className="token-value light-only">{token.light}</span>
          <span className="token-value dark-only">{token.dark}</span>
        </>
      )}
    </div>
  );
}

function Swatches({ tokens, large }: { tokens: Token[]; large?: boolean }) {
  const { style } = useStyle();
  return (
    <div className="swatches" data-large={large || undefined}>
      {tokens.map((token) => (
        <div key={token.name} className="swatch">
          <div className="swatch-color" data-style={style}>
            <span style={{ background: `var(${token.name})` }} />
          </div>
          <TokenMeta token={token} />
        </div>
      ))}
    </div>
  );
}

function Families({ tokens }: { tokens: Token[] }) {
  const { style } = useStyle();
  return (
    <div className="foundation-list">
      {tokens.map((token) => (
        <div key={token.name} className="foundation-row">
          <div className="type-specimen" data-style={style} style={{ fontFamily: `var(${token.name})` }}>
            <span className="type-glyphs">Aa</span>
            <span className="type-family">{family(token.light)}</span>
            <span className="type-alphabet">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</span>
          </div>
          <TokenMeta token={token} />
        </div>
      ))}
    </div>
  );
}

function Rows({ tokens, css }: { tokens: Token[]; css: (name: string) => CSSProperties }) {
  const { style } = useStyle();
  return (
    <div className="foundation-list">
      {tokens.map((token) => (
        <div key={token.name} className="foundation-row">
          <p className="type-sample" data-style={style} style={css(token.name)}>
            {SAMPLE}
          </p>
          <TokenMeta token={token} />
        </div>
      ))}
    </div>
  );
}

function LogoCard({ logo, kind, file }: { logo: Logo; kind: "wordmark" | "icon"; file: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(logo.svg);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([logo.svg], { type: "image/svg+xml" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: `${file}.svg` });
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="logo-card" data-kind={kind}>
      <div className="logo-tiles">
        <div className="logo-tile" data-tone="light" dangerouslySetInnerHTML={{ __html: logo.svg }} />
        <div className="logo-tile" data-tone="dark" dangerouslySetInnerHTML={{ __html: logo.dark ?? logo.svg }} />
      </div>
      <div className="logo-actions">
        <button type="button" onClick={copy}>
          {copied ? "Copied" : "Copy SVG"}
        </button>
        <button type="button" onClick={download}>
          Download
        </button>
      </div>
    </div>
  );
}

function rgb(hex: string) {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [value >> 16, (value >> 8) & 255, value & 255].join(", ");
}

function BrandColors({ colors }: { colors: Brand["colors"] }) {
  return (
    <div className="swatches" data-large>
      {colors.map((color) => (
        <div key={color.name} className="swatch">
          <div className="swatch-color" style={{ background: color.hex }} />
          <div className="token-meta">
            <span className="token-name">{color.name}</span>
            <span className="token-value">{color.hex.toUpperCase()}</span>
            <span className="token-value">RGB {rgb(color.hex)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const KEYWORDS: Record<string, string> = {
  ease: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  "ease-in": "cubic-bezier(0.42, 0, 1, 1)",
  "ease-out": "cubic-bezier(0, 0, 0.58, 1)",
  "ease-in-out": "cubic-bezier(0.42, 0, 0.58, 1)",
  linear: "cubic-bezier(0, 0, 1, 1)",
  "step-start": "steps(1, start)",
  "step-end": "steps(1, end)",
};

const point = (x: number, y: number) => `${(20 + x * 80).toFixed(2)},${(100 - y * 80).toFixed(2)}`;

function linearPoints(stops: string) {
  const parsed = stops.split(",").flatMap((stop) => {
    const [y, ...at] = stop.trim().split(/\s+/);
    const xs = at.map((value) => Number.parseFloat(value) / 100);
    return xs.length ? xs.map((x) => ({ y: Number(y), x })) : [{ y: Number(y), x: Number.NaN }];
  });
  const last = parsed[parsed.length - 1];
  if (Number.isNaN(parsed[0].x)) parsed[0].x = 0;
  if (Number.isNaN(last.x)) last.x = 1;
  for (let i = 1; i < parsed.length; i++) {
    if (!Number.isNaN(parsed[i].x)) continue;
    const end = parsed.findIndex((stop, j) => j > i && !Number.isNaN(stop.x));
    const from = parsed[i - 1].x;
    parsed[i].x = from + (parsed[end].x - from) / (end - i + 1);
  }
  return parsed;
}

function curvePath(value: string) {
  const css = KEYWORDS[value] ?? value;
  const args = css.slice(css.indexOf("(") + 1, css.lastIndexOf(")"));
  if (css.startsWith("cubic-bezier")) {
    const [x1, y1, x2, y2] = args.split(",").map(Number);
    return `M${point(0, 0)} C${point(x1, y1)} ${point(x2, y2)} ${point(1, 1)}`;
  }
  if (css.startsWith("linear")) return `M${linearPoints(args).map(({ x, y }) => point(x, y)).join(" L")}`;
  if (css.startsWith("steps")) {
    const [count, position = "end"] = args.split(",").map((part) => part.trim());
    const n = Number(count);
    const start = /start/.test(position) ? 1 : 0;
    return Array.from({ length: n }, (_, i) => {
      const y = (i + start) / n;
      return `${i ? "L" : "M"}${point(i / n, y)} L${point((i + 1) / n, y)}`;
    }).join(" ");
  }
  return "";
}

const durationMs = (value: string) => Number.parseFloat(value) * (value.endsWith("ms") ? 1 : 1000);

function motionSections(motion: Motion, style: StyleId): Section[] {
  const longest = Math.max(...motion.durations.map((token) => durationMs(token.light)), 1);
  const list: (Section | false)[] = [
    motion.easings.length > 0 && {
      id: "easing",
      title: "Easing",
      body: (
        <div className="tiles">
          {motion.easings.map((token) => (
            <div key={token.name} className="tile-cell easing-cell">
              <button type="button" className="foundation-stage easing-stage" data-style={style} aria-label={`Play ${label(token.name)}`}>
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <path className="easing-axis" d="M20 20V100H100" />
                  <path className="easing-curve" d={curvePath(token.light)} />
                </svg>
                <span className="easing-track">
                  <span className="easing-dot" style={{ transitionTimingFunction: `var(${token.name})` }} />
                </span>
              </button>
              <TokenMeta token={token} />
            </div>
          ))}
        </div>
      ),
    },
    motion.durations.length > 0 && {
      id: "durations",
      title: "Durations",
      body: (
        <div className="foundation-list">
          {motion.durations.map((token) => (
            <div key={token.name} className="foundation-row duration-row">
              <div className="duration-track">
                <span
                  className="duration-bar"
                  data-style={style}
                  style={{ width: `${(durationMs(token.light) / longest) * 100}%`, animationDuration: `var(${token.name})` }}
                />
              </div>
              <TokenMeta token={token} />
            </div>
          ))}
        </div>
      ),
    },
    motion.keyframes.length > 0 && {
      id: "keyframes",
      title: "Keyframes",
      body: (
        <div className="foundation-list">
          {motion.keyframes.map(({ name, slug, css, animation }) => (
            <div key={name} className="keyframe-row">
              <button type="button" className="keyframe-stage" data-style={style} aria-label={`Play ${name}`}>
                <span className="keyframe-box" style={{ "--preview": animation ?? `${name} 1s ease both` } as CSSProperties} />
              </button>
              <div className="keyframe-detail">
                <div className="token-meta">
                  <code className="token-name">{name}</code>
                  <a className="token-value" href={`/components/${slug}`}>
                    {animation ?? slug}
                  </a>
                </div>
                <CodeBlock code={css} />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    motion.components.length > 0 && {
      id: "components",
      title: "Components",
      body: (
        <div className="foundation-list">
          {motion.components.map(({ slug, title, declarations }) => (
            <div key={slug} className="foundation-row motion-usage">
              <a href={`/components/${slug}`}>{title}</a>
              <div className="motion-declarations">
                {declarations.map((declaration) => (
                  <code key={declaration}>{declaration}</code>
                ))}
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ];
  return list.filter((section): section is Section => Boolean(section));
}

function brandSections(data: Slice, style: StyleId): Section[] {
  const { name, url } = styles[style];
  const identity = data.identity;
  const slug = (identity?.name ?? name).toLowerCase().replace(/\s+/g, "-");
  const source = identity?.source ?? url;
  const list: (Section | false | undefined)[] = [
    !!identity?.naming && { id: "naming", title: "Naming", body: <p>{identity.naming}</p> },
    {
      id: "wordmark",
      title: "Wordmark",
      body: identity?.wordmark ? (
        <LogoCard logo={identity.wordmark} kind="wordmark" file={`${slug}-wordmark`} />
      ) : (
        <div className="foundation-stage" data-style={style}>
          <span className="wordmark">{identity?.name ?? name}</span>
        </div>
      ),
    },
    identity?.icon && {
      id: "icon",
      title: "Icon",
      body: <LogoCard logo={identity.icon} kind="icon" file={`${slug}-icon`} />,
    },
    identity?.colors.length
      ? { id: "colors", title: "Colors", body: <BrandColors colors={identity.colors} /> }
      : { id: "core-colors", title: "Core Colors", body: <Swatches tokens={data.brand ?? []} large /> },
    {
      id: "typefaces",
      title: "Typefaces",
      body: (
        <>
          {identity?.typeface && <p>{identity.typeface} is the brand typeface. The interface uses:</p>}
          <Families tokens={data.families ?? []} />
        </>
      ),
    },
    {
      id: "reference",
      title: "Reference",
      body: (
        <p>
          From <a href={source}>{source.replace(/^https:\/\/(www\.)?/, "")}</a>.
        </p>
      ),
    },
  ];
  return list.filter((section): section is Section => Boolean(section));
}

function sections(slug: FoundationSlug, data: Slice, style: StyleId): Section[] {
  switch (slug) {
    case "brand":
      return brandSections(data, style);
    case "colors": {
      const groups = data.colors ?? [];
      return [...new Set(groups.map((group) => group.section))].map((section) => {
        const members = groups.filter((group) => group.section === section);
        return {
          id: section.toLowerCase(),
          title: section,
          children: members.map(({ id, title }) => ({ id, title })),
          body: members.map(({ id, title, tokens }) => (
            <div key={id} className="foundation-group">
              <h3 id={id}>{title}</h3>
              <Swatches tokens={tokens} />
            </div>
          )),
        };
      });
    }
    case "typography": {
      const typography = data.typography;
      if (!typography) return [];
      const rows: [string, string, Token[], (token: string) => CSSProperties][] = [
        ["sizes", "Sizes", typography.sizes, (token) => ({ fontSize: `var(${token})` })],
        ["weights", "Weights", typography.weights, (token) => ({ fontWeight: `var(${token})` })],
        ["line-heights", "Line Heights", typography.lineHeights, (token) => ({ lineHeight: `var(${token})`, maxWidth: 260 })],
        ["tracking", "Tracking", typography.tracking, (token) => ({ letterSpacing: `var(${token})` })],
      ];
      return [
        ...(typography.families.length
          ? [{ id: "families", title: "Families", body: <Families tokens={typography.families} /> }]
          : []),
        ...rows
          .filter(([, , tokens]) => tokens.length)
          .map(([id, heading, tokens, css]) => ({
            id,
            title: heading,
            body: <Rows tokens={tokens} css={css} />,
          })),
      ];
    }
    case "radius":
      return [
        {
          id: "radii",
          title: "Radii",
          body: (
            <div className="tiles">
              {(data.radius ?? []).map((token) => (
                <div key={token.name} className="tile-cell">
                  <div className="foundation-stage" data-style={style}>
                    <div className="radius-tile" style={{ borderRadius: `var(${token.name})` }} />
                  </div>
                  <TokenMeta token={token} />
                </div>
              ))}
            </div>
          ),
        },
      ];
    case "shadows":
      return [
        {
          id: "elevations",
          title: "Elevations",
          body: (
            <div className="tiles">
              {(data.shadows ?? []).map((token) => (
                <div key={token.name} className="tile-cell">
                  <div className="foundation-stage" data-style={style}>
                    <div className="shadow-tile" style={{ boxShadow: `var(${token.name})` }} />
                  </div>
                  <TokenMeta token={token} />
                </div>
              ))}
            </div>
          ),
        },
      ];
    case "motion":
      return data.motion ? motionSections(data.motion, style) : [];
  }
}

export function FoundationView({
  slug,
  data,
  markdown,
  origin,
  footer,
}: {
  slug: FoundationSlug;
  data: Slice;
  markdown: string;
  origin: string;
  footer?: ReactNode;
}) {
  const { style } = useStyle();
  const { title, subtitle } = foundationPages[slug];
  const list = sections(slug, data, style);

  return (
    <>
      <main className="content foundation">
        <PageHeader crumbs={["Foundations"]} title={`${styles[style].name} ${title}`} subtitle={subtitle}>
          <StylePicker />
          <PageActions
            page={`/foundations/${slug}`}
            task={`Use {app}'s ${title.toLowerCase()} in this project.`}
            text={markdown}
            origin={origin}
          />
        </PageHeader>
        {list.length === 0 && <p className="foundation-empty">{styles[style].name} doesn't define any of these tokens.</p>}
        {list.map(({ id, title: heading, body }) => (
          <section key={id} className="foundation-section">
            <h2 id={id}>{heading}</h2>
            {body}
          </section>
        ))}
        {footer}
      </main>
      <Toc before={list.map(({ id, title: heading, children }) => ({ id, title: heading, children }))} />
    </>
  );
}
