/**
 * Resolves paths to files in `public/` so they work under both local dev
 * and GitHub Pages subpath deployments (via Vite's `import.meta.env.BASE_URL`).
 */
export const assetUrl = (path: string): string => {
  if (/^(https?:|data:|blob:)/.test(path)) {
    return path;
  }
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};
