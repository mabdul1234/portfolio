import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "site",
        label: "Home page & contact",
        path: "content/site",
        format: "json",
        ui: { allowedActions: { create: false, delete: false }, router: () => "/" },
        fields: [
          { type: "string", name: "name", label: "Name", required: true },
          { type: "string", name: "headerTag", label: "Top-right tag line" },
          { type: "string", name: "intro", label: "Intro paragraph", ui: { component: "textarea" } },
          { type: "image", name: "headshot", label: "Headshot (landscape works best)" },
          { type: "image", name: "resume", label: "Resume PDF" },
          { type: "string", name: "email", label: "Email" },
          { type: "string", name: "linkedin", label: "LinkedIn URL" },
          { type: "string", name: "github", label: "GitHub URL" },
          { type: "string", name: "fanCaption", label: "Caption under the fan" },
          { type: "string", name: "footerLine", label: "Footer line" },
        ],
      },
      {
        name: "project",
        label: "Projects",
        path: "content/projects",
        format: "md",
        ui: { router: ({ document }) => `/projects/${document._sys.filename}` },
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          { type: "string", name: "short", label: "Short name (fan button)" },
          { type: "string", name: "role", label: "Role · dates" },
          { type: "number", name: "order", label: "Order (1 = first)" },
          {
            type: "string", name: "summary", label: "Summary",
            description: "Wrap numbers in **double asterisks** to highlight them, e.g. **4,000+ lb**",
            ui: { component: "textarea" },
          },
          { type: "image", name: "cover", label: "Cover image" },
          { type: "image", name: "gallery", label: "Gallery images", list: true },
          {
            type: "object", name: "documents", label: "Documents (PDFs)", list: true,
            ui: { itemProps: (item) => ({ label: item?.label || "Document" }) },
            fields: [
              { type: "string", name: "label", label: "Label" },
              { type: "image", name: "file", label: "File" },
            ],
          },
          { type: "rich-text", name: "body", label: "Case study", isBody: true },
        ],
      },
      {
        name: "timeline",
        label: "Timeline",
        path: "content/timeline",
        format: "json",
        ui: { router: () => "/#resume" },
        fields: [
          { type: "string", name: "label", label: "Label", isTitle: true, required: true },
          { type: "string", name: "dateLabel", label: "Date as shown (e.g. Summer 2026)" },
          { type: "string", name: "start", label: "Start (YYYY-MM)", required: true },
          { type: "string", name: "end", label: "End (YYYY-MM, blank if ongoing)" },
          { type: "boolean", name: "current", label: "Still going?" },
          { type: "image", name: "image", label: "Photo" },
        ],
      },
    ],
  },
});
