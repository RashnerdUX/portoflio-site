import terms from "~/content/grass/terms.md?raw";
import { Policy } from "./policy";

export const meta = () => [
  { title: "Terms of Service and Community Rules | Grass" },
  { name: "description", content: "Read the Grass terms of service and community rules." },
];

export default function Terms() {
  return <Policy content={terms} />;
}
