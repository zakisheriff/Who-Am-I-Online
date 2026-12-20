import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "WhoAmIOnline",
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#efeae0",
    theme_color: "#b8862c",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
