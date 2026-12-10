/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // CMS uploads are resized and re-encoded on the fly (see lib/images.ts).
    remotePatterns: [
      { protocol: "https", hostname: "www.vdentaleg.com", pathname: "/uploads/**" },
      { protocol: "https", hostname: "vdentaleg.com", pathname: "/uploads/**" },
    ],
    formats: ["image/avif", "image/webp"],
    // Optimized copies are cached on the server for 30 days (uploads get new names when replaced).
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

module.exports = nextConfig;
