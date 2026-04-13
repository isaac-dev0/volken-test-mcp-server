# Test MCP Server

Minimal MCP server for testing the Volken deploy pipeline. Two tools:

- **echo** — returns the input message
- **add** — adds two numbers

## Usage

```bash
npm install
npm start
```

Listens on port 8080 (configurable via `PORT` env var).

## To use as a test forge

Push this directory to a separate GitHub repo, then use `volken deploy` or the API to deploy it through the platform.
