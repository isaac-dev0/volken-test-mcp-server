import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js"
import { createServer } from "node:http"
import { z } from "zod"

const server = new McpServer({
  name: "test-mcp-server",
  version: "0.1.0",
})

server.tool("echo", "Echoes the input message back", { message: z.string() }, async ({ message }) => {
  return {
    content: [{ type: "text", text: message }],
  }
})

server.tool(
  "add",
  "Adds two numbers together",
  { a: z.number(), b: z.number() },
  async ({ a, b }) => {
    return {
      content: [{ type: "text", text: String(a + b) }],
    }
  },
)

const PORT = parseInt(process.env.PORT || "8080", 10)

const transports = {}

const httpServer = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)

  if (url.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" })
    res.end(JSON.stringify({ status: "ok" }))
    return
  }

  if (url.pathname === "/sse" && req.method === "GET") {
    const transport = new SSEServerTransport("/messages", res)
    transports[transport.sessionId] = transport
    await server.connect(transport)
    return
  }

  if (url.pathname === "/messages" && req.method === "POST") {
    const sessionId = url.searchParams.get("sessionId")
    const transport = transports[sessionId]

    if (!transport) {
      res.writeHead(404)
      res.end("Session not found")
      return
    }
    
    let body = ""
    req.on("data", (chunk) => {
      body += chunk
    })
    req.on("end", async () => {
      await transport.handlePostMessage(req, res, body)
    })
    return
  }

  res.writeHead(404)
  res.end("Not found")
})

httpServer.listen(PORT, () => {
  console.log(`Test MCP server listening on port ${PORT}`)
})
