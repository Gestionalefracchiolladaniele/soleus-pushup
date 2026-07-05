/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // shared/ is a source-only workspace package — let Next transpile it.
  transpilePackages: ['@soleup/shared'],
};

export default nextConfig;
