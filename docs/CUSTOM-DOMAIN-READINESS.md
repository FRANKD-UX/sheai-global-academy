# Custom-domain readiness

No official SHE.AI domain has been supplied or configured. This guide uses
`https://<official-domain.example>` only as a placeholder. Do not create a
`CNAME` file or change public canonical URLs until the client confirms the exact
domain and authorises migration.

## Current configuration

- GitHub Pages publishes below `/sheai-global-academy/`.
- `BASE_PATH` controls Vite assets and React Router navigation.
- `SITE_URL` controls canonical URLs, sitemap entries, structured metadata and
  social image origins.
- Root-hosted builds use `BASE_PATH=/`.
- `INDEXING_MODE=public` (the default) emits an indexable robots file.
- `INDEXING_MODE=preview` emits `Disallow: /` and a `noindex, nofollow` meta
  directive. This is launch coordination, not access control.
- The production HTML audit rejects localhost/private origins, bad base paths,
  missing assets and invalid resource URLs.

## Information required from SHE.AI

1. The approved official domain and whether `www` or the apex is canonical.
2. The DNS provider and the account owner who can approve changes.
3. Confirmation that GitHub Pages remains the host.
4. Approval of the legal entity, organisation URL and public indexing date.
5. Access to update external profiles and sharing destinations after migration.

## GitHub Pages and DNS sequence

1. Preserve the current Pages deployment while the domain is verified.
2. Add the approved custom domain in GitHub Pages settings.
3. Configure the provider’s documented `A`/`AAAA` records for the apex and a
   `CNAME` for `www`, as appropriate.
4. Wait for DNS verification before enabling “Enforce HTTPS”.
5. Build with:

   ```sh
   BASE_PATH=/ \
   SITE_URL=https://<official-domain.example> \
   INDEXING_MODE=preview \
   npm run build
   ```

6. Run prerendering and production URL assertions against the root base.
7. Review every canonical, Open Graph image, sitemap URL and structured-data
   organisation URL.
8. After organisational approval, rebuild with `INDEXING_MODE=public`.

## Metadata and migration checks

- Canonical and Open Graph URLs must use the approved origin with no repository
  subdirectory.
- All internal asset/navigation URLs must resolve from `/`.
- `sitemap.xml` and `robots.txt` must use the approved origin.
- The 1200×630 social assets must return `200` at their new root paths.
- Existing GitHub Pages URLs should redirect to the canonical domain only after
  the official domain is stable and approved.
- Search Console/Bing verification, analytics and external profiles are
  separate organisational decisions; no credentials are required by this
  frontend.

## Verification and rollback

Verify the homepage, Book One, Passport, membership, contact, all static routes,
the custom 404, direct navigation and reloads. Run the existing production HTML
guard before publication. If DNS, HTTPS or routing fails, remove the custom
domain from Pages settings, restore the previous DNS records and continue
serving the verified repository-subdirectory deployment. Do not change
canonical URLs to the new domain until the rollback decision is complete.
