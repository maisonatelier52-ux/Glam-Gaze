/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:category/isabela-herrera-wedding/:path*",
        destination: "/celebrity-style/weddings/isabela-herrera-wedding/:path*",
        permanent: true,
      },
      {
        source: "/celebrity-wedding/:path*",
        destination: "/celebrity-style/weddings/:path*",
        permanent: true,
      },
      {
        source: "/celebrity/:path*",
        destination: "/celebrity-style/:path*",
        permanent: true,
      },
      {
        source: "/style/:path*",
        destination: "/beauty-and-style/:path*",
        permanent: true,
      },
      {
        source: "/teen/:path*",
        destination: "/culture/youth-culture/:path*",
        permanent: true,
      },
      {
        source: "/youth-culture/:path*",
        destination: "/culture/youth-culture/:path*",
        permanent: true,
      },
      {
        source: "/business/:path*",
        destination: "/fashion-business/:path*",
        permanent: true,
      },
      {
        source: "/actress/:path*",
        destination: "/celebrity-style/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
