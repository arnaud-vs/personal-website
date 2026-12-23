import type { ReactNode } from "react";
import Playground from "./Playground";
import ChessPuzzle from "./ChessPuzzle";

// ---- Content. Edit here. ----------------------------------------------------
const KU_LEUVEN_PROFILE = "https://www.kuleuven.be/wieiswie/nl/person/00180559";
const SCHOLAR = "https://scholar.google.be/citations?user=VcKw4v8AAAAJ";
const PAPER_URL = "https://scholar.google.be/citations?view_op=view_citation&user=VcKw4v8AAAAJ&citation_for_view=VcKw4v8AAAAJ:";
const EEM_2026 = "22nd International Conference on the European Energy Market (EEM)";
const PAPERS = [
  { title: "A review of Imbalance Price Forecasting in Europe: Algorithms, Metrics and the Way Forward", venue: EEM_2026, year: 2026, url: PAPER_URL + "u5HHmVD_uO8C" },
  { title: "Empirical evaluation of Time Series Foundation Models for Day-ahead and Imbalance Electricity Price Forecasting in Belgium", venue: EEM_2026, year: 2026, url: PAPER_URL + "u-x6o8ySG0sC" },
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
  ["Scholar", SCHOLAR],
];

const SECTIONS = [
  ["intro", "Introduction"],
  ["play", "Buttons"],
  ["career", "Career"],
  ["research", "Research"],
  ["projects", "Projects"],
  ["chess", "Chess"],
  ["quote", "Quote"],
];
// -----------------------------------------------------------------------------

/**
 * The name in italic. The A's heavy right leg runs straight on into the V's
 * left leg below it, as one stroke leaning east.
 */
function Monogram() {
  const thin = { stroke: "currentColor", strokeWidth: 2.2 };
  return (
    <svg viewBox="-8 0 560 160" className="w-[min(24rem,80vw)] text-ink" role="img" aria-label="Arnaud Verstraeten">
      {/* lean everything 10° east around the bottom baseline */}
      <g transform="translate(0 154) skewX(-10) translate(0 -154)">
        {/* one heavy stroke: the A's right leg running on into the V's left leg */}
        <polygon points="26,6 35,6 102,154 93,154" fill="currentColor" />
        {/* A: hairline left leg, crossbar, foot serif */}
        <line x1="31" y1="6" x2="2" y2="72" {...thin} />
        <line x1="11" y1="52" x2="47" y2="52" {...thin} />
        <line x1="-6" y1="72" x2="12" y2="72" {...thin} />
        {/* V: hairline right arm, head serif */}
        <line x1="128" y1="88" x2="99" y2="154" {...thin} />
        <line x1="118" y1="88" x2="138" y2="88" {...thin} />
      </g>
      <g className="font-display" fill="currentColor" fontSize="100" fontStyle="italic">
        <text x="82" y="72">rnaud</text>
        <text x="132" y="154">erstraeten</text>
      </g>
    </svg>
  );
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

function Section({ id, children }: { id: string; children: ReactNode }) {
  const n = SECTIONS.findIndex(([s]) => s === id);
  return (
    <section id={id} className="scroll-mt-6 border-t border-rule py-12 md:py-16">
      <p className="label mb-6">{ROMAN[n]} · {SECTIONS[n][1]}</p>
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
    <div className="mx-auto max-w-6xl px-6">
      <nav className="flex flex-wrap justify-between gap-x-8 gap-y-3 pt-6">
        <ul className="flex flex-wrap gap-2">
          {SECTIONS.map(([id, title]) => (
            <li key={id}><a href={`#${id}`} className="pill">{title}</a></li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2">
          {SOCIAL.map(([label, href]) => (
            <li key={href}><a href={href} target="_blank" rel="noreferrer" className="pill">{label}</a></li>
          ))}
        </ul>
      </nav>
      <header className="py-16 md:py-24">
        <Monogram />
        <p className="label mt-8">AI &amp; energy systems engineer · Leuven</p>
      </header>

      <Section id="intro">
        <p className="font-display text-[1.75rem] leading-snug md:text-[2.1rem]">
          Welcome to my personal website! In my professional life, I love to work on all kinds of challenging
          problems. Currently, I'm very interested in renewable energy and how to integrate this technology in modern
          power systems. Besides that, I like to work on various side projects that involve software engineering,{" "}
          <A href="#projects">see more here</A>.
        </p>
      </Section>

      <Section id="play">
        <p className="mb-4 italic text-muted">Four buttons. Choose wisely.</p>
        <Playground />
      </Section>

      <Section id="career">
        <ul className="space-y-3 font-display text-3xl">
          <li><A href="https://gridual.ai">Gridual</A></li>
          <li><A href={KU_LEUVEN_PROFILE}>KU Leuven</A></li>
        </ul>
      </Section>

      <Section id="research">
        <ol className="space-y-6">
          {PAPERS.map((p) => (
            <li key={p.title}>
              <A href={p.url}><span className="font-display text-2xl">{p.title}</span></A>
              <p className="text-muted"><em>{p.venue}</em>, {p.year}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8"><A href={SCHOLAR}>All publications on Google Scholar</A></p>
      </Section>

      <Section id="projects">
        <div className="grid gap-10 md:grid-cols-3">
          {PROJECTS.map((p) => (
            <article key={p.name}>
              <h3 className="font-display text-3xl">{p.name}</h3>
              <p className="mt-2">{p.text}</p>
              <p className="label mt-3 space-x-6">
                {p.links.length
                  ? p.links.map(([label, href]) => <A key={href} href={href}>{label}</A>)
                  : <span>App Store · soon</span>}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="chess">
        <ChessPuzzle />
      </Section>

      <Section id="quote">
        <p className="mb-6 italic text-muted">Since you made it all the way to the end, here is an inspirational quote:</p>
        <blockquote className="font-display text-[1.9rem] italic leading-snug md:text-[2.4rem]">
          “In the end we will conserve only what we love; we will love only what we understand; and we will
          understand only what we are taught.”
        </blockquote>
        <p className="label mt-8">Baba Dioum, 1968</p>
      </Section>

      <footer className="label border-t border-rule py-8">
        © {new Date().getFullYear()} Arnaud Verstraeten · Ondernemingsnummer 1028.396.473
      </footer>
    </div>
  );
}
