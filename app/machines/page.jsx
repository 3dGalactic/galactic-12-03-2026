import MachinesClient from "./MachinesClient";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "3D Printers & Metal DMLS Machines",
  description:
    "Explore the FDM builds and industrial-grade metal 3D printers, including EOS systems, behind Galactic 3D's additive manufacturing in Bangalore. Request a quote.",
  path: "/machines",
});

export default function Page() {
  return <MachinesClient />;
}
