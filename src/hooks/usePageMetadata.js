import { useEffect } from "react";

function upsertMeta(selector, attrName, attrValue, content) {
    const existing = document.head.querySelector(selector);
    if (existing) {
        const previous = existing.getAttribute("content");
        existing.setAttribute("content", content);
        return () => {
            if (previous === null) {
                existing.removeAttribute("content");
            } else {
                existing.setAttribute("content", previous);
            }
        };
    }

    const meta = document.createElement("meta");
    meta.setAttribute(attrName, attrValue);
    meta.setAttribute("content", content);
    document.head.appendChild(meta);
    return () => {
        meta.remove();
    };
}

function upsertLink(rel, href) {
    const existing = document.head.querySelector(`link[rel="${rel}"]`);
    if (existing) {
        const previous = existing.getAttribute("href");
        existing.setAttribute("href", href);
        return () => {
            if (previous === null) {
                existing.removeAttribute("href");
            } else {
                existing.setAttribute("href", previous);
            }
        };
    }

    const link = document.createElement("link");
    link.setAttribute("rel", rel);
    link.setAttribute("href", href);
    document.head.appendChild(link);
    return () => {
        link.remove();
    };
}

export function usePageMetadata({ title, description, robots, url }) {
    useEffect(() => {
        const cleanups = [];

        if (title) {
            const previousTitle = document.title;
            document.title = title;
            cleanups.push(() => {
                document.title = previousTitle;
            });
            cleanups.push(upsertMeta('meta[property="og:title"]', "property", "og:title", title));
            cleanups.push(upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", title));
        }

        if (description) {
            cleanups.push(upsertMeta('meta[name="description"]', "name", "description", description));
            cleanups.push(upsertMeta('meta[property="og:description"]', "property", "og:description", description));
            cleanups.push(upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", description));
        }

        if (robots) {
            cleanups.push(upsertMeta('meta[name="robots"]', "name", "robots", robots));
        }

        if (url) {
            cleanups.push(upsertLink("canonical", url));
            cleanups.push(upsertMeta('meta[property="og:url"]', "property", "og:url", url));
            cleanups.push(upsertMeta('meta[name="twitter:url"]', "name", "twitter:url", url));
        }

        return () => {
            for (let i = cleanups.length - 1; i >= 0; i -= 1) {
                cleanups[i]();
            }
        };
    }, [title, description, robots, url]);
}
