/** Single deployment source. SITE_URL includes BASE_PATH, matching the existing Pages convention. */
export function deployment(env = process.env) {
  const siteUrl = (
    env.SITE_URL || "https://frankd-ux.github.io/sheai-global-academy"
  ).replace(/\/$/, "");
  const url = new URL(siteUrl);
  if (
    url.protocol !== "https:" ||
    url.port ||
    url.search ||
    url.hash ||
    /localhost|\.local$|^127\.|^0\.|^10\.|^192\.168\.|^\[/.test(url.hostname)
  )
    throw new Error(
      "SITE_URL must be a public HTTPS URL without ports, query or fragment.",
    );
  const basePath = (
    env.BASE_PATH || (url.pathname === "/" ? "/" : url.pathname + "/")
  ).replace(/\/?$/, "/");
  if (
    !basePath.startsWith("/") ||
    basePath.includes("//") ||
    (url.pathname.replace(/\/$/, "") || "") !== basePath.replace(/\/$/, "")
  )
    throw new Error("SITE_URL path must match BASE_PATH.");
  const indexing = env.INDEXING_MODE || "public";
  if (!["public", "preview"].includes(indexing))
    throw new Error("INDEXING_MODE must be public or preview.");
  return {
    siteUrl,
    basePath,
    indexing,
    robots: indexing === "preview" ? "noindex, nofollow" : "index, follow",
  };
}
