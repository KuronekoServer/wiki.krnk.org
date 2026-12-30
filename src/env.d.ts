/// <reference types="@astrojs/starlight" />

// Starlight resolves these imports through its Vite plugin at build time.
declare module 'virtual:starlight/user-config' {
  const config: import('@astrojs/starlight/types').StarlightConfig;
  export default config;
}

declare module 'virtual:starlight/components/SiteTitle' {
  export { default } from '@astrojs/starlight/components/SiteTitle.astro';
}
declare module 'virtual:starlight/components/Search' {
  export { default } from '@astrojs/starlight/components/Search.astro';
}
declare module 'virtual:starlight/components/ThemeSelect' {
  export { default } from '@astrojs/starlight/components/ThemeSelect.astro';
}
