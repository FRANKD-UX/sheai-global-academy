/** Resolve public assets under either a domain root or a project hosting path. */
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
