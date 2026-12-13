const url = process.env.AMPLIFY_BACKEND_URL || "";
const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY || "";
if (Boolean(url) !== Boolean(key))
  throw Error("Both public Amplify settings are required");
export default {
  devIndicators: false,
  agentRules: false,
  experimental: { cpus: 3, agentUpgrade: false },
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  env: {
    NEXT_PUBLIC_BACKEND_URL: url,
    NEXT_PUBLIC_PUBLISHABLE_KEY: key,
    NEXT_PUBLIC_GITHUB: process.env.ACADEMY_GITHUB || "false",
  },
};
