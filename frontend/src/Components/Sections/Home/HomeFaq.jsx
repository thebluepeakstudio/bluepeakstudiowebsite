import { useState } from "react";
import { FAQ_ITEMS } from "../../../data/faq";
import { MaterialIcon, SectionMeta, SiteContainer } from "../../public/SiteShell";

const CATEGORIES = [
  { id: "general", label: "General" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "process", label: "Process" },
];

export default function HomeFaq() {
  const [cat, setCat] = useState("general");
  const [openIndex, setOpenIndex] = useState(-1);

  const visible = FAQ_ITEMS.filter((item) => item.groups.includes(cat));

  return (
    <section id="faq" className="border-b border-outline-subtle bg-obsidian py-section-md md:py-section-lg">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <SectionMeta index="005" label="FAQ & NEXT STEPS" />
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-md text-center">
          <h2 className="text-balance font-display text-display-lg-mobile uppercase text-ink-primary md:text-display-lg">
            Frequently asked questions
          </h2>
          <p className="font-body text-body-md text-pretty text-ink-secondary">
            Common questions about working with BluePeak Studio
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-sm" role="tablist">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => {
                  setCat(c.id);
                  setOpenIndex(-1);
                }}
                className={`rounded-full px-gutter-lg py-2 font-body text-body-sm font-medium transition-colors duration-state-change ${
                  cat === c.id
                    ? "bg-ink-primary text-pill-ink"
                    : "border border-outline-subtle bg-obsidian-card text-ink-secondary hover:border-violet-accent hover:text-ink-primary"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-sm">
          {visible.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className={`faq-item overflow-hidden rounded-card border ${open ? "is-open" : ""}`}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  className="faq-trigger flex w-full items-center justify-between gap-gutter-md px-card-pad py-gutter-lg text-left"
                >
                  <span className="font-body text-body-lg font-medium">{item.q}</span>
                  <span className="faq-icon-box flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                    <MaterialIcon name="add" className="text-[20px]" />
                  </span>
                </button>
                <div className="faq-panel-wrap">
                  <div className="faq-panel-inner">
                    <div className="px-card-pad pb-gutter-lg">
                      <p className="faq-answer-text font-body text-body-md text-pretty">{item.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SiteContainer>
    </section>
  );
}
