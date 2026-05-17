# Volken Test MCP Server

Minimal MCP server used as a test fixture for the Volken BYOS deploy pipeline.
Implements the [Streamable HTTP transport](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports#streamable-http)
in stateless mode.

## Tools

- **echo** — returns the input message
- **add** — adds two numbers together

## Endpoints

| Path | Method | Purpose |
|---|---|---|
| `/mcp` | `GET` / `POST` | Streamable HTTP transport endpoint |
| `/health` | `GET` | Liveness check (returns `{ "status": "ok" }`) |

## Local usage

```bash
npm install
npm start
```

Listens on port `8080` (override with the `PORT` env var).

## Deploying as a Volken forge

Point a Volken forge at this repo's URL and let the BYOS pipeline build the
included `Dockerfile`. The container exposes port `8080`; the gateway will
proxy `/mcp` through to it.

Testing 321
