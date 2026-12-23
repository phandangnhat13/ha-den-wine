import { useEffect } from "react";

/**
 * Sets the document title and meta description for the current page, so each
 * route has meaningful metadata for tabs, bookmarks and link previews.
 */
export function usePageMeta(title: string, description: string): void {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    const previous = meta.getAttribute("content") ?? "";
    meta.setAttribute("content", description);
    return () => {
      // pages set their own meta on mount; restore only if nothing replaced it
      if (meta && meta.getAttribute("content") === description) meta.setAttribute("content", previous);
    };
  }, [title, description]);
}
