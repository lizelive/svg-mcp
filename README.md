# svg-mcp

An MCP (Model Context Protocol) server that lets AI assistants render and view SVG content as images.

## Tools

| Tool | Description |
|------|-------------|
| `viewSVG` | Renders an SVG string and returns it as a PNG image |
| `viewSVGFile` | Reads an SVG file from disk and returns it as a PNG image |

Both tools accept an optional `width` parameter to scale the output image.

## Installation

### Via npx (no install required)

```json
{
  "mcpServers": {
    "svg-mcp": {
      "command": "npx",
      "args": ["svg-mcp"]
    }
  }
}
```

### Global install

```bash
npm install -g svg-mcp
```

Then configure:

```json
{
  "mcpServers": {
    "svg-mcp": {
      "command": "svg-mcp"
    }
  }
}
```


## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Build and run
npm start
```

## License

MIT
