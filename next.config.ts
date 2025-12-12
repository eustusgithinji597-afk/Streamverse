import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/**',
      }
    ],
  },
  env: {
    NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG: process.env.AMAZON_ASSOCIATE_TAG,
    NEXT_PUBLIC_FLEXOFFERS_NETFLIX_URL: process.env.FLEXOFFERS_NETFLIX_URL,
    NEXT_PUBLIC_CJ_DISNEYPLUS_URL: process.env.CJ_DISNEYPLUS_URL,
    NEXT_PUBLIC_IMPACT_SHOWMAX_URL: process.env.IMPACT_SHOWMAX_URL,
    NEXT_PUBLIC_APPLE_AFFILIATE_TOKEN: process.env.APPLE_AFFILIATE_TOKEN,
    NEXT_PUBLIC_AFFILIATE_LINK_NORDVPN: process.env.AFFILIATE_LINK_NORDVPN,
    NEXT_PUBLIC_AFFILIATE_LINK_SURFSHARK: process.env.AFFILIATE_LINK_SURFSHARK,
    NEXT_PUBLIC_AFFILIATE_LINK_EXPRESSVPN: process.env.AFFILIATE_LINK_EXPRESSVPN,
  },
};

export default nextConfig;
