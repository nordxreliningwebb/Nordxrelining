"use client";

import { useEffect } from "react";

export default function ServicePageClientLogic() {
  useEffect(() => {
    document.body.classList.add("light-theme");

    if (typeof window !== "undefined" && (window as any).initNordxScripts) {
      (window as any).initNordxScripts();
    }

    return () => {
      document.body.classList.remove("light-theme");
    };
  }, []);

  return null;
}
