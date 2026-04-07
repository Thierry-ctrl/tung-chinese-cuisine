import { useEffect } from "react";
import { siteContent } from "@/content/siteContent";

export function SEO() {
  useEffect(() => {
    document.title = siteContent.seo.title;
    
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMetaTag("description", siteContent.seo.description);
    setMetaTag("keywords", siteContent.seo.keywords.join(", "));
    setMetaTag("og:title", siteContent.seo.title, true);
    setMetaTag("og:description", siteContent.seo.description, true);
    setMetaTag("og:image", siteContent.seo.ogImage, true);
    setMetaTag("og:type", "website", true);
  }, []);

  return null;
}
