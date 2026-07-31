/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'],
    unoptimized: true,
  },
  // Suppress hydration warnings from browser extensions
  compiler: {
    styledComponents: false,
  },
};

export default nextConfig;
