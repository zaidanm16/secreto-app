# Translation glossary

The Indonesian documentation uses the same vocabulary as the Secreto app UI,
so a reader who knows the app recognizes the same words in the docs.

| English | Indonesian used in Secreto |
|---|---|
| application | aplikasi |
| environment | environment |
| environment variable | variable environment (also "variabel ENV") |
| secret | secret (kept as-is) |
| connection | koneksi |
| user | pengguna |
| role | peran |
| permission | izin |
| audit log | log audit |
| settings | pengaturan |
| save | simpan |
| delete | hapus |
| compare | bandingkan |
| search | cari |
| export | ekspor |
| production | Production |
| staging | Staging |
| development | Development |
| hotfix | Hotfix |
| PIN | PIN |
| license | lisensi |

## Rules

- Keep names identical to the app UI: nouns like *environment*, *variable*,
  *Production*, and *Staging* are not paraphrased.
- Product names (Secreto, Vault, GitLab, Kubernetes, Helm, PostgreSQL) and
  role names (Admin, Operational, Developer) are never translated.
- Translate prose normally ("To save a variable, …" → "Untuk menyimpan
  variable, …"), but always use the glossary term for the object being
  described.
- If the app has no Indonesian string for a term, keep the English technical
  term and add a row here with `(kept as-is)`.

A fluent review of the Indonesian pages is recommended before the repository
goes public.
