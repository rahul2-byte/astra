import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://t.paradigmmachines.ai${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://t.paradigmmachines.ai",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/resume", destination: "/Rahul_Singh_Applied_AI_ML_Engineer_Resume.pdf", permanent: true },
      { source: "/resume_updated_fin_ai.pdf", destination: "/Rahul_Singh_Applied_AI_ML_Engineer_Resume.pdf", permanent: true },
      { source: "/resume.pdf", destination: "/Rahul_Singh_Applied_AI_ML_Engineer_Resume.pdf", permanent: true },
      { source: "/writing", destination: "/projects", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/projects/production-ml-systems", destination: "/#experience", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), geolocation=(), microphone=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "off",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
        ],
      },
      {
        // The resume is shown in an iframe on the home page, so it may be framed by this site only.
        source: "/Rahul_Singh_Applied_AI_ML_Engineer_Resume.pdf",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
