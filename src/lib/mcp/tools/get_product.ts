import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { PRODUCTS } from "../products";

export default defineTool({
  name: "get_product",
  title: "Get product",
  description: "Look up a single product by catalog number or (case-insensitive) name.",
  inputSchema: {
    query: z.string().min(1).describe("Catalog number (e.g. '008') or product name (e.g. 'Sargol Saffron')."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query }) => {
    const q = query.trim().toLowerCase();
    const item = PRODUCTS.find((p) => p.n === q || p.name.toLowerCase() === q)
      ?? PRODUCTS.find((p) => p.name.toLowerCase().includes(q));
    if (!item) {
      return { content: [{ type: "text", text: `No product found for "${query}".` }], isError: true };
    }
    return {
      content: [{ type: "text", text: JSON.stringify(item, null, 2) }],
      structuredContent: { item },
    };
  },
});
