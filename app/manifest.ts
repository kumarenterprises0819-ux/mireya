import type { MetadataRoute } from "next";

/** Lets phones "Add to Home Screen" with the Mireya icon and brand colour. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mireya",
    short_name: "Mireya",
    description: "Lingerie made to be lived in.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8F3",
    theme_color: "#B03A6A",
    icons: [
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512-rounded.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
