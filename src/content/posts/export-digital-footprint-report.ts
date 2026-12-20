import type { Post } from "../types";

export const post: Post = {
  slug: "export-digital-footprint-report",
  title: "Exporting Your Digital Footprint as JSON, CSV, or Printable Report",
  description: "Save your search results locally as JSON, CSV, plain text, or a clean print/PDF report without ever creating an account.",
  date: "2026-12-18",
  tags: ["guide", "privacy"],
  tldr: "Because Who Am I Online stores nothing on its servers, all exports are generated directly in your browser. Download JSON for scripts, CSV for spreadsheets, or print a clean report to track which accounts you have deleted.",
  body: [
    { p: "Cleaning up dozens of old accounts takes more than one sitting. Instead of keeping your search results on a company's server, Who Am I Online lets you export them straight to your device." },
    { h: "Export formats available" },
    { ul: ["JSON: full structured profile metadata for archiving or scripting", "CSV: opens in Excel, Numbers, or Google Sheets so you can add a 'Deleted' column", "Text: quick plain-text summary you can paste into notes", "Print / PDF: clean print-styled layout with background rain and buttons hidden"] },
  ],
};
