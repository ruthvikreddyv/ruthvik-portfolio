"use client";

import { useState } from "react";
import type { SVGProps, ReactElement } from "react";
import { Reveal } from "@/components/Reveal";
import { IconGithub, IconFilter } from "@/components/icons";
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
  featured?: boolean;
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
    featured: true,
  },
  {
    title: "GNN-D3QN",
    repository: "gnn-d3qn",
    subtitle: "Deep Reinforcement Learning for C-V2X",
    categories: ["Wireless", "AI/ML"],
    supervisor: "Prof. Rajarshi Mahapatra",
    icon: IconRadio,
    tech: ["Graph Neural Networks", "Deep RL", "TensorFlow"],
    bullets: ["Models interference between vehicle links to allocate radio resources and transmit power.", "Evaluates throughput and packet delivery as vehicle density changes."],
    badge: "Published in IEEE Communications Letters",
    featured: true,
  },
  {
    title: "GNN-SPN",
    repository: "gnn-spn",
    subtitle: "Graph-Based Resource Allocation in V2X Networks",
    categories: ["Wireless", "AI/ML"],
    supervisor: "Prof. Rajarshi Mahapatra",
    icon: IconRadio,
    tech: ["Graph Learning", "PPO", "V2X"],
    bullets: ["Combines supervised pretraining with reinforcement learning for resource allocation.", "Compares policies across vehicle densities in simulation."],
  },
  {
    title: "SkyGuard-AI",
    repository: "skyguard-ai",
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
    title: "LendFundz",
    repository: "lendfundz",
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
    title: "ParkEase",
    repository: "parkease",
    liveUrl: "https://parkease-demo-iota.vercel.app",
    subtitle: "Real-Time Smart Parking Allocation System",
    categories: ["AI/ML", "Web"],
    supervisor: "Mr. Abhinaw Jagtap",
    icon: IconServer,
    tech: ["Computer Vision", "OpenCV", "Concurrency Control"],
    bullets: [
      "Developed a computer vision-based smart parking system for real-time parking space detection and reservation management.",
      "Implemented concurrency control mechanisms to prevent duplicate reservations and ensure data consistency.",
      "Designed automated parking allocation and live slot availability monitoring for smart-city applications.",
    ],
  },
  {
    title: "Mental Health Detector",
    repository: "mental-health-tracker",
    liveUrl: "https://mental-health-tracker-rosy.vercel.app",
    subtitle: "Journal Sentiment Analysis Application",
    categories: ["AI/ML"],
    supervisor: "Mr. Ramakant Ganjeshwar",
    icon: IconBrain,
    tech: ["NLP", "Machine Learning", "Matplotlib"],
    bullets: [
      "Developed an AI-driven sentiment analysis application to monitor emotional and behavioural patterns from personal journal entries.",
      "Applied NLP techniques for text preprocessing, feature extraction, and sentiment classification.",
      "Built visualisation dashboards to track longitudinal mood trends and behavioural changes.",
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
    title: "Seva Pravaham",
    repository: "seva-pravaham",
    liveUrl: "https://seva-pravaham.vercel.app",
    subtitle: "Telugu and English Income Certificate Workflow",
    categories: ["Web"],
    icon: IconServer,
    tech: ["Next.js","TypeScript","PostgreSQL"],
    bullets: ["Clerks, field officers, and decision officers move applications through document scrutiny, field verification, and final review."],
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
  const visible = projects.filter((p) => active === "All" || p.categories.includes(active));

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28 border-t border-line">
      <Reveal>
        <p className="eyebrow mb-3">projects.list()</p>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-8">
          Projects
        </h2>
      </Reveal>

      <Reveal delay={100}>
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <span className="mr-1 flex items-center gap-1.5 text-xs font-mono text-ink-faint">
            <IconFilter className="w-3.5 h-3.5" />
            filter:
          </span>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active === f
                  ? "bg-teal text-white"
                  : "border border-line text-ink-soft hover:border-teal hover:text-teal"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal key={p.title} delay={100 + i * 70}>
            <div
              className={`group flex h-full flex-col rounded-xl border p-7 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${
                p.featured
                  ? "border-teal/30 bg-gradient-to-br from-surface to-teal-tint"
                  : "border-line bg-surface hover:border-teal/40"
              }`}
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-teal-tint text-teal">
                  <p.icon className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-medium text-teal">{p.liveUrl ? "Live demo" : "View on GitHub"}</span>
                  <h3 className="font-display text-xl font-semibold text-ink group-hover:text-teal transition-colors">
                    <a href={p.liveUrl ?? `https://github.com/ruthvikreddyv/${p.repository}`} target="_blank" rel="noopener noreferrer" className="underline decoration-teal/40 underline-offset-4 hover:decoration-teal focus-visible:outline-2" aria-label={`${p.title} — ${p.liveUrl ? "live demo" : "GitHub repository"} (opens in a new tab)`}>
                      {p.title}
                    </a>
                  </h3>
                  <p className="text-sm text-ink-soft mt-0.5">{p.subtitle}</p>
                </div>
              </div>

              <ul className="space-y-2.5 mb-5 flex-1">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm text-ink-soft leading-relaxed">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full bg-ink-faint" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {p.badge && (
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gold-tint px-3 py-1 font-mono text-xs font-medium text-gold">
                  {p.badge}
                </span>
              )}

              <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-line">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.supervisor && (
                <p className="mt-3 text-xs text-ink-faint">Supervisor: {p.supervisor}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/ruthvikreddyv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line-strong px-5 py-3 text-sm font-semibold text-ink hover:border-teal hover:text-teal transition-colors"
          >
            <IconGithub className="w-4 h-4" />
            See more on GitHub
          </a>
        </div>
      </Reveal>
    </section>
  );
}
