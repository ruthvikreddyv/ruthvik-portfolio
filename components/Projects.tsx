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
    title: "ArchViz-XR",
    repository: "archviz-xr",
    liveUrl: "https://archviz-xr-nlp.vercel.app",
    subtitle: "AI-Powered XR Framework for Scientific Knowledge Visualisation",
    categories: ["XR", "AI/ML"],
    icon: IconGoggles,
    tech: ["NLP", "Computer Vision", "Scene Graphs", "XR/AR", "Voice Interaction"],
    bullets: [
      "Designed an automated semantic-to-spatial XR compilation pipeline that transforms research paper diagrams into immersive 3D AR experiences using NLP, computer vision, and scene graph generation.",
      "Developed multimodal AI modules for entity extraction, relationship reasoning, spatial scene construction, and adaptive content generation, eliminating manual AR authoring.",
      "Implemented interactive visualisation with AI-generated explanations, voice interaction, and real-time exploration of Transformer architectures and scientific workflows.",
    ],
  },
  {
    title: "EduChain",
    repository: "educhain",
    liveUrl: "https://educhain-blush.vercel.app",
    subtitle: "Blockchain-Based Academic Credential Verification",
    categories: ["Blockchain", "Web"],
    supervisor: "Mrs. Divya Shukla",
    icon: IconChain,
    tech: ["Ethereum", "Solidity", "Hardhat", "IPFS", "FastAPI", "Next.js"],
    bullets: [
      "Developed a blockchain-based credential verification platform using Ethereum smart contracts for secure certificate issuance, verification, and revocation.",
      "Integrated IPFS with SHA-256 cryptographic hashing to provide tamper-evident storage while enabling decentralised document retrieval.",
      "Built a FastAPI backend with a wallet-authenticated Next.js frontend using Ethers.js, enabling trustless verification without centralised intermediaries.",
    ],
  },
  {
    title: "GNN-D3QN",
    repository: "gnn-d3qn",
    liveUrl: "/research/gnn-d3qn.html",
    privateSource: true,
    subtitle: "Deep Reinforcement Learning for C-V2X",
    categories: ["Wireless", "AI/ML"],
    supervisor: "Prof. Rajarshi Mahapatra",
    icon: IconRadio,
    tech: ["Graph Neural Networks", "Deep RL", "TensorFlow"],
    bullets: ["Models interference between vehicle links to allocate radio resources and transmit power.", "Evaluates throughput and packet delivery as vehicle density changes."],
    badge: "Published in IEEE Communications Letters",
  },
  {
    title: "Seva Pravaham",
    repository: "seva-pravaham",
    privateSource: true,
    liveUrl: "https://seva-pravaham.vercel.app",
    subtitle: "Telugu and English Income Certificate Workflow",
    categories: ["Web"],
    icon: IconServer,
    tech: ["Next.js","TypeScript","PostgreSQL"],
    bullets: ["Clerks, field officers, and decision officers move applications through document scrutiny, field verification, and final review."],
  },
  {
    title: "ParkEase",
    repository: "parkease",
    liveUrl: "https://parkease-demo-iota.vercel.app",
    subtitle: "Hyderabad parking simulator with interactive bay routing",
    categories: ["AI/ML", "Web"],
    supervisor: "Mr. Abhinaw Jagtap",
    icon: IconServer,
    tech: ["Computer Vision", "OpenCV", "Concurrency Control"],
    bullets: [
      "The public demo simulates arrivals and departures. Select a free bay to see the route from the entrance.",
      "Implemented concurrency control mechanisms to prevent duplicate reservations and ensure data consistency.",
      "The 3D tour illustrates proximity-based booking without using live CCTV feeds.",
    ],
  },
  {
    title: "Contact Sheet",
    repository: "photo-sharing-platform",
    liveUrl: "https://photo-sharing-platform-five.vercel.app",
    subtitle: "Event Photo Sharing",
    categories: ["Web"],
    icon: IconServer,
    tech: ["React","Express","Prisma"],
    bullets: ["Teams upload and curate event photographs. Customers open a published gallery using a private link and PIN."],
  },
  {
    title: "GNN-SPN",
    repository: "gnn-spn",
    liveUrl: "/research/gnn-spn.html",
    subtitle: "Graph-Based Resource Allocation in V2X Networks",
    categories: ["Wireless", "AI/ML"],
    supervisor: "Prof. Rajarshi Mahapatra",
    icon: IconRadio,
    tech: ["Graph Learning", "PPO", "V2X"],
    bullets: ["Combines supervised pretraining with reinforcement learning for resource allocation.", "Compares policies across vehicle densities in simulation."],
  },
  {
    title: "MoodNest",
    repository: "mental-health-tracker",
    liveUrl: "https://mental-health-tracker-rosy.vercel.app",
    subtitle: "Mood Tracking and Private Journaling",
    categories: ["AI/ML"],
    supervisor: "Mr. Ramakant Ganjeshwar",
    icon: IconBrain,
    tech: ["NLP", "Django", "JavaScript"],
    bullets: [
      "The browser-based demo supports mood check-ins, journal prompts, and seven-day trends.",
      "Applied NLP techniques for text preprocessing, feature extraction, and sentiment classification.",
      "Built visualisation dashboards to track longitudinal mood trends and behavioural changes.",
    ],
  },
  {
    title: "LendFundz",
    repository: "lendfundz",
    privateSource: true,
    liveUrl: "https://lendfundz.vercel.app",
    subtitle: "Loan Management & Financial Workflow Automation Platform",
    categories: ["Web"],
    supervisor: "Dr. Nachiket Tapas",
    icon: IconServer,
    tech: ["Django", "PostgreSQL", "REST API", "OTP Auth"],
    bullets: [
      "Developed a fintech platform supporting end-to-end loan lifecycle management, approval workflows, EMI computation, and repayment tracking.",
      "Built scalable backend services using Django and PostgreSQL with REST APIs for seamless frontend integration.",
      "Implemented OTP-based authentication, role-based access control, and secure session management for financial applications.",
    ],
  },
  {
    title: "Opollo Medical and General Stores",
    repository: "opollo-medical",
    liveUrl: "https://opollo-medical-vantimamidi.vercel.app",
    subtitle: "Local catalogue and delivery enquiries",
    categories: ["Web"],
    icon: IconServer,
    tech: ["JavaScript", "CSS"],
    bullets: ["Browse the store catalogue, build a list and ask the pharmacy about local delivery."],
  },
  {
    title: "Field to Family",
    repository: "field-to-family",
    liveUrl: "https://field-to-family.vercel.app",
    subtitle: "Vegetable Delivery in Hyderabad",
    categories: ["Web"],
    icon: IconServer,
    tech: ["Next.js","Google Apps Script"],
    bullets: ["Customers browse vegetables, check their delivery pincode, and place orders."],
  },
  {
    title: "SkyGuard-AI",
    repository: "skyguard-ai",
    privateSource: true,
    subtitle: "RF Signal Classification and Anomaly Detection",
    categories: ["Wireless", "AI/ML"],
    icon: IconRadio,
    tech: ["Python", "CNNs", "Autoencoders", "Spectrograms"],
    bullets: [
      "Classified simulated RF signals using time-frequency spectrograms.",
      "Evaluated classification and anomaly detection with overlapping signals and interference.",
    ],
  },
  {
    title: "Ruthvik Portfolio",
    repository: "ruthvik-portfolio",
    liveUrl: "https://ruthvik-portfolio-gules.vercel.app",
    subtitle: "Research and Software Engineering Portfolio",
    categories: ["Web"],
    icon: IconServer,
    tech: ["Next.js","TypeScript"],
    bullets: ["Brings together my research papers, project demos, experience, CV, and résumé."],
  },
];

