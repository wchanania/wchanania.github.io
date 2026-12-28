import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export', // plain files, so GitHub Pages can host it
  trailingSlash: true,
};
export default config;
