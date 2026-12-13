"use client";
import { useEffect } from "react";
import { useLearning } from "./learning";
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
  const { store } = useLearning();
  useEffect(() => {
    if (!store) return;
    const boxes = document.querySelectorAll<HTMLInputElement>(
      ".reading .task-list-item input[type=checkbox]",
    );
    // Self-assessment stays in this tab. Only Mark complete updates course progress.
    boxes.forEach((box) => {
      const key = JSON.stringify([
        "academy:check",
        store.email ?? "guest",
        location.pathname,
        box.labels?.[0]?.textContent,
      ]);
      box.disabled = false;
      try {
        box.checked = sessionStorage.getItem(key) === "1";
      } catch {
        // Keep native controls usable when storage is disabled.
      }
      box.onchange = () => {
        try {
          if (box.checked) sessionStorage.setItem(key, "1");
          else sessionStorage.removeItem(key);
        } catch {
          // The current page still reflects the learner's selection.
        }
      };
    });
    return () =>
      boxes.forEach((box) => {
        box.onchange = null;
      });
  }, [store]);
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
    const render = () => {
      const visible = nodes.filter(
        (node) => !node.dataset.processed && node.getClientRects().length,
      );
      if (!visible.length) return;
      load()
        .then(async (m) => {
          if (!active) return;
          await m.run({ nodes: visible });
          if (active && location.hash)
            document.getElementById(location.hash.slice(1))?.scrollIntoView();
        })
        .catch(() => {
          library = undefined;
        });
    };
    render();
    root.addEventListener("toggle", render, true);
    return () => {
      root.removeEventListener("toggle", render, true);
      active = false;
      buttons.forEach((b) => b.remove());
    };
  }, []);
  return null;
}
