import type { NextConfig } from "next";

// 'unsafe-inline' em script/style: o Next injeta scripts inline e o site não usa nonce.
// frame-src cobre os embeds existentes: YouTube, Google Maps e Spotify (podcast).
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://vercel.live",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://*.ytimg.com https://img.youtube.com https://avatars.githubusercontent.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "media-src 'self' https:",
  "connect-src 'self' https://api.github.com https://vercel.live wss://ws-us3.pusher.com",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://open.spotify.com https://vercel.live",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  outputFileTracingExcludes: {
    "/*": ["./public/programacao/semanas/**/*"],
  },
  images: {
    // Sem o otimizador do Vercel: a cota do plano acabou e as variações novas
    // voltavam 402 (imagens quebradas). Os arquivos em public/ já são comprimidos
    // por `npm run optimize:artes -- public`; rode-o ao adicionar imagens.
    unoptimized: true,
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1600, 1920, 2048],
    qualities: [68, 72, 74, 75, 78, 80],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        // O YouTube devolve miniaturas também em i1…i9.ytimg.com.
        hostname: "**.ytimg.com",
      },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/agenda", destination: "/programacao", permanent: false },
      // Atalho da campanha (bio, stories e púlpito). Temporário: depois do
      // congresso o destino pode mudar sem cache de 308 nos navegadores.
      { source: "/confadat", destination: "/ministerios/confadat", permanent: false },
      // A página do congresso passou a morar no ministério; links antigos seguem valendo.
      { source: "/eventos/confadat-2026", destination: "/ministerios/confadat", permanent: true },
    ];
  },
};

export default nextConfig;
