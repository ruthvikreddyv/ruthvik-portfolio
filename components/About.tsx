import { Reveal } from "@/components/Reveal";
import { IconPin, IconCode, IconBrain, IconTarget } from "@/components/icons";


const facts = [
  { icon: IconPin, label: "Based in", value: "Hyderabad, India" },
  { icon: IconCode, label: "Core strengths", value: "Python · C++ · SQL" },
  { icon: IconBrain, label: "Internships", value: "Cypwng · IIIT Naya Raipur" },
  { icon: IconTarget, label: "Open to", value: "Relocation and travel" },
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
              I graduated from CSVTU, Bhilai, in 2026 with a B.Tech in Computer Science and Engineering, specialising in Data Science. I like following a problem from what someone sees on screen down to the code and data behind it.
            </p>
            <p>
              At Cypwng, that meant working out how a loan application moves from submission to approval and how each repayment changes the balance. I built Django services for those steps and used PostgreSQL to track them.
            </p>
            <p>
              My research internship at IIIT Naya Raipur gave me a different kind of debugging problem. To understand how traffic affected a model’s performance, I compared interference, delay and packet delivery across simulations. That habit of checking the evidence is something I want to bring to my next team.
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
