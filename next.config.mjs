/** @type {import('next').NextConfig} */
const nextConfig = {
  // Product/site photo uploads go through server actions; allow bigger bodies than the 1 MB default.
  experimental: { serverActions: { bodySizeLimit: "40mb" } },
  images: {
    remotePatterns: [
      // Supabase Storage (product photos)
      { protocol: "https", hostname: "**.supabase.co" },
    ],
  },
};

export default nextConfig;
