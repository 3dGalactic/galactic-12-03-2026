import ResourcesClient from "./ResourcesClient";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "Additive Manufacturing Resources & Learning Hub",
  description:
    "Free articles, case studies, guides and videos on additive manufacturing and metal 3D printing, curated by the Galactic 3D engineering team.",
  path: "/resources",
});

export default function Page() {
  return <ResourcesClient />;
}
