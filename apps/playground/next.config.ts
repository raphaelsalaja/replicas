import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@replicas/linear"],
  agentRules: false,
};

export default config;
