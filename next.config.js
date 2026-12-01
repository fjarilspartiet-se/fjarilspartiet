/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',

  images: {
    unoptimized: true,
  },

  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: [
        '**/supabase/**',
        '**/supabase-functions/**',
      ],
    };

    return config;
  },

  trailingSlash: true,

  async generateBuildId() {
    return 'build-' + Date.now();
  },
};

module.exports = nextConfig;
