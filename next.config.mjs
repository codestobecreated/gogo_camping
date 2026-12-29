/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the same URLs as the original static site: folders end with "/"
  // (/blogs/, /rental/cms/), so relative links and script paths work unchanged.
  trailingSlash: true,

  async redirects() {
    return [
      // The old copy of the CMS page: the admin panels live in /rental/cms/
      { source: "/rental/cms.html", destination: "/rental/cms/", permanent: false },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*/index.html", destination: "/:path*/", permanent: true },
    ];
  },
};

export default nextConfig;
