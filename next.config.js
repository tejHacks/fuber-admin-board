/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    //just to controlle eslint errors during build
    ignoreDuringBuilds: true,
  },
  typescript: {
    //just to controlle typescript errors during build
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
