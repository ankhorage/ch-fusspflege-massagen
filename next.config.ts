import type { NextConfig } from 'next';
const config: NextConfig = { async redirects() { return [{source:'/',destination:'/de',permanent:false}]; } };
export default config;