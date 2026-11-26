/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/diagnostics.html', destination: '/diagnostics', permanent: false },
      { source: '/index.html', destination: '/', permanent: false },
    ];
  },
};
export default nextConfig;
