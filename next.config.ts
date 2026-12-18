import type { NextConfig } from "next";

// Two deploy targets from one codebase:
//  - Vercel (default): full Next.js, including the /api/chat route for the LLM chatbot.
//  - GitHub Pages (GITHUB_PAGES=true): static export under /Portfolio-one; the chatbot
//    uses its in-browser engine instead. See scripts/build-pages.mjs.
const isPages = process.env.GITHUB_PAGES === "true";
const repo = process.env.PAGES_BASE_PATH ?? "/Portfolio-one";
const basePath = isPages ? repo : "";

const config: NextConfig = {
  output: isPages ? "export" : undefined,
  basePath,
  trailingSlash: isPages,
  images: { unoptimized: true },
  // The Pages build parks src/app/api, so it type-checks without the tests that import it.
  typescript: isPages ? { tsconfigPath: "tsconfig.pages.json" } : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: isPages ? "1" : "",
  },
  ...(isPages ? {} : { headers: securityHeaders }),
};

async function securityHeaders() {
  return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
}

export default config;
