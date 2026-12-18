import { Reveal } from "@/components/Reveal";
import { IconBook } from "@/components/icons";

const publications = [
  {
    title: "Edge-Aware Dueling Double Deep Q Network for C-V2X Resource Allocation",
    venue: "IEEE Communications Letters",
    year: "2026",
    status: "Published",
  },
  {
    title: "Scalable Resource Allocation Using Graph Learning in 6G for Reliable V2X Communication",
    venue: "IEEE Networking Letters",
    year: "2026",
    status: "Under revision",
  },
];

const statusStyles: Record<string, string> = {
  Published: "bg-teal-tint text-teal",
  "Under revision": "bg-gold-tint text-gold",
};

export function Publications() {
  return (
    <section
      id="publications"
      className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28 border-t border-line"
    >
      <Reveal>
        <p className="eyebrow mb-3">publications.bib</p>
      </Reveal>

      <Reveal delay={60}>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
          Publications
        </h2>
      </Reveal>

      <Reveal delay={100}>
        <p className="text-ink-soft mb-12 max-w-2xl">
          How can vehicles share a radio channel and still deliver messages on time? These papers explore that question using graph learning and network simulations.
        </p>
      </Reveal>

      <div className="relative">
        <div
          className="absolute left-[19px] top-2 bottom-2 w-px bg-line"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {publications.map((pub, i) => (
            <Reveal key={pub.title} delay={140 + i * 100}>
              <div className="relative flex gap-6">
                <div className="relative z-10 flex-none">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-line-strong bg-surface">
                    <IconBook className="w-4 h-4 text-teal" />
                  </span>
                </div>

                <div className="flex-1 rounded-xl border border-line bg-surface p-6 hover:border-teal/40 transition-colors">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display font-semibold text-ink leading-snug">
                        {pub.title}
                      </h3>

                      <p className="text-sm text-ink-soft mt-1.5">
                        {pub.venue} &middot; {pub.year}
                      </p>
                    </div>

                    <span
                      className={`flex-none w-fit rounded-full px-3 py-1 font-mono text-xs font-medium ${
                        statusStyles[pub.status]
                      }`}
                    >
                      {pub.status}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
