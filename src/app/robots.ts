import type { MetadataRoute } from "next";

const siteUrl = process.env.APP_ORIGIN?.startsWith("http")
  ? process.env.APP_ORIGIN.replace(/\/+$/, "")
  : "https://merchantsagrovalley.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api", "/api/", "/dashboard", "/login"],
      },
    ],
    host: siteUrl,
  };
}
