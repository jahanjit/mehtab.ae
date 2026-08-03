import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { PRODUCTS } from "../products";

export default defineTool({
  name: "list_products",
  title: "List products",
  description: "List Al Mehtab's product catalog. Optionally filter by category (e.g. 'Nuts', 'Spices', 'Saffron', 'Dried Fruits', 'Pulses', 'Seeds', 'Gums & Herbs').",
  inputSchema: {
    category: z.string().optional().describe("Optional category filter, case-insensitive."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ category }) => {
    const items = category
      ? PRODUCTS.filter((p) => p.category.toLowerCase() === category.toLowerCase())
      : PRODUCTS;
    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
      structuredContent: { items },
    };
  },
});
