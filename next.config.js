/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://myclinicbackend-production.up.railway.app',
  },
}
module.exports = nextConfig
