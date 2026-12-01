import { useEffect } from "react";
import { useLocation } from "react-router";
import { LibraryTemplate } from "../design-system/templates/index.ts";

export function LibraryPage() {
  const location = useLocation();
  useEffect(() => {
    document.title = "Library · Loudwave";
  }, []);
  return (
    <LibraryTemplate
        key={location.pathname}
        initialTab={location.pathname.endsWith("/tracks") ? "tracks" : "releases"}
      />
  );
}
