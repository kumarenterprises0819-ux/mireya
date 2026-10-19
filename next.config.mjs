/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Supabase Storage (product photos)
      { protocol: "https", hostname: "**.supabase.co" },
    ],
  },
};

export default nextConfig;
