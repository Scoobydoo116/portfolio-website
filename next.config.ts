import type { NextConfig } from "next";

const repoName = "portfolio-website";
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isGithubActions ? `/${repoName}` : "",
  assetPrefix: isGithubActions ? `/${repoName}/` : "",
  trailingSlash: true,
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
