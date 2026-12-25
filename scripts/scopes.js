// Lerna can select all public packages directly outside GitHub Actions.
// Keep the change and release filters for CI and local release rehearsals.
module.exports =
  process.env.GITHUB_ACTION || process.env.GITHUB_REF
    ? require("./github.js").lernaScopes
    : ["--no-private"];
