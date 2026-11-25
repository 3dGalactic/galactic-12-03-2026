import BlogClient from "./BlogClient";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "Articles & Insights on Metal 3D Printing",
  description:
    "Technical articles from Galactic 3D on DMLS, aerospace and EV cooling plates, nuclear energy AM, supply chain resilience and micron-precision metal printing.",
  path: "/blog",
});

export default function Page() {
  return <BlogClient />;
}
