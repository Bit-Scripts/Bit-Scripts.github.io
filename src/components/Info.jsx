import { useTranslation } from "react-i18next";
import DiscordWidget from "./Discord";

function Info() {
  const { t } = useTranslation();
  return (
    <div className="pb-10 pt-12 sm:pb-14 sm:pt-20">
      <h1 className="max-w-[18ch] text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-100 sm:text-5xl">
        {t("intro")}
      </h1>
      <div className="mt-6 flex min-h-8 items-center">
        <DiscordWidget />
      </div>
    </div>
  );
}

export default Info;
