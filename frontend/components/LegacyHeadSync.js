"use client";

import { useEffect } from "react";

/**
 * After React hydrates, it puts back the server <title> and adds its own
 * <meta name="viewport">. The page scripts may have changed both before that
 * (events/event.html sets the event name as the title; tablet-zoom.js sets the
 * tablet viewport), so keep what the page scripts set, as on the static site.
 */
export default function LegacyHeadSync() {
  useEffect(() => {
    // Title: page scripts always go through the document.title setter (which
    // records window.__gogoTitle), so any other change is React restoring the
    // server title – put the page's title back.
    const keepTitle = () => {
      if (window.__gogoTitle && document.title !== window.__gogoTitle) {
        document.title = window.__gogoTitle;
      }
    };

    // Viewport: the first <meta name="viewport"> is the one tablet-zoom.js
    // holds and updates; copy its content to any <meta> React added after it.
    const syncViewport = () => {
      const [pageMeta, ...others] = document.querySelectorAll('meta[name="viewport"]');
      if (!pageMeta) return;
      const content = pageMeta.getAttribute("content");
      others.forEach((m) => m.getAttribute("content") !== content && m.setAttribute("content", content));
    };

    const sync = () => {
      keepTitle();
      syncViewport();
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["content"],
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
