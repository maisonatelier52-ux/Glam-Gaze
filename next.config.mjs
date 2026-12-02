/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/actress",
        destination: "/celebrity",
        permanent: true,
      },
      {
        source: "/actress/:slug",
        destination: "/celebrity/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
