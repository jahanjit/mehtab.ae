import { defineTool } from "@lovable.dev/mcp-js";
import { CATEGORIES } from "../products";

export default defineTool({
  name: "list_categories",
  title: "List categories",
  description: "List all product categories in the Al Mehtab collection.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: CATEGORIES.join(", ") }],
    structuredContent: { categories: CATEGORIES },
  }),
});
