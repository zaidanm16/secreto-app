# Contributing

## Content rules

1. **One Diátaxis type per page.** Put tutorials in `tutorials/`, task guides in
   `how-to/`, factual lists in `reference/`, and conceptual "why" pages in
   `explanation/`. A page that teaches and lists facts at once must be split.
2. **English and Indonesian for every page.** English lives at the content
   root, Indonesian under `src/content/docs/id/` with the same path. A page in
   one language only fails CI.
3. **Terminology.** Use the Indonesian terms in `TRANSLATION.md`, which mirror
   the Secreto app UI.
4. **Relative internal links only.** The site is served under a base path, so
   write `../reference/foo/`, never `/reference/foo/`. The link checker
   resolves them from each page's URL.

## Public-safety rules

This repository is public. Never add:

- Secreto application source, build output, Dockerfiles, Helm templates,
  migrations, or API specs.
- Internal hostnames, IP addresses, registry URLs, cluster or namespace names,
  employee usernames, or private repository paths.
- Real ENV values, secrets, keys, or screenshots with real data. Use
  `secreto.example.com`, `<your-registry>`, and `<YOUR_LICENSE_KEY>`.

CI enforces a file-type allowlist and scans for known forbidden identifiers,
but review is the real gate: a leak cannot be un-published.

## Workflow

```bash
npm run check   # must pass before a PR
```

Commits follow Conventional Commits (`docs: ...`, `feat: ...`, `chore: ...`).
Open a pull request; do not push to `main` directly.
