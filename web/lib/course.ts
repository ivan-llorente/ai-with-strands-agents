import pages from "@/generated/index.json";
export { pages };
export type Page = (typeof pages)[number];
export const lessons = pages.filter((page) => page.lesson);
export const project = "/projects/incident-assistant";
export const repo = "https://github.com/ivan-llorente/ai-with-strands-agents";
