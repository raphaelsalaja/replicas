import type { NextConfig } from "next";
import { defaultStyle, styleIds } from "./lib/styles";

const page = "/:section(overview|foundations|components)/:slug.md";
const ids = styleIds.join("|");
const style = `(?<style>${ids})`;

const config: NextConfig = {
  transpilePackages: ["@replicas/ui"],
  agentRules: false,
  experimental: {
    globalNotFound: true,
  },
  redirects: async () => [
    { source: "/compare/:slug", destination: "/components/:slug", permanent: true },
    { source: "/components/:slug/compare", destination: "/components/:slug", permanent: true },
  ],
  rewrites: async () => [
    { source: `/:style(${ids})${page}`, destination: "/md/:style/:section/:slug" },
    { source: page, has: [{ type: "query", key: "style", value: style }], destination: "/md/:style/:section/:slug" },
    { source: page, has: [{ type: "cookie", key: "style", value: style }], destination: "/md/:style/:section/:slug" },
    { source: page, destination: `/md/${defaultStyle}/:section/:slug` },
  ],
};

export default config;
