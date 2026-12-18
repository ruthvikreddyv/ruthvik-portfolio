"use client";

import { useRef, useState } from "react";
import type { SVGProps, ReactElement } from "react";
import { IconGithub, IconArrowUpRight } from "@/components/icons";
import {
  IconGoggles,
  IconRadio,
  IconChain,
  IconServer,
  IconBrain,
} from "@/components/icons";

type Category = "All" | "AI/ML" | "Wireless" | "Blockchain" | "XR" | "Web";

interface Project {
  title: string;
  subtitle: string;
  repository: string;
  liveUrl?: string;
  categories: Category[];
  supervisor?: string;
  tech: string[];
  bullets: string[];
  badge?: string;
  privateSource?: boolean;
  icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
}

const projects: Project[] = [
  {
    title: "LendFundz",
    repository: "lendfundz",
    privateSource: true,
    liveUrl: "https://lendfundz.vercel.app",
    subtitle: "Loan processing and EMI calculator",
    categories: ["Web"],
    supervisor: "Dr. Nachiket Tapas",
    icon: IconServer,
    tech: ["Python", "Django", "PostgreSQL", "REST API", "OTP Auth"],
    bullets: [
      "I built Django APIs for loan applications, approvals and repayments, with PostgreSQL storing the records.",
      "The site compares loan payments, investments and credit card costs. Passkey accounts let visitors save guides."
    ],
  },
  {
    title: "ParkEase",
    repository: "parkease",
    liveUrl: "https://parkease-demo-iota.vercel.app",
    subtitle: "Interactive parking routes, proximity controls and arrival timers",
    categories: ["AI/ML", "Web"],
    supervisor: "Mr. Abhinaw Jagtap",
    icon: IconServer,
    tech: ["Python", "Computer Vision", "OpenCV", "Concurrency Control"],
    bullets: [
      "I used OpenCV to detect occupied spaces and added checks to prevent two drivers from reserving the same bay.",
      "Choose a bay, move within 100 metres in the simulator and watch the car park. Undo a manoeuvre or simulate departure."
    ],
  },
  {
    title: "EduChain",
    repository: "educhain",
    liveUrl: "https://educhain-blush.vercel.app",
    subtitle: "Academic certificate verification",
    categories: ["Blockchain", "Web"],
    supervisor: "Mrs. Divya Shukla",
    icon: IconChain,
    tech: ["Python", "Ethereum", "Solidity", "Hardhat", "IPFS", "FastAPI", "Next.js"],
    bullets: [
      "I connected a Next.js interface to a FastAPI backend so issuers can register and revoke certificates.",
      "Verifiers compare a document’s SHA-256 fingerprint with the record on Ethereum to check for changes."
    ],
  },
  {
    title: "Seva Pravaham",
    repository: "seva-pravaham",
    privateSource: true,
    liveUrl: "https://seva-pravaham.vercel.app",
    subtitle: "Income certificate applications in Telugu and English",
    categories: ["Web"],
    icon: IconServer,
    tech: ["Next.js","TypeScript","PostgreSQL"],
    bullets: [
      "I built separate steps for document checks, field verification and the final decision. Each officer sees the work assigned to their role."
    ],
  },
  {
    title: "Contact Sheet",
    repository: "photo-sharing-platform",
    liveUrl: "https://photo-sharing-platform-five.vercel.app",
    subtitle: "Private photo galleries for events",
    categories: ["Web"],
    icon: IconServer,
    tech: ["React","Express","Prisma"],
    bullets: [
      "Event teams upload and organise photographs. Customers use a private link and PIN to open their gallery."
    ],
  },
  {
    title: "Field to Family",
    repository: "field-to-family",
    liveUrl: "https://field-to-family.vercel.app",
    subtitle: "Vegetable orders and delivery checks",
    categories: ["Web"],
    icon: IconServer,
    tech: ["Next.js","Google Apps Script"],
    bullets: [
      "Customers in Hyderabad can check their PIN code, choose produce and send an order through WhatsApp."
    ],
  },
  {
    title: "Opollo Medical and General Stores",
    repository: "opollo-medical",
    liveUrl: "https://opollo-medical-vantimamidi.vercel.app",
    subtitle: "Pharmacy catalogue and delivery enquiries",
    categories: ["Web"],
    icon: IconServer,
    tech: ["JavaScript", "CSS"],
    bullets: [
      "Customers can search the catalogue, build a list and send a delivery enquiry to the store with their contact details."
    ],
  },
  {
    title: "MoodNest",
    repository: "mental-health-tracker",
    liveUrl: "https://mental-health-tracker-rosy.vercel.app",
    subtitle: "Mood check-ins and private journaling",
    categories: ["AI/ML"],
    supervisor: "Mr. Ramakant Ganjeshwar",
    icon: IconBrain,
    tech: ["Python", "NLP", "Django", "JavaScript"],
    bullets: [
      "I used natural language processing to classify sentiment in journal entries.",
      "The demo combines guided prompts with a seven-day view of mood check-ins."
    ],
  },
  {
    title: "ArchViz-XR",
    repository: "archviz-xr",
    liveUrl: "https://archviz-xr-nlp.vercel.app",
    subtitle: "Interactive models from scientific diagrams",
    categories: ["XR", "AI/ML"],
    icon: IconGoggles,
    tech: ["NLP", "Computer Vision", "Scene Graphs", "XR/AR", "Voice Interaction"],
    bullets: [
      "I used computer vision and language processing to identify components and connections in research diagrams.",
      "The viewer turns those relationships into an interactive scene that users can explore with voice commands."
    ],
  },
  {
    title: "SkyGuard-AI",
    repository: "skyguard-ai",
    privateSource: true,
    subtitle: "Detecting unusual radio signals",
    categories: ["Wireless", "AI/ML"],
    icon: IconRadio,
    tech: ["Python", "CNNs", "Autoencoders", "Spectrograms"],
    bullets: [
      "I converted simulated radio signals into spectrograms and trained neural networks to classify them.",
      "I tested how overlapping signals affected drone detection and anomaly detection."
    ],
  },
  {
    title: "GNN-D3QN",
    repository: "gnn-d3qn",
    liveUrl: "/research/gnn-d3qn.html",
    privateSource: true,
    subtitle: "Radio channel selection for connected vehicles",
    categories: ["Wireless", "AI/ML"],
    supervisor: "Prof. Rajarshi Mahapatra",
    icon: IconRadio,
    tech: ["Graph Neural Networks", "Deep RL", "TensorFlow"],
    bullets: [
      "I modelled interference between vehicles as a graph and trained an agent to choose radio channels and transmit power.",
      "I measured packet delivery and throughput as traffic density increased."
    ],
    badge: "Published in IEEE Communications Letters",
  },
  {
    title: "GNN-SPN",
    repository: "gnn-spn",
    liveUrl: "/research/gnn-spn.html",
    subtitle: "Comparing network policies in simulated traffic",
    categories: ["Wireless", "AI/ML"],
    supervisor: "Prof. Rajarshi Mahapatra",
    icon: IconRadio,
    tech: ["Graph Learning", "PPO", "V2X"],
    bullets: [
      "I combined supervised training with reinforcement learning to allocate radio resources.",
      "I compared policies across traffic densities to see how well each maintained reliable communication."
    ],
  },
];

