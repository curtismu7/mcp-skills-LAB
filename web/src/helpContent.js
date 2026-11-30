// What the Help dialog says. Plain, and as hedged as the rest of the lab (rule 2): what was measured, what is simulated, what is UNVERIFIED.
export const HELP_SECTIONS = [
  {
    heading: "What this lab is",
    body: "A tester for the official MCP Skills extension (SEP-2640, protocol revision 2026-07-28). Three parts: a skills server (Mock skills, or Real skills read from a folder you mount with SKILLS_DIR), a hostile catalog of 23 named attacks a correct host must catch, and a host verifier — a model of a careful host, not a complete implementation of the specification's Host requirements. Everything runs in this app's own process; nothing leaves your machine."
  },
  {
    heading: "What was measured, and what was not",
    body: "The banner on every tab carries the MEASURED gateway fact and the simulation notice. The hostile cases and the clean control were checked against the lab's own servers; each case names the host check that catches it, and mutation tests switch that check off to prove it. The lab is a model of a careful host, not a product: which real MCP hosts enforce which checks, and how a real skills deployment behaves, are UNVERIFIED here. Every skill file is local, every response is this server's own."
  },
  {
    heading: "How to use the page",
    body: [
      "Six tabs in the header: Overview, Skills, Verifier, Approvals, Source, Diagram. Skills: connect to the catalog or a hostile server, list skills, read a manifest, open a file only when you click View. Verifier: run all 23 hostile cases and the clean control in both protocol eras; click a case for the attack, the rule, the findings and the raw wire.",
      "Approvals: approve a skill, then scripts and allowed-tools separately; swap the manifest and watch the approval be revoked and stay revoked. Source: the Mock / Real status and SKILLS_DIR. Diagram: movable ReactFlow boxes; Reset in the header puts them back.",
      "The header's TopMenu row carries the Mock / Real toggle, Presenter (P), Help, version and Reset. Presenter mode hides nothing you need: the banner and the Mock / Real badge stay."
    ]
  },
  {
    heading: "Mock and Real",
    body: "Mock (default when SKILLS_DIR is unset): synthetic skills, hostile catalog and verifier all in-process. Real: reads skills from a folder you mount read-only at SKILLS_DIR; the toggle asks the server (POST /api/mode) and Real that is not configured answers 409 with the reason and the mode stays. 'Hostile' is not a mode: the hostile servers are separate targets you choose in the Skills tab. Reset clears only your workspace: the browse session, the hostile servers, the diagram boxes and the verify results."
  }
];
