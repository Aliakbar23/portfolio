import { useEffect, useState } from "react";

export const ROUTES = ["home", "kuliah", "source-code", "skill", "apk"] as const;

export type RouteId = (typeof ROUTES)[number];

const HASH_TO_ROUTE: Record<string, RouteId> = {
  "": "home",
  "#": "home",
  "#/": "home",
  "#/kuliah": "kuliah",
  "#/source-code": "source-code",
  "#/skill": "skill",
  "#/apk": "apk",
};

function currentRoute(): RouteId {
  return HASH_TO_ROUTE[window.location.hash] ?? "home";
}

export function useRoute(): RouteId {
  const [route, setRoute] = useState<RouteId>(currentRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}

export function navigate(route: RouteId) {
  const hash = route === "home" ? "#/" : `#/${route}`;
  if (window.location.hash === hash) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.location.hash = hash;
}
