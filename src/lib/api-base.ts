/**
 * Where the API lives.
 *
 * Decided when the web server starts, not when the bundle is built, so one published
 * image works on any domain: the server reads `API_PUBLIC_URL` from its environment
 * and hands it to the browser through a small inline script in the document head
 * (see `routes/__root.tsx`). `VITE_API_URL` (inlined at build time) is the fallback,
 * which is what `npm run dev` and the Vercel deployment of nijam.dev use.
 */
export interface RuntimeConfig {
  apiUrl: string;
}

declare global {
  interface Window {
    __NIJAM_CONFIG__?: RuntimeConfig;
  }
}

const BUILD_TIME_API_URL: string = import.meta.env.VITE_API_URL ?? '';

function trimSlashes(url: string): string {
  return url.replace(/\/+$/, '');
}

export function runtimeConfig(): RuntimeConfig {
  if (typeof window === 'undefined') {
    return { apiUrl: trimSlashes(process.env.API_PUBLIC_URL || BUILD_TIME_API_URL) };
  }
  return window.__NIJAM_CONFIG__ ?? { apiUrl: trimSlashes(BUILD_TIME_API_URL) };
}

/** The API origin with no trailing slash, e.g. `https://api.example.com`. */
export function apiBaseUrl(): string {
  return runtimeConfig().apiUrl;
}

/** The address the reporters and the MCP server use when they are given none. */
const DEFAULT_CLIENT_API_URL = 'https://api.nijam.dev';

/**
 * The API address a reporter or MCP setup snippet has to spell out, or null when this
 * instance is the one those tools already default to. On an instance you run yourself
 * a snippet without it would send results to nijam.dev.
 */
export function customApiUrl(): string | null {
  const url = apiBaseUrl();
  return url && url !== DEFAULT_CLIENT_API_URL ? url : null;
}

/**
 * The inline script that publishes the config to the browser. It runs before any
 * module script, so `apiBaseUrl()` is correct from the first client-side call. `<` is
 * escaped so a value can never close the script element.
 */
export function runtimeConfigScript(): string {
  const json = JSON.stringify(runtimeConfig()).replace(/</g, '\\u003c');
  return `window.__NIJAM_CONFIG__=${json};`;
}
