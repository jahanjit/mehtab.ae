import { defineTool } from "@lovable.dev/mcp-js";

const CONTACT = {
  company: "Al Mehtab",
  established: 1927,
  email: "info@almehtab.ae",
  office: {
    address: "Office 501, Bay Square, Building 10, Business Bay, Dubai, United Arab Emirates",
    city: "Dubai",
    country: "United Arab Emirates",
  },
  hours: {
    sundayToThursday: "09:00 — 17:00 GST",
    saturday: "10:00 — 14:00 GST",
    friday: "Closed",
  },
  notes: "Visits are by appointment. Please write ahead and the concierge will arrange accordingly.",
};

export default defineTool({
  name: "get_contact_info",
  title: "Get contact info",
  description: "Return Al Mehtab's public contact details: office address, email, and office hours.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(CONTACT, null, 2) }],
    structuredContent: CONTACT,
  }),
});
