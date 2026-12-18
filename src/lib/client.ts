"use client";
// Browser-only helpers.

export const reducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let toastTimer: ReturnType<typeof setTimeout> | undefined;
export function toast(text: string): void {
  let el = document.querySelector<HTMLDivElement>(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el!.classList.remove("show"), 2200);
}

export async function copyText(text: string, msg = "Copied"): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  toast(msg);
}

/** Ask the chat widget to open (optionally with a question). */
export const openChat = (question?: string) => window.dispatchEvent(new CustomEvent("open-chat", { detail: question }));
/** Open the terminal. */
export const openTerminal = () => window.dispatchEvent(new CustomEvent("open-terminal"));
