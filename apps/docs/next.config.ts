import type { NextConfig } from "next";
import { defaultStyle, styleIds } from "./lib/styles";

const page = "/:section(overview|foundations|components)/:slug.md";
const style = `(?<style>${styleIds.join("|")})`;

const config: NextConfig = {
  transpilePackages: ["@replicas/ui"],
  agentRules: false,
  experimental: {
    globalNotFound: true,
  },
  redirects: async () => [
    { source: "/canvas", destination: "/", permanent: false },
    { source: "/overview/quick-start", destination: "/", permanent: false },
    { source: "/compare/:slug", destination: "/components/:slug", permanent: true },
    { source: "/components/:slug/compare", destination: "/components/:slug", permanent: true },
  ],
  rewrites: async () => [
    { source: page, has: [{ type: "query", key: "style", value: style }], destination: "/md/:style/:section/:slug" },
    { source: page, has: [{ type: "cookie", key: "style", value: style }], destination: "/md/:style/:section/:slug" },
    { source: page, destination: `/md/${defaultStyle}/:section/:slug` },
  ],
};

export default config;
