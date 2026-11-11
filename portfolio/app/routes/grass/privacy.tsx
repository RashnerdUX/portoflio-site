import privacy from "~/content/grass/privacy.md?raw";
import { Policy } from "./policy";

export const meta = () => [
  { title: "Privacy Policy | Grass" },
  { name: "description", content: "Read the Grass privacy policy." },
];

export default function Privacy() {
  return <Policy content={privacy} />;
}
