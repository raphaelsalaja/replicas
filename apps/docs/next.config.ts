import type { NextConfig } from "next";
import { defaultStyle, styleIds } from "./lib/styles";

const page = "/:section(overview|foundations|components)/:slug.md";
const style = `(?<style>${styleIds.join("|")})`;

const config: NextConfig = {
  transpilePackages: ["@replicas/ui"],
  agentRules: false,
  // A build of only the fixtures has route types for only the fixtures, which the other pages fail against.
  typescript: { ignoreBuildErrors: process.env.FIXTURES_ONLY === "1" },
  // It also gets a folder of its own, so a test run never replaces a full build.
  distDir: process.env.FIXTURES_ONLY === "1" ? ".next/fixtures" : undefined,
  experimental: {
    globalNotFound: true,
  },
  redirects: async () => [
    { source: "/canvas", destination: "/", permanent: false },
    { source: "/overview/quick-start", destination: "/", permanent: false },
    { source: "/compare/:slug", destination: "/all/:slug", permanent: false },
    { source: "/components/:slug/compare", destination: "/all/:slug", permanent: false },
  ],
  rewrites: async () => [
    { source: page, has: [{ type: "query", key: "style", value: style }], destination: "/md/:style/:section/:slug" },
    { source: page, has: [{ type: "cookie", key: "style", value: style }], destination: "/md/:style/:section/:slug" },
    { source: page, destination: `/md/${defaultStyle}/:section/:slug` },
  ],
};

export default config;
