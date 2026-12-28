/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Capsules are no longer offered; keep old links and search results working.
    return [{ source: "/products/moringa-capsule", destination: "/products", permanent: true }];
  },
};

export default nextConfig;
