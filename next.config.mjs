/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/catalyst-deck',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
