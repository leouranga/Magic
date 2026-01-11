// @ts-check
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cards.scryfall.io" },
      { protocol: "https", hostname: "img.scryfall.com" },
      { protocol: "https", hostname: "c1.scryfall.com" },
      { protocol: "https", hostname: "c2.scryfall.com" },
      { protocol: "https", hostname: "c3.scryfall.com" },
      { protocol: "https", hostname: "c4.scryfall.com" },
      { protocol: "https", hostname: "api.scryfall.com" }
    ]
  }
};

export default nextConfig;
