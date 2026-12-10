import { Reveal } from "@/components/Reveal";
import { IconPin, IconCode, IconBrain, IconTarget } from "@/components/icons";


const facts = [
  { icon: IconPin, label: "Based in", value: "Hyderabad, India" },
  { icon: IconCode, label: "Core strengths", value: "Software Engineering · AI/ML" },
  { icon: IconBrain, label: "Research experience", value: "Research Intern, IIIT Naya Raipur" },
  { icon: IconTarget, label: "Open to", value: "SWE · AI/ML · Research · Grad School" },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28 border-t border-line">
      <Reveal>
        <p className="eyebrow mb-3">about.md</p>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-12">
          About Me
        </h2>
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal delay={100}>
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              At IIIT Naya Raipur, I worked with Prof. Rajarshi Mahapatra on an NMICPS-funded project. We studied how a vehicle&apos;s choice of radio resources affects nearby links, measuring packet delivery, throughput, and delay across traffic densities.
            </p>
            <p>
              At Cypwng, I built Django and PostgreSQL services for loan processing, repayment schedules, and OTP authentication. In EduChain, I used FastAPI and Ethereum to let a verifier check whether an academic credential matches the one an issuer registered.
            </p>
            <p>
              I&apos;m seeking graduate research opportunities in computer science, AI, and machine learning. I&apos;m especially interested in graph learning, computer vision, and how models behave when conditions change.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="corner-frame rounded-2xl border border-line bg-surface p-6">
            <p className="eyebrow mb-5">quick_facts</p>
            <dl className="space-y-5">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-md bg-teal-tint text-teal">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-ink-faint">{label}</dt>
                    <dd className="text-sm font-medium text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
