import { Reveal } from "@/components/Reveal";
import { IconCode, IconTarget, IconDatabase, IconNetwork, IconBrain, IconServer } from "@/components/icons";

const interests = [
  { icon: IconCode, label: "Software development" },
  { icon: IconServer, label: "Python and backend development" },
  { icon: IconTarget, label: "Software testing and QA" },
  { icon: IconDatabase, label: "Data analysis" },
  { icon: IconNetwork, label: "IT and application support" },
  { icon: IconBrain, label: "Applied machine learning" },
];

export function ResearchInterests() {
  return (
    <section id="research" className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28 border-t border-line">
      <Reveal>
        <p className="eyebrow mb-3">career.goals</p>
      </Reveal>
      <Reveal delay={60}>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-12">
          Roles I’m looking for
        </h2>
      </Reveal>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((item, i) => (
          <Reveal key={item.label} delay={80 + i * 40}>
            <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 hover:border-teal/40 transition-colors">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-md bg-teal-tint text-teal">
                <item.icon className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium text-ink">{item.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
