// A trefoil drawn as three interwoven bundles of filaments.
function strands() {
  const layers = [];
  for (let k = 0; k < 6; k++) {
    const start = ((k - 0.5) * Math.PI) / 3;
    const lines = [];
    for (let n = 0; n < 63; n++) {
      const a = n / 62;
      let d = "";
      for (let j = 0; j <= 90; j++) {
        const t = start + (j * Math.PI) / 270;
        const radius = 77 + 32 * Math.sin(t * 3 + 0.6 + a * 2) + a * 47;
        const x = 300 + radius * (Math.sin(t) + 2 * Math.sin(2 * t));
        const y = 243 + radius * (Math.cos(t) - 2 * Math.cos(2 * t)) * 0.79;
        d += (j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      lines.push(
        `<path d="${d}" stroke="url(#ink)" opacity="${0.57 + 0.42 * Math.sin(a * 3)}"/>`,
      );
    }
    layers.push(lines.join(""));
  }
  return `<svg class="knot" viewBox="-110 -85 820 705" aria-hidden="true" fill="none" stroke-width="1.6">
 <defs><linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="490" y2="530"><stop stop-color="#113a6f"/><stop offset=".34" stop-color="#245ae7"/><stop offset=".63" stop-color="#009bad"/><stop offset="1" stop-color="#00b887"/></linearGradient></defs>
 <g transform="rotate(-18 300 243)">${layers.join("")}</g></svg>`;
}
const projects = [
  [
    "Incident assistant",
    "Investigate a checkout outage, verify evidence and decide when to escalate.",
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
function motif(i) {
  let lines = "";
  for (let n = 0; n < 36; n++) {
    let d = "";
    for (let j = 0; j <= 80; j++) {
      const x = j * 4,
        t = x / 40,
        f = n / 35;
      const y = [
        75 + 32 * Math.sin(t + f * 3) + 23 * Math.cos(2 * t) + f * 44,
        10 + 90 * f + 42 * Math.sin(t * 0.92 + 2 * f),
        35 + 70 * f + 32 * Math.cos(t + 2 * f) * Math.cos(2 * t),
        75 + 50 * Math.cos(t / 2 + f * 4) + 19 * Math.sin(t * 1.6 + f * 2),
      ][i];
      d += (j ? "L" : "M") + x + " " + y.toFixed(1);
    }
    lines += `<path d="${d}"/>`;
  }
  return `<svg viewBox="0 0 320 144" fill="none" stroke="currentColor" stroke-width=".95" aria-hidden="true">${lines}</svg>`;
}
export function landing(main, icon, resume, count) {
  main.innerHTML = `<div class="intro">
 <div class="introText"><div class="tag">HANDS-ON ENGINEERING COURSE</div>
 <h1>Build AI agents<br>with <em>Strands.</em></h1>
 <p>Go from your first script to a deployed AI assistant with Strands Agents and Amazon Bedrock AgentCore.</p>
 <div class="cta"><a class="action" href="#page/${resume ?? 0}">${resume == null ? "Start learning" : "Resume lesson " + String(resume).padStart(2, "0")} ${icon("arrow-right")}</a>
 <a href="#project">View curriculum ${icon("book-open")}</a></div>
 <div class="facts">${icon("layers")} 50 lessons <b>·</b> ${icon("code-2")} Python & TypeScript</div></div>
 <div class="art">${strands()}</div></div>
 <div id="path"><div class="heading"><h2>Learning path</h2><span>${count} of 51 steps complete</span></div>
 <div class="cards">${projects
   .map(([name, desc, symbol], i) => {
     const tag = i ? "div" : "a";
     return `<${tag} class="card" ${i ? "" : 'href="#project"'}><div class="graphic">${motif(i)}<strong>${icon(symbol)}</strong><small>${i ? "Coming soon" : "Available now"}</small></div>
 <div class="caption"><div>PROJECT 0${i + 1}</div><h3>${name}${i ? "" : icon("arrow-up-right")}</h3><p>${desc}</p></div></${tag}>`;
   })
   .join("")}</div></div>
 <div class="brief"><div><div class="tag">YOUR FIRST INCIDENT</div><h2>Did the release break checkout?</h2>
 <p>It’s 09:15. Your team wants to roll back. Before your assistant makes a recommendation, decide what the evidence actually supports.</p>
 <a href="#page/0">Read the incident brief ${icon("arrow-right")}</a></div>
 <div class="timeline"><div><time>08:55</time> Checkout release deployed <b>D1</b></div><div><time>09:10</time> 42 errors in 1,000 requests <b>M1</b></div><div><time>09:15</time> Rollback requested <b>?</b></div></div></div>
 <div class="endline"><strong>Strands Academy</strong><a href="#project">Curriculum</a><a href="https://github.com/ivan-llorente/ai-with-strands-agents">GitHub ${icon("arrow-up-right")}</a></div>`;
}
