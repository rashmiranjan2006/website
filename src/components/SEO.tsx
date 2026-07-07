import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  url: string;
  image?: string;
  schema?: Record<string, any> | Record<string, any>[];
}

export default function SEO({ title, description, url, image = "/logo.jpg", schema }: SEOProps) {
  useEffect(() => {
    // Helper to safely set meta tags
    const setMetaTag = (selector: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${selector}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, selector);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // Helper to safely set link tags (like canonical)
    const setLinkTag = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    // Document Title
    document.title = title;

    // Standard Meta
    setMetaTag("description", description, "name");

    // Open Graph
    setMetaTag("og:title", title, "property");
    setMetaTag("og:description", description, "property");
    setMetaTag("og:url", url, "property");
    setMetaTag("og:image", image, "property");
    setMetaTag("og:type", "website", "property");
    setMetaTag("og:site_name", "SRIKANTA KUMAR SAHU", "property");

    // Twitter Card
    setMetaTag("twitter:card", "summary_large_image", "name");
    setMetaTag("twitter:title", title, "name");
    setMetaTag("twitter:description", description, "name");
    setMetaTag("twitter:image", image, "name");

    // Canonical
    setLinkTag("canonical", url);

    // JSON-LD Schema
    const scriptId = "seo-schema";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement;
    
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.id = scriptId;
        scriptEl.type = "application/ld+json";
        document.head.appendChild(scriptEl);
      }
      // Stringify safely and ensure it works inside the script tag
      scriptEl.textContent = JSON.stringify(schema).replace(/</g, '\\u003c');
    } else if (scriptEl) {
      // Remove if no schema for this page
      scriptEl.remove();
    }

  }, [title, description, url, image, schema]);

  return null; // Component does not render anything in the DOM body
}
