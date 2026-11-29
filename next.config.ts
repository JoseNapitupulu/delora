import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/delora',
  assetPrefix: '/delora/',
  images: {unoptimized: true},
  trailingSlash: true,
  agentRules: false,
};

export default nextConfig;
