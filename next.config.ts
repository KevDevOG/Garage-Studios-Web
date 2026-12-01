import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  images: {
    // AVIF primero (pesa menos que WebP a igual calidad); WebP para los
    // navegadores sin AVIF.
    formats: ['image/avif', 'image/webp'],
    // Por defecto Next salta de 1200 a 1920 px: en iPhone (3x) una foto que
    // necesita ~1450 px recibía 1920. 1440 y 1600 evitan ese sobrepeso.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'yzhyucbotumzybntdcpd.supabase.co',
      },
    ],
  },
};

export default nextConfig;
