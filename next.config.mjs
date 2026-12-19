import { BASE_PATH } from './lib/site.js';

// Static export, deployed at https://briandaviddavidson.com/stories/names/ (base path from NEXT_PUBLIC_BASE_PATH)
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
