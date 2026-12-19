// Where the site is deployed; next.config.mjs and client-side fetches share it.
// The site build sets NEXT_PUBLIC_BASE_PATH (e.g. /stories/names); the default keeps older builds working.
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '/names').replace(/\/$/, '');
export const DATA_PATH = `${BASE_PATH}/data`;
