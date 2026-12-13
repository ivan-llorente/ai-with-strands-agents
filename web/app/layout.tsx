import "../style.css";
import Link from "next/link";
import { LearningProvider } from "@/components/learning";
import { Account } from "@/components/account";
import { Projects, SearchBox, LegacyLinks } from "@/components/navigation";
import { repo } from "@/lib/course";
export const metadata = {
  title: { default: "Strands Academy", template: "%s · Strands Academy" },
  description:
    "Learn to build AI agents with Strands Agents and Amazon Bedrock AgentCore in Python and TypeScript.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LearningProvider>
          <LegacyLinks />
          <header>
            <nav>
              <Link className="logo" href="/">
                <svg
                  width="35"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  stroke="#0a9989"
                  strokeWidth="3.3"
                  strokeLinecap="round"
                >
                  <path
                    d="M3 19Q3 14 9 11L24 3M4 26Q4 21 10 18L32 6M4 34L26 22Q32 19 32 14M13 36L28 28Q34 25 34 21"
                    transform="translate(0 -1)"
                  />
                </svg>
                Strands Academy
              </Link>
              <Projects />
              <Link className="extras-link" href="/extras">Extras</Link>
              <SearchBox />
              <a href={repo} aria-label="Course repository on GitHub">
                <svg viewBox="0 0 24 24" width="24" fill="currentColor">
                  <path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.8 1.4 3.5 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 011.2-3.2c-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2a4.7 4.7 0 011.2 3.2c0 4.6-2.8 5.7-5.5 6 .5.4.9 1.2.9 2.4v3.2c0 .3.2.7.8.6A12 12 0 0012 .5" />
                </svg>
              </a>
              <Account />
            </nav>
          </header>
          <main>{children}</main>
        </LearningProvider>
      </body>
    </html>
  );
}
