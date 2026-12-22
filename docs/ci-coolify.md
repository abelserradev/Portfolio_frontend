# CI and Coolify deploy

## Local hooks

```bash
pip install pre-commit
pre-commit install
pre-commit install --hook-type pre-push
# Or: ./init.test --hooks
```

Pre-commit: gitleaks, hygiene, ESLint on staged `.ts`/`.tsx`, `tsc --noEmit`, and `pnpm audit --audit-level=high` when `package.json` or `pnpm-lock.yaml` change.
Pre-push: `pnpm run lint && pnpm test` (entry uses `bash -c` so the chain stays intact on Windows).
`pnpm build` stays in CI, not on every push.

## Local start

`./init.test` starts only this frontend on port `3000`. It does not start the backend and does not call Coolify.

- `./init.test --check` validates Node, pnpm and port `3000`
- `./init.test --prod` builds and serves the production bundle
- `./init.test --stop` stops only the process started by this script

`.env.example` points `NEXT_PUBLIC_API_URL` at `http://localhost:8010/api/v1`. The local backend from the other repo listens on `8011`; change `.env.local` if the UI should call that API.

## GitHub Actions

- **CI** — ESLint, `tsc --noEmit`, Vitest, Next.js build, `pnpm audit` and pre-commit on `main`, `develop`, `desarrollo`.
- **Docker** — hadolint and image build, without publishing the image.
- **Deploy Coolify** — runs after a successful CI on `main`/`develop`, or via `workflow_dispatch`, on a **self-hosted** runner (`portfolio-coolify`) on the Coolify host.

### Self-hosted runner

Public `coolify.buildforge.work` returns Cloudflare 403 to GitHub-hosted runners. Deploy jobs therefore use:

- `runs-on: [self-hosted, linux, portfolio-coolify]`
- Local API: `http://127.0.0.1:8000/api/v1/deploy?uuid=<app>&force=false`

Server paths: `~/actions-runner-portfolio-frontend` (+ backend twin); start script `~/bin/start-portfolio-runners.sh` (`@reboot` crontab).

### Repository secrets

| Secret | Value |
|--------|--------|
| `COOLIFY_WEBHOOK_FRONTEND` | `http://127.0.0.1:8000/api/v1/deploy?uuid=<frontend-uuid>&force=false` |
| `COOLIFY_TOKEN` | Coolify API token with **deploy** permission (`Authorization: Bearer`) |

Do not commit the URL or token. Trailing CR/LF are stripped in the job (avoids curl exit 43).

## Avoid double deploys

Keep Coolify **Manual deployments only** / auto-deploy off when GitHub Actions triggers deploy after CI.
