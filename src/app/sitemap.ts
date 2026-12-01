import type { MetadataRoute } from "next";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/services/roof-measurement",
  "/services/lidar",
  "/services/photogrammetry",
  "/services/mapping",
  "/applications",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

  return publicRoutes.map((route) => ({
    url: new URL(route, baseUrl).toString(),
  }));
}
