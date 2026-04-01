/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Allow HMR/assets when opening the dev server from LAN IP.
  allowedDevOrigins: ['192.168.1.110'],
}

export default nextConfig
