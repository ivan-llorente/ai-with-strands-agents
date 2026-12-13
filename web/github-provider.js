// Only the public OAuth client ID belongs in version control.
import fs from "node:fs";
const [environment, clientId] = process.argv.slice(2);
if (
  !["preview", "production"].includes(environment) ||
  !/^([A-Za-z0-9._-]{8,30})$/.test(clientId ?? "")
) {
  throw Error(
    "Usage: node web/github-provider.js preview|production PUBLIC_CLIENT_ID",
  );
}
const file = new URL("../amplify.jsonc", import.meta.url);
const config = JSON.parse(fs.readFileSync(file, "utf8"));
const env = config.env[environment];
env.backend ??= {};
env.backend.auth ??= structuredClone(config.backend.auth);
env.backend.auth.socialProviders ??= {};
env.backend.auth.socialProviders.github = {
  clientId,
  clientSecret: "${env:GITHUB_CLIENT_SECRET}",
};
fs.writeFileSync(file, JSON.stringify(config, null, 2) + "\n");
