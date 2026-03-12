#!/usr/bin/env node
import { readFile } from "fs/promises";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Resvg } from "@resvg/resvg-js";
import { z } from "zod";

const server = new McpServer({
  name: "svg-mcp",
  version: "1.0.0",
});

function viewSvgToResponse(svg: string, width?: number) {
  const opts: Record<string, unknown> = {};
  if (width) {
    opts.fitTo = { mode: "width" as const, value: width };
  }

  const resvg = new Resvg(svg, opts);
  const viewed = resvg.render();
  const pngBuffer = viewed.asPng();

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

server.registerTool(
  "viewSVG",
  {
    title: "View SVG",
    description:
      "Views an SVG string. Use this to preview an SVG code.",
    inputSchema: {
      svg: z.string().describe("The SVG markup string to view"),
      width: z
        .number()
        .int()
        .positive()
        .optional()
        .describe("Optional width in pixels to scale the output image"),
    },
  },
  async ({ svg, width }) => viewSvgToResponse(svg, width)
);

server.registerTool(
  "viewSVGFile",
  {
    title: "View SVG File",
    description:
      "Reads an SVG file from disk. Use this to preview an SVG file.",
    inputSchema: {
      path: z.string().describe("Absolute or relative path to the SVG file"),
      width: z
        .number()
        .int()
        .positive()
        .optional()
        .describe("Optional width in pixels to scale the output image"),
    },
  },
  async ({ path, width }) => {
    const svg = await readFile(path, "utf-8");
    return viewSvgToResponse(svg, width);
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
