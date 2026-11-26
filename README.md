<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/beacon_dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./docs/beacon.svg">
    <img alt="Beacon" src="./docs/beacon.svg" width="42%">
  </picture>
</p>

<h3 align="center">Self-hosted monitoring and status pages, in one process</h3>

<p align="center">
  <a href="https://github.com/Dxlxz/beacon/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Dxlxz/beacon/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Node" src="https://img.shields.io/badge/node-%E2%89%A5%2026-339933">
  <img alt="Databases" src="https://img.shields.io/badge/storage-sqlite%20%7C%20mariadb-0284c7">
</p>

<p align="center">
  <img alt="Dashboard: monitor list on the left, the selected monitor on the right — uptime bars, response time and the failing check" src="./docs/dashboard.png" width="100%">
</p>

---

**Beacon** watches the services you run and tells you the moment one of them stops answering. Heartbeats, response
time, TLS expiry and container state go in; notifications, status pages and a history you can point at come out. One
Node process, SQLite by default, no account anywhere.

It is the operations piece of a stack: [Tessera](https://github.com/Dxlxz/tessera) builds pipelines,
[Lintel](https://github.com/Dxlxz/lintel) guards them, [Quorum](https://github.com/Dxlxz/quorum) puts agents on top —
and Beacon is what tells you any of it fell over at 03:00.

## What it watches

| | |
|---|---|
| **HTTP(s) / keyword / JSON query** | Any endpoint, with a condition on the body — status code alone is not a health check |
| **TCP, ICMP ping, DNS, gRPC** | The layers under HTTP, including certificate expiry per host |
| **Push / heartbeat** | Your batch job calls in; a missed window is a failure (this is the only way to monitor cron) |
| **Docker containers** | Container up/down and restart state, via the local socket |
| **Databases** | MySQL/MariaDB, PostgreSQL, MSSQL, MongoDB, Redis, Oracle and SQL Server checks with custom queries |
| **Groups, tags, maintenance windows** | Silence the planned work, keep the alerts for the unplanned |

## What it sends

80+ notification providers including email (SMTP), Slack, Discord, Teams, Telegram, PagerDuty, ntfy, Pushover,
webhooks, and apprise — plus a **status page** per audience, with badges and an incident history you can embed.

## Cheap to hold

- **SQLite by default**; MySQL/MariaDB if you already run one. Embedded MariaDB is also supported.
- **Docker-first**: one container, one volume (`data/`), upgrade by pulling.
- **i18n built in** (80+ locales) and a **dark theme** by default; the UI ships precompiled, so the server has
  nothing to build at runtime.
- **Two-factor auth** and per-user permissions for the desk you actually show people.

## Run it

```shell
git clone https://github.com/Dxlxz/beacon.git
cd beacon
npm ci
npm run build          # frontend → dist/

npm start              # http://localhost:3001
```

First launch runs a database setup screen, then an admin account, then the dashboard — no config file to write by
hand.

Docker equivalent:

```shell
docker run -d -p 3001:3001 -v beacon-data:/app/data --name beacon beacon
```

## Layout

```
server/        node HTTP server, auth, sockets, monitor checks, notification fan-out
src/           Vue 3 frontend: dashboard, monitor editor, status pages, settings
db/            drizzle schema and migrations (SQLite and MariaDB)
test/          backend tests (node:test), frontend tests, Playwright e2e, fixtures
extra/         release and translation tooling, push client, healthcheck
```

## Development

```shell
npm run dev            # server + vite with hot reload
npm run lint           # eslint + stylelint
npm run test-backend   # node:test, spins up real databases through testcontainers
npm run test-e2e       # playwright, against a built frontend
```

The backend suite talks to real database engines rather than mocks — a monitor that "works" against a fake driver
is not a monitor. That makes it slow and makes it worth running before a release, not on every save.

## Where this is going

- [ ] SLO objects: target and error budget per monitor, not just a 30-day uptime percentage
- [ ] Incident timeline shared between related monitors (one outage, one page)
- [ ] Export a status page as a static bundle for CDN hosting
- [ ] Monitor dependencies: a failing upstream is one alert, not nine

## License and lineage

MIT — see [LICENSE](./LICENSE) and [NOTICE](./NOTICE).

Beacon is developed from the Uptime Kuma codebase (MIT, Louis Lam), with the package, product name, environment
prefix (`BEACON_*`), assets, README and CI rebuilt. The Docker build still consumes the upstream base images it was
built against. Upstream copyright is retained.