const filters: Category[] = ["All", "Web", "AI/ML", "Blockchain", "XR", "Wireless"];

export function Projects() {
  const [active, setActive] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);
  const [pins,setPins]=useState<string[]>([]);
  const [pinsOnly,setPinsOnly]=useState(false);
  const visible = projects.filter((project) => {
    const searchable = [project.title, project.subtitle, ...project.tech, ...project.categories];
    return (active === "All" || project.categories.includes(active))
      && (!pinsOnly || pins.includes(project.repository)) && (!liveOnly || project.liveUrl)
      && searchable.join(" ").toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 md:px-8 py-16">
      <div className="work-heading">
        <h2>Projects <sup aria-live="polite">{visible.length}</sup></h2>
        <input type="search" placeholder="Search projects or tools" aria-label="Search projects or tools"
          value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="work-filter">
        {filters.map((filter) => (
          <button key={filter} aria-pressed={filter === active} onClick={() => setActive(filter)}>
            {filter}
          </button>
        ))}
        <button aria-pressed={pinsOnly} onClick={()=>setPinsOnly(v=>!v)}>Shortlist ({pins.length})</button>
        <label><input type="checkbox" checked={liveOnly}
          onChange={(event) => setLiveOnly(event.target.checked)} /> Live demos only</label>
      </div>
      {visible.length === 0 && (
        <div className="py-10 text-center">
          <p role="status">No projects match those filters.</p>
          <button className="mt-3 underline text-teal" onClick={() => {
            setActive("All");
            setQuery("");
            setLiveOnly(false);setPinsOnly(false);
          }}>Clear all filters</button>
        </div>
      )}
      <Spotlight key={active+query+String(liveOnly)} items={visible.filter(p=>p.liveUrl)} />
      <div className="work-grid">
        {visible.map((p) => <ProjectCard key={p.repository} project={p} pinned={pins.includes(p.repository)} onPin={()=>setPins(prev=>prev.includes(p.repository)?prev.filter(k=>k!==p.repository):[...prev,p.repository])} />)}
      </div>
    </section>
  );
}

