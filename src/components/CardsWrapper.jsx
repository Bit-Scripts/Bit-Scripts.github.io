import { useState } from "react";
import { flushSync } from "react-dom";
import { useTranslation } from "react-i18next";
import Card from "./Card";
import { cardsData } from "../../data/cardsData";
import { withViewTransition } from "../../utils/helpers";

const countByAuthor = cardsData.reduce(
  (counts, { author }) => counts.set(author, (counts.get(author) ?? 0) + 1),
  new Map(),
);
const authors = [...countByAuthor].sort((a, b) => b[1] - a[1]);

function CardsWrapper() {
  const { t } = useTranslation();
  const [author, setAuthor] = useState(null);

  const selectAuthor = (name) => {
    if (name === author) return;
    withViewTransition(() => flushSync(() => setAuthor(name)));
  };

  const filters = [[null, cardsData.length], ...authors];
  const cards = author
    ? cardsData.filter((card) => card.author === author)
    : cardsData;

  return (
    <>
      <div
        role="group"
        aria-label={t("filter")}
        className="mb-8 flex flex-wrap gap-x-4 border-b border-white/10 sm:gap-x-6"
      >
        {filters.map(([name, count]) => {
          const active = author === name;
          return (
            <button
              key={name ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => selectAuthor(name)}
              className={`relative -mb-px py-3 text-sm transition-colors ${
                active
                  ? "text-neutral-100"
                  : "text-neutral-400 hover:text-neutral-100"
              }`}
            >
              {name ?? t("all")}{" "}
              <span className="tabular-nums text-neutral-400">{count}</span>
              {active && (
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                  style={{ viewTransitionName: "filter-line" }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
        {cards.map((card) => (
          <Card
            title={card.title}
            imgName={card.imageCover}
            key={card.project}
            translationKey={card.project}
            transitionName={`card-${card.project}`}
            demoUrl={card.demo}
            author={card.author}
            githubProjectUrl={card.github}
          />
        ))}
      </div>
    </>
  );
}

export default CardsWrapper;
