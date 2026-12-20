import type { ReactNode } from "react";
import Playground from "./Playground";
import ChessPuzzle from "./ChessPuzzle";

// ---- Content. Edit here. ----------------------------------------------------
// TODO(Arnaud): fill in the three placeholders below before merging.
const KU_LEUVEN_PROFILE = "#TODO-kuleuven-profile";
const SCHOLAR = "#TODO-google-scholar";
const PAPERS: { title: string; venue: string; year: number; url: string }[] = [
  { title: "TODO: paper title", venue: "Venue", year: 2025, url: "#" },
];

const PROJECTS = [
  {
    name: "open-predico",
    text: "Open-source forecasting for Predico, INESC TEC's collaborative forecasting market, with a public benchmark anyone can improve.",
    links: [
      ["GitHub", "https://github.com/arnaud-vs/open-predico"],
      ["Dashboard", "https://huggingface.co/spaces/open-predico/dashboard"],
    ],
  },
  {
    name: "Power Prices",
    text: "Day-ahead and live imbalance electricity prices for Belgium, the Netherlands and Germany, with alerts when prices cross your threshold.",
    links: [], // App Store link once the app is live
  },
  {
    name: "Bucketlist Planner",
    text: "Invite a friend, both add ideas, and get five adventures made just for the two of you.",
    links: [["App Store", "https://apps.apple.com/app/id6811563794"]],
  },
];

const SOCIAL = [
  ["LinkedIn", "https://www.linkedin.com/in/arnaud-verstraeten-is-awesome"],
  ["GitHub", "https://github.com/arnaud-vs"],
  ["Hugging Face", "https://huggingface.co/open-predico"],
];
// -----------------------------------------------------------------------------

/** The name, with the A of Arnaud and the V of Verstraeten joined at the waist. */
function Monogram() {
  const thin = { stroke: "currentColor", strokeWidth: 2.2 };
  return (
    <svg viewBox="-8 0 488 146" className="w-[min(21rem,78vw)] text-ink" role="img" aria-label="Arnaud Verstraeten">
      {/* A: hairline left leg, heavy right leg, hairline crossbar */}
      <line x1="31" y1="6" x2="2" y2="72" {...thin} />
      <polygon points="27,6 35,6 66,72 57,72" fill="currentColor" />
      <line x1="11" y1="52" x2="49" y2="52" {...thin} />
      {/* shared serifs where A ends and V begins */}
      <line x1="-8" y1="72" x2="15" y2="72" {...thin} />
      <line x1="50" y1="72" x2="74" y2="72" {...thin} />
      {/* V: heavy left arm, hairline right arm */}
      <polygon points="0,72 9,72 35,140 27,140" fill="currentColor" />
      <line x1="64" y1="72" x2="33" y2="140" {...thin} />
      <g className="font-display" fill="currentColor" fontSize="100">
        <text x="78" y="72">rnaud</text>
        <text x="60" y="140">erstraeten</text>
      </g>
    </svg>
  );
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

function Section({ n, id, title, children }: { n: number; id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-rule py-20 md:py-28">
      <p className="label mb-10">{ROMAN[n]} · {title}</p>
      {children}
    </section>
  );
}

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="link" {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
    {children}
  </a>
);

export default function App() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <header className="flex min-h-[80vh] flex-col justify-center py-24">
        <Monogram />
        <p className="label mt-10">AI &amp; energy systems engineer · Leuven</p>
      </header>

      <Section n={0} id="intro" title="Introduction">
        <p className="font-display text-[1.75rem] leading-snug md:text-[2.1rem]">
          Welcome to my personal website! In my professional life, I love to work on all kinds of challenging
          problems. Currently, I'm very interested in renewable energy and how to integrate this technology in modern
          power systems. Besides that, I like to work on various side projects that involve software engineering,{" "}
          <A href="#projects">see more here</A>.
        </p>
      </Section>

      <Section n={1} id="play" title="Buttons">
        <p className="mb-8 italic text-muted">Four buttons. Choose wisely.</p>
        <Playground />
      </Section>

      <Section n={2} id="career" title="Career">
        <ul className="space-y-3 font-display text-3xl">
          <li><A href="https://gridual.ai">Gridual</A></li>
          <li><A href={KU_LEUVEN_PROFILE}>KU Leuven</A></li>
        </ul>
      </Section>

      <Section n={3} id="research" title="Research">
        <ol className="space-y-6">
          {PAPERS.map((p) => (
            <li key={p.title}>
              <A href={p.url}><span className="font-display text-2xl">{p.title}</span></A>
              <p className="text-muted"><em>{p.venue}</em>, {p.year}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10"><A href={SCHOLAR}>All publications on Google Scholar</A></p>
      </Section>

      <Section n={4} id="projects" title="Projects">
        <div className="space-y-12">
          {PROJECTS.map((p) => (
            <article key={p.name}>
              <h3 className="font-display text-3xl">{p.name}</h3>
              <p className="mt-2 max-w-xl">{p.text}</p>
              <p className="label mt-3 space-x-6">
                {p.links.length
                  ? p.links.map(([label, href]) => <A key={href} href={href}>{label}</A>)
                  : <span>App Store · soon</span>}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section n={5} id="chess" title="Chess puzzle">
        <ChessPuzzle />
      </Section>

      <Section n={6} id="quote" title="Before you go">
        <p className="mb-10 italic text-muted">Since you made it all the way to the end, here is an inspirational quote:</p>
        <blockquote className="font-display text-[1.9rem] italic leading-snug md:text-[2.4rem]">
          “In the end we will conserve only what we love; we will love only what we understand; and we will
          understand only what we are taught.”
        </blockquote>
        <p className="label mt-8">Baba Dioum, 1968</p>
      </Section>

      <footer className="label flex flex-wrap justify-between gap-4 border-t border-rule py-10">
        <span>© {new Date().getFullYear()} Arnaud Verstraeten · Ondernemingsnummer 1028.396.473</span>
        <span className="space-x-6">
          {SOCIAL.map(([label, href]) => <A key={href} href={href}>{label}</A>)}
        </span>
      </footer>
    </div>
  );
}