const filters: Category[] = ["All", "AI/ML", "Wireless", "Blockchain", "XR", "Web"];

export function Projects() {
  const [active, setActive] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);
  const visible = projects.filter((project) => {
    const searchable = [project.title, project.subtitle, ...project.tech, ...project.categories];
    return (active === "All" || project.categories.includes(active))
      && (!liveOnly || project.liveUrl)
      && searchable.join(" ").toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 md:px-8 py-16">
      <div className="work-heading">
        <h2><span className="index-label">01 / </span>Projects <sup aria-live="polite">{visible.length}</sup></h2>
        <input type="search" placeholder="Search projects or tools" aria-label="Search projects or tools"
          value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="work-filter">
        {filters.map((filter) => (
          <button key={filter} aria-pressed={filter === active} onClick={() => setActive(filter)}>
            {filter}
          </button>
        ))}
        <label><input type="checkbox" checked={liveOnly}
          onChange={(event) => setLiveOnly(event.target.checked)} /> Live demos only</label>
      </div>
      {visible.length === 0 && (
        <div className="py-10 text-center">
          <p role="status">No projects match those filters.</p>
          <button className="mt-3 underline text-teal" onClick={() => {
            setActive("All");
            setQuery("");
            setLiveOnly(false);
          }}>Clear all filters</button>
        </div>
      )}
      <div id="directory" className="directory">
        <div><strong>Live sites</strong><span>Open a project ↗</span></div>
        <div>{visible.filter(p=>p.liveUrl&&p.repository!=="ruthvik-portfolio").map(p=>
          <a href={p.liveUrl} key={p.repository} target="_blank" rel="noopener noreferrer"
             style={{backgroundColor:colors[p.repository]?.[0]??"#19222d",color:colors[p.repository]?.[1]??"white"}}>
            <p.icon className="size-5"/><span>{p.title}</span><span aria-hidden="true">↗</span>
          </a>)}
          {!visible.some(p=>p.liveUrl&&p.repository!=="ruthvik-portfolio")&&<span>No live sites match these filters.</span>}
        </div>
      </div>
      <Spotlight key={active+query+String(liveOnly)} items={visible.filter(p=>p.liveUrl && p.repository!=="ruthvik-portfolio")} />
      <div className="work-grid">
        {visible.map((p) => <ProjectCard key={p.repository} project={p} />)}
      </div>
    </section>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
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
        <div className="work-links">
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
