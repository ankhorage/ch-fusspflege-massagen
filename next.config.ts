import type { NextConfig } from 'next';
const config: NextConfig = {
  async redirects() {
    return [
      { source: '/', destination: '/de', permanent: false },
      { source: '/de/hausbesuche', destination: '/de/fusspflege', permanent: true },
      { source: '/en/home-visits', destination: '/en/foot-care', permanent: true },
    ];
  },
};
export default config;
