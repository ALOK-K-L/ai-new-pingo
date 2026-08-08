import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['pg', '@prisma/adapter-pg'],
  allowedDevOrigins: [
    'carriable-superseriously-jovanni.ngrok-free.dev',
    'prove-walker-vermont-reunion.trycloudflare.com',
    'localhost:3000',
    'localhost',
  ],
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET,OPTIONS,PATCH,DELETE,POST,PUT" },
          { key: "Access-Control-Allow-Headers", value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
          { key: "ngrok-skip-browser-warning", value: "true" }
        ]
      }
    ]
  }
};

export default nextConfig;
