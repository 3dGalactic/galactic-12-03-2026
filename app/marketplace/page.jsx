import MarketplaceClient from "./MarketplaceClient";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "3D Design Marketplace – Buy & Sell 3D Models",
  description:
    "Browse, buy and sell 3D designs on the Galactic 3D Marketplace, then get them produced with industrial metal and polymer 3D printing.",
  path: "/marketplace",
});

export default function Page() {
  return <MarketplaceClient />;
}
