# abx-suite

The start of a full-stack app: a Go backend and a [Qwik](https://qwik.dev) frontend, side by side.

| Folder | What's there now |
|--------|------------------|
| `abx-api.go/` | A Go program that loads `.env`, connects to [Neo4j](https://neo4j.com) with the official v6 driver, checks connectivity, and logs "Connection established." No HTTP API yet |
| `abx-web.qwik/` | A Qwik City starter with two routes: `/` and `/helloworld` |

## Run the backend

```bash
cd abx-api.go
cat > .env <<'ENV'
NEO4J_URI=neo4j+s://<instance>.databases.neo4j.io
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=<password>
ENV
go run .
```

It panics if `.env` is missing or Neo4j can't be reached.

## Run the frontend

```bash
cd abx-web.qwik
bun install
bun run dev      # vite --mode ssr
bun run build
```
