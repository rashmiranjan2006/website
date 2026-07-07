import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useEffect, useState } from "react";

export default function Breadcrumbs() {
  const location = useLocation();
  const [schema, setSchema] = useState<any>(null);

  const pathnames = location.pathname.split("/").filter((x) => x);

  // Capitalize first letter of path
  const formatText = (text: string) => text.charAt(0).toUpperCase() + text.slice(1).replace(/-/g, " ");

  // Breadcrumb schema generation
  useEffect(() => {
    const itemListElement = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://yourwebsite.com/"
      }
    ];

    let currentUrl = "https://yourwebsite.com";
    pathnames.forEach((name, index) => {
      currentUrl += `/${name}`;
      itemListElement.push({
        "@type": "ListItem",
        "position": index + 2,
        "name": formatText(name),
        "item": currentUrl
      });
    });

    setSchema({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": itemListElement
    });
  }, [location.pathname]);

  useEffect(() => {
    if (!schema) return;
    const scriptId = "breadcrumb-schema";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema);
  }, [schema]);

  if (pathnames.length === 0) return null; // Don't show on home page

  return (
    <nav className="container-narrow px-4 pt-4 pb-2" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
        <li>
          <Link to="/" className="flex items-center hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded">
            <Home className="w-4 h-4 mr-1" />
            <span>Home</span>
          </Link>
        </li>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;

          return (
            <li key={name} className="flex items-center">
              <ChevronRight className="w-4 h-4 mx-1 text-border" />
              {isLast ? (
                <span className="text-foreground font-medium" aria-current="page">
                  {formatText(name)}
                </span>
              ) : (
                <Link to={routeTo} className="hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded">
                  {formatText(name)}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
