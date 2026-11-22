import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { matchDir, referenceFile, resultsDir } from "./lib/capture.ts";
import { title, writeCompare } from "./lib/diff.ts";
import type { Result } from "./lib/types.ts";
import { styles } from "./targets/index.ts";

const lines: string[] = ["## Fidelity", ""];
const table = ["| Style | Component | Pass | Differs | No reference |", "| --- | --- | --- | --- | --- |"];
const details: string[] = [];
let failing = 0;

for (const config of styles) {
  const dir = path.join(resultsDir, config.style);
  if (!existsSync(dir)) continue;
  for (const slug of readdirSync(dir).sort()) {
    const results: Result[] = readdirSync(path.join(dir, slug))
      .filter((file) => file.endsWith(".json"))
      .map((file) => JSON.parse(readFileSync(path.join(dir, slug, file), "utf8")));
    const compared = results.filter(({ status }) => status !== "missing");
    const count = (status: Result["status"]) => results.filter((result) => result.status === status).length;
    table.push(`| ${config.style} | ${slug} | ${count("pass")} | ${count("differs")} | ${count("missing")} |`);
    failing += count("differs");
    if (!compared.length) continue;

    const states = compared.flatMap((result) => {
      const target = config.targets.find((item) => item.slug === slug && item.state === result.state);
      if (!target) return [];
      return [
        {
          name: `${title(result.state)} ${title(result.theme)}`,
          reference: referenceFile(config.style, target, result.theme, "png"),
          rebuild: path.join(matchDir, "fidelity/shots", config.style, slug, `${result.state}-${result.theme}.png`),
        },
      ];
    });
    writeCompare(
      path.join(matchDir, config.style, slug),
      {
        title: `${title(config.style)} ${title(slug)}`,
        source: config.source,
        platform: config.platform === "web" ? "Web" : "Desktop",
        file: `packages/${config.style}/src/components/${slug}.css`,
      },
      states,
      compared,
    );

    const differing = compared.flatMap((result) =>
      result.values
        .filter(({ status }) => status === "Differs")
        .map((value) => `- ${title(result.state)} ${title(result.theme)} ${value.property}: \`${value.rebuild}\`, reference \`${value.reference}\``),
    );
    if (differing.length) {
      details.push(`<details><summary>${config.style} ${slug}: ${differing.length} differences</summary>`, "", ...differing.slice(0, 40));
      if (differing.length > 40) details.push(`- and ${differing.length - 40} more in the report artifact`);
      details.push("", "</details>", "");
    }
  }
}

lines.push(failing ? `${failing} captures differ from the real app.` : "Every compared capture matches the real app.", "", ...table, "", ...details);
mkdirSync(path.join(matchDir, "fidelity"), { recursive: true });
writeFileSync(path.join(matchDir, "fidelity/summary.md"), `${lines.join("\n")}\n`);
console.log(lines.join("\n"));
