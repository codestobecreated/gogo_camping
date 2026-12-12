/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the same URLs as the original static site: folders end with "/"
  // (/blogs/, /rental/cms/), so relative links and script paths work unchanged.
  trailingSlash: true,

  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*/index.html", destination: "/:path*/", permanent: true },
    ];
  },
};

export default nextConfig;
