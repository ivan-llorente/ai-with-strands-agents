import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { project } from "@/lib/course";
import { Catalog } from "./catalog";

export const metadata = { title: "Extras · Libraries and language guides" };

export default function Extras() {
  return (
    <div className="extras">
      <Link href={project} className="back">
        <ArrowLeft />
        Incident assistant
      </Link>
      <div className="tag">EXTRAS</div>
      <h1>Libraries and language guides</h1>
      <p>
        Look up a package, see what it does in the project and jump to a lesson
        that uses it. These guides are optional.
      </p>
      <Link href="/resources/setup">Set up Python or TypeScript →</Link>
      <Catalog />
    </div>
  );
}
