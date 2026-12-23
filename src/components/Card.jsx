import { useTranslation } from "react-i18next";
import { BASE_IMG_PATH, DEFAULT_IMG_COVER } from "../../config/globals";
import GithubInfo from "./GithubInfo";

function Card({
  imgName = DEFAULT_IMG_COVER,
  title = "No name",
  translationKey,
  transitionName,
  demoUrl,
  author,
  githubProjectUrl,
}) {
  const { t } = useTranslation();

  const link =
    "relative z-10 -m-1 p-1 text-neutral-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

  return (
    <article
      style={{ viewTransitionName: transitionName }}
      className="group relative grid grid-cols-[7.5rem_minmax(0,1fr)] items-start gap-x-4 sm:flex sm:flex-col sm:items-stretch"
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-neutral-900 after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-white/10 sm:rounded-lg">
        <img
          src={`${BASE_IMG_PATH}${imgName}`}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col sm:mt-4">
        <h2 className="line-clamp-2 text-balance font-semibold leading-snug text-neutral-100 sm:text-lg">
          {/* Le lien du titre couvre toute la carte */}
          <a
            href={demoUrl || githubProjectUrl}
            className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
          >
            {title}
          </a>
        </h2>

        <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-neutral-400 sm:mt-1.5 sm:text-[0.9375rem]">
          {t(`app.card:${translationKey}.description`)}
        </p>

        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm sm:mt-3">
          <GithubInfo author={author} githubProjectUrl={githubProjectUrl} />
          <div className="flex gap-4">
            {demoUrl && (
              <a className={link} href={demoUrl}>
                {t("demo")}
              </a>
            )}
            {githubProjectUrl && (
              <a className={link} href={githubProjectUrl}>
                {t("code")}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default Card;
