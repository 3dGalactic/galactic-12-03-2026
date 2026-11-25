import AboutClient from "./AboutClient";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "About Us – Metal 3D Printing Company in Bangalore",
  description:
    "Meet Galactic 3D: our story, team, certifications and mission to bring industrial metal additive manufacturing to Indian aerospace, automotive and medical engineers.",
  path: "/about",
});

export default function Page() {
  return <AboutClient />;
}
