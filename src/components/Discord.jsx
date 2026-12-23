import useDiscordInfo from "../../hooks/useDiscordInfo";
import { GUILDID, DISCORDINVITECODE } from "../../config/globals";
import { useTranslation } from "react-i18next";

const MAX_AVATARS = 5;

function DiscordWidget() {
  const { t } = useTranslation();
  const { infos } = useDiscordInfo(GUILDID);

  const membersOnline = infos?.members ?? [];

  return (
    <a
      href={`https://discord.com/invite/${DISCORDINVITECODE}`}
      className="group inline-flex items-center gap-3"
    >
      {membersOnline.length > 0 && (
        <span className="flex items-center -space-x-2">
          {membersOnline.slice(0, MAX_AVATARS).map((member) => (
            <img
              key={member.id}
              src={member.avatar_url}
              alt=""
              className="h-8 w-8 rounded-full border-2 border-neutral-950 bg-neutral-800 object-cover"
            />
          ))}
        </span>
      )}
      <span className="text-neutral-300 underline decoration-white/25 underline-offset-4 transition-colors group-hover:text-accent group-hover:decoration-accent">
        {infos ? t("online", { count: infos.presence_count }) : t("discord")}
      </span>
    </a>
  );
}

export default DiscordWidget;
