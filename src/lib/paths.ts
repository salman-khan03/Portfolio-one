// Prefix public files with the base path (needed on GitHub Pages, empty on Vercel).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string): string => (/^https?:\/\//.test(p) ? p : `${BASE_PATH}${p}`);
export const IS_STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
