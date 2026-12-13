import Link from "next/link";
import {
  Activity,
  MessagesSquare,
  CodeXml,
  Network,
  Layers,
  Code2,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";
import { project, lessons } from "@/lib/course";
import { Resume, Progress } from "@/components/progress";
const projects = [
  [
    "Incident assistant",
    "Help the next shift investigate checkout failures without repeating the same checks.",
    "activity",
  ],
  [
    "Support chatbot",
    "Ground answers in company policies and compare multi-agent designs.",
    "messages-square",
  ],
  [
    "Coding assistant",
    "Investigate a bug, propose a patch and test it in isolation.",
    "code-xml",
  ],
  [
    "Enterprise platform",
    "Share tools across teams and manage access, costs and releases.",
    "network",
  ],
];
export default function Home() {
  return (
    <>
      <div className="intro">
        <div className="introText">
          <div className="tag">HANDS-ON ENGINEERING COURSE</div>
          <h1>
            Build AI agents
            <br />
            with <em>Strands.</em>
          </h1>
          <p>
            Go from your first script to a deployed AI assistant with Strands
            Agents and Amazon Bedrock AgentCore.
          </p>
          <div className="cta">
            <Resume />
            <Link href={project}>
              View curriculum <BookOpen />
            </Link>
          </div>
          <div className="facts">
            <Layers />
            50 lessons <b>·</b>
            <Code2 /> Python &amp; TypeScript
          </div>
        </div>
        <div className="art">
          <img className="knot" alt="" src="/strands.svg" />
        </div>
      </div>
      <div id="path">
        <div className="heading">
          <h2>Learning path</h2>
          <Progress />
        </div>
        <div className="cards">
          {projects.map(([name, desc], i) => {
            const Icon = [Activity, MessagesSquare, CodeXml, Network][i];
            const body = (
              <>
                <div className="graphic">
                  <img src={"/project" + i + ".svg"} alt="" />
                  <strong>
                    <Icon />
                  </strong>
                  <small>{i ? "Coming soon" : "Available now"}</small>
                </div>
                <div className="caption">
                  <div>PROJECT 0{i + 1}</div>
                  <h3>
                    {name}
                    {i === 0 && <ArrowUpRight />}
                  </h3>
                  <p>{desc}</p>
                </div>
              </>
            );
            return i ? (
              <div key={name} className="card">
                {body}
              </div>
            ) : (
              <Link key={name} className="card" href={project}>
                {body}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="brief">
        <div>
          <div className="tag">YOUR FIRST INCIDENT</div>
          <h2>Did the release break checkout?</h2>
          <p>
            It’s 09:15. Your team wants to roll back. Before your assistant
            makes a recommendation, decide what the evidence actually supports.
          </p>
          <a href={lessons[0].url}>
            Read the incident brief <ArrowRight />
          </a>
        </div>
        <div className="timeline">
          <div>
            <time>08:55</time> Checkout release deployed <b>D1</b>
          </div>
          <div>
            <time>09:10</time> 42 errors in 1,000 requests <b>M1</b>
          </div>
          <div>
            <time>09:15</time> Rollback requested <b>?</b>
          </div>
        </div>
      </div>
      <div className="endline">
        <strong>Strands Academy</strong>
        <a href={project}>Curriculum</a>
        <a href="https://github.com/ivan-llorente/ai-with-strands-agents">
          GitHub <ArrowUpRight />
        </a>
      </div>
    </>
  );
}
