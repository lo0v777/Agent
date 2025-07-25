/// <reference types="svelte" />
/// <reference types="vite/client" />

declare module '*.svelte' {
  export { SvelteComponentTyped as default } from 'svelte';
}

declare module '*.svg' {
  import type { SvelteComponentTyped } from 'svelte';
  const component: new (...args: any[]) => SvelteComponentTyped;
  export default component;
}
