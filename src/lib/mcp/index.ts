import { defineMcp } from "@lovable.dev/mcp-js";
import listProducts from "./tools/list_products";
import getProduct from "./tools/get_product";
import listCategories from "./tools/list_categories";
import getContactInfo from "./tools/get_contact_info";

export default defineMcp({
  name: "al-mehtab-mcp",
  title: "Al Mehtab",
  version: "0.1.0",
  instructions:
    "Public tools for Al Mehtab — a Dubai house sourcing exceptional spices, nuts, and dried fruits since 1927. Use `list_categories` and `list_products` to browse the catalog, `get_product` to look up a specific item by number or name, and `get_contact_info` for office details.",
  tools: [listProducts, getProduct, listCategories, getContactInfo],
});
