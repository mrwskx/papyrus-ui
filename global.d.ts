declare module '*.mdx' {
  const doc: string;
  export default doc;
}

// Vite's `?raw` suffix imports a file as a string (used by Storybook docs).
declare module '*?raw' {
  const content: string;
  export default content;
}
