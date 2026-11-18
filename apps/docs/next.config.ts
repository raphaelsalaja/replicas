import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@replicas/ui"],
  agentRules: false,
  rewrites: async () => [{ source: "/:section(overview|foundations|components)/:slug.md", destination: "/md/:section/:slug" }],
};

export default config;
