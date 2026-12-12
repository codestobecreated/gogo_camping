import fs from "node:fs";
import path from "node:path";
import LegacyHeadSync from "./LegacyHeadSync";
import { TITLE_HOOK } from "./titleHook";

/**
 * Renders a page's markup on the server (good for SEO), exactly as written
 * in content/<file>. The page's own scripts inside the markup run in the
 * browser just like they did on the static site.
 */
export default function LegacyPage({ file }) {
  const html = fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: TITLE_HOOK }} />
      <div
        style={{ display: "contents" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <LegacyHeadSync />
    </>
  );
}
