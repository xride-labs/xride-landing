import { useEffect } from "react";
import seo from "../seo.json";

type RoutePath = keyof typeof seo.routes;

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps title, description, canonical and social tags in step with the route. */
export function useSeo(path: RoutePath) {
  useEffect(() => {
    const { title, description } = seo.routes[path];
    const url = `${seo.site}${path === "/" ? "/" : path}`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
  }, [path]);
}
