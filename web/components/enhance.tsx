"use client";
import { useEffect } from "react";
import type { Mermaid } from "mermaid";
let library: Promise<Mermaid> | undefined;
function load() {
  return (library ??= new Promise<Mermaid>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/mermaid.min.js";
    script.onload = () => {
      const mermaid = (window as Window & { mermaid?: Mermaid }).mermaid;
      if (!mermaid) return reject();
      mermaid.initialize({ startOnLoad: false, theme: "neutral" });
      resolve(mermaid);
    };
    script.onerror = reject;
    document.head.append(script);
  }));
}
export function Enhance() {
  useEffect(() => {
    const root = document.querySelector(".reading")!;
    const buttons: HTMLButtonElement[] = [];
    for (const pre of root.querySelectorAll("pre")) {
      const button = document.createElement("button");
      button.textContent = "Copy";
      button.onclick = async () => {
        try {
          await navigator.clipboard.writeText(
            pre.querySelector("code")?.textContent ?? "",
          );
          button.textContent = "Copied";
        } catch {
          button.textContent = "Select code to copy";
        }
      };
      pre.prepend(button);
      buttons.push(button);
    }
    let active = true;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>(".mermaid"));
    if (nodes.length)
      load()
        .then(async (m) => {
          if (!active) return;
          await m.run({ nodes });
          if (active && location.hash)
            document.getElementById(location.hash.slice(1))?.scrollIntoView();
        })
        .catch(() => {
          library = undefined;
        });
    return () => {
      active = false;
      buttons.forEach((b) => b.remove());
    };
  }, []);
  return null;
}
