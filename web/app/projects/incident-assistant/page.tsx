import { Curriculum, Resume, Progress } from "@/components/progress";
import { SearchBox } from "@/components/navigation";
import { Terminal, BookOpen, ChevronRight } from "lucide-react";
import Link from "next/link";
export const metadata = { title: "Incident assistant" };
export default function Course() {
  return (
    <>
      <div className="hero">
        <img className="wave" src="/wave.svg" alt="" />
        <div className="tag">PROJECT 01</div>
        <h1>Incident assistant</h1>
        <p>
          Build, evaluate, and deploy an AI agent with Strands Agents and Amazon
          Bedrock AgentCore.
        </p>
        <Resume />
      </div>
      <div className="layout">
        <Curriculum />
        <aside>
          <section>
            <h3>Your progress</h3>
            <Progress full />
          </section>
          <section>
            <h3>Project resources</h3>
            <Link href="/resources/setup">
              <Terminal />
              Environment setup
              <ChevronRight />
            </Link>
            <Link href="/resources/languages">
              <BookOpen />
              Language guides
              <ChevronRight />
            </Link>
            <SearchBox pdf />
          </section>
        </aside>
      </div>
    </>
  );
}
