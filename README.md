# Secreto Documentation

[![Docs](https://img.shields.io/badge/docs-zaidanm16.github.io%2Fsecreto--app-4A90D9?logo=markdown&logoColor=white)](https://zaidanm16.github.io/secreto-app/)
[![Deploy workflow](https://github.com/zaidanm16/secreto-app/actions/workflows/deploy.yml/badge.svg)](https://github.com/zaidanm16/secreto-app/actions/workflows/deploy.yml)

**The public documentation for Secreto, the environment variable manager for HashiCorp Vault and GitLab CI/CD.**

Read it at **[zaidanm16.github.io/secreto-app](https://zaidanm16.github.io/secreto-app/)**.

Secreto gives teams one interface to read, edit, compare, search, and audit environment variables for their applications across HashiCorp Vault and GitLab CI/CD. This repository holds the published documentation only: no application source code.

### What is documented

- **Using Secreto**: managing ENV variables, comparing environments, searching ENV, managing users, configuring connections, reading audit logs, and account settings.
- **Deploying Secreto**: installing with Helm, configuring PostgreSQL and migrations, routing and TLS, applying a license, and upgrading or rolling back.
- **Understanding Secreto**: why Vault and GitLab are both supported, how the audit trail works, the security model, and an architecture overview.

### Languages

The documentation ships in **English** (default, at `/`) and **Bahasa Indonesia** (at `/id/`). The in-app interface supports six languages; see the [supported languages](https://zaidanm16.github.io/secreto-app/reference/supported-languages/) page.

### Local development

```bash
npm install
npm run dev
```

Open the URL Astro prints (usually `http://localhost:4321`). The site is served under the `/secreto-app` base path when deployed, so use relative internal links.

### Checks

```bash
npm run check
```

Runs locale parity, public-safety, link, and file-type checks, then builds.

### Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Terminology for Indonesian pages lives in [TRANSLATION.md](TRANSLATION.md).

### License

The documentation is licensed under [CC BY 4.0](LICENSE). The Secreto application itself is proprietary.
