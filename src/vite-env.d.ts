/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RAWG_API_KEY: string;
  readonly VITE_RAWG_BASE_URL?: string;
  readonly VITE_PAGE_SIZE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// import des CSS modules avec un type
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
