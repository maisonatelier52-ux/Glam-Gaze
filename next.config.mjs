import data from "./data/data.json" with { type: "json" };
import { validateArticles } from "./editorial.mjs";

validateArticles(data.articles);

export default {
  // Normalize the slash together with host, case and legacy paths in proxy.js.
  skipTrailingSlashRedirect: true,
};
