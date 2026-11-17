/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
  },
  // Old Supabase project pages are retired; send visitors to the current work section.
  async redirects() {
    return [
      { source: '/projects', destination: '/#selected-work', permanent: false },
      { source: '/project/:slug', destination: '/#selected-work', permanent: false },
    ];
  },
};

export default nextConfig;
