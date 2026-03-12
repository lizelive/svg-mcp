import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Resvg } from "@resvg/resvg-js";
import { z } from "zod";

const server = new McpServer({
  name: "svg-mcp",
  version: "1.0.0",
});

server.registerTool(
  "renderSVG",
  {
    title: "Render SVG",
    description:
      "Renders an SVG string to a PNG image and returns it as a base64-encoded image. Use this to preview SVG markup.",
    inputSchema: {
      svg: z.string().describe("The SVG markup string to render"),
      width: z
        .number()
        .int()
        .positive()
        .optional()
        .describe("Optional width in pixels to scale the output image"),
    },
  },
  async ({ svg, width }) => {
    const opts: Record<string, unknown> = {};
    if (width) {
      opts.fitTo = { mode: "width" as const, value: width };
    }

    const resvg = new Resvg(svg, opts);
    const rendered = resvg.render();
    const pngBuffer = rendered.asPng();

    return {
      content: [
        {
          type: "image" as const,
          data: Buffer.from(pngBuffer).toString("base64"),
          mimeType: "image/png" as const,
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
