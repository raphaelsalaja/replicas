import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@replicas/ui"],
  agentRules: false,
};

export default config;
