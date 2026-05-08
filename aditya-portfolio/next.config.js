/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Allow images from GitHub and other domains
  images: {
    domains: [
      "avatars.githubusercontent.com",
      "github.com",
      "raw.githubusercontent.com",
    ],
  },

  // Required for react-pdf to work correctly
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    return config;
  },
};

module.exports = nextConfig;
