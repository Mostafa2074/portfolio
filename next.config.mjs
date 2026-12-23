// Static export so the site can be hosted on GitHub Pages (or any static host).
// BASE_PATH is set by the GitHub Action for project repos (e.g. "/my-portfolio").
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
};
export default nextConfig;
