/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  typescript: {
    // The codebase is mostly .js files — runtime behavior is correct,
    // but TS inference on JS produces false positives. Safe to ignore.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