function ProjectCard({ project: p, pinned, onPin }: { project: Project; pinned:boolean; onPin:()=>void }) {
  const [expanded, setExpanded] = useState(false);
  const source = p.privateSource ? undefined : `https://github.com/ruthvikreddyv/${p.repository}`;
  const destination = p.liveUrl ?? source;
  const panel = p.repository + "-details";
  const toggle = () => setExpanded(!expanded);
  return (
    <article className="work-card"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--yaw", (x * 10 - 5) + "deg");
        card.style.setProperty("--pitch", (3 - y * 6) + "deg");
        card.style.setProperty("--light", (x * 100) + "%");
      }}
      onPointerLeave={({currentTarget}) => {
        for (const key of ["--yaw", "--pitch", "--light"]) currentTarget.style.removeProperty(key);
      }}>
      <div className="cover" aria-hidden="true">
        <div className="art" style={{ backgroundImage: `url(/work/${p.repository}.${p.repository === "parkease" ? "webp" : "svg"})` }} />
        <small>{p.categories.join(" / ")}</small>
      </div>
      <div className="work-body">
        <h3>
          {destination ? (
            <a href={destination} target="_blank" rel="noopener noreferrer">
              {p.title}<IconArrowUpRight className="size-5 shrink-0" />
            </a>
          ) : (
            <button aria-expanded={expanded} aria-controls={panel} onClick={toggle}>
              {p.title}<span aria-hidden="true">{expanded ? "−" : "+"}</span>
            </button>
          )}
        </h3>
        <p>{p.subtitle}</p>
        <div className="work-more" id={panel} hidden={!expanded}>
          <ul>{p.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
          {p.supervisor && <p>Supervisor · {p.supervisor}</p>}
          {p.badge && <a href="#publications">{p.badge}</a>}
          <p>{p.tech.join(" · ")}</p>
        </div>
        <div className="work-links" style={{flexWrap:"wrap"}}><button aria-pressed={pinned} onClick={onPin} aria-label={"Shortlist "+p.title}>{pinned?"★ Saved":"☆ Save"}</button>
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <IconArrowUpRight className="size-4" /></a>}
          {source && <a href={source} target="_blank" rel="noopener noreferrer"><IconGithub className="size-4" /> Code</a>}
          <button onClick={toggle} aria-expanded={expanded} aria-controls={panel}>
            {expanded ? "Less −" : "Details +"}
          </button>
        </div>
      </div>
    </article>
  );
}

const colors:Record<string,string[]>={
 "archviz-xr":["#191552","#88fff3"],educhain:["#071738","#70caff"],parkease:["#102e31","#d8ff60"],
 "mental-health-tracker":["#4f285d","#ffdab6"],"field-to-family":["#10352e","#ffd36c"],
 "gnn-spn":["#3e154d","#f7bbff"],"gnn-d3qn":["#0a284a","#72f1ce"],lendfundz:["#0a2032","#ffda85"],
 "seva-pravaham":["#123633","#ffbb79"],"photo-sharing-platform":["#33122c","#ffa6ca"],"opollo-medical":["#083534","#81ffd0"]
};
function Spotlight({items}:{items:Project[]}){
 const [index,setIndex]=useState(0);
 const touch=useRef<[number,number]|null>(null);
 if(!items.length)return null;
 const p=items[index%items.length];
 const [base,accent]=colors[p.repository]||["#241622","#ffd0d0"];
 const change=(d:number)=>setIndex(i=>(i+d+items.length)%items.length);
 return <div role="region" aria-label="Featured live projects" className="showcase" style={{backgroundColor:base,color:accent}}
 onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}}
 onTouchEnd={e=>{const a=touch.current;if(!a)return;touch.current=null;
 const dx=e.changedTouches[0].clientX-a[0],dy=e.changedTouches[0].clientY-a[1];
 if(Math.abs(dx)>Math.max(50,Math.abs(dy)*1.6))change(dx<0?1:-1)}}>
 <div className="show-frame" key={p.repository}>
 <div aria-live="polite" aria-atomic="true"><small>{p.categories.join(" / ")}</small>
 <a className="show-title" href={p.liveUrl} target="_blank" rel="noopener noreferrer">{p.title} ↗</a>
 <p>{p.subtitle}</p></div>
 <a href={p.liveUrl} tabIndex={-1} aria-label={"Open "+p.title} target="_blank" rel="noopener noreferrer" className="show-image" style={{backgroundImage:"url(/work/"+p.repository+(p.repository==="parkease"?".webp":".svg")+")"}}><i/><i/><i/></a></div>
 {items.length>1&&<div className="show-controls"><button aria-label="Previous project" onClick={()=>change(-1)}>←</button>
 <span>{String(index+1).padStart(2,"0")} / {items.length}</span>
 <button aria-label="Next project" onClick={()=>change(1)}>→</button>
 <div><b style={{width:(index+1)*100/items.length+"%",background:accent}}/></div></div>}
 </div>
}
