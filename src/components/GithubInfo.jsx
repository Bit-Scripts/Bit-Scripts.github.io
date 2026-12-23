import { useTranslation } from "react-i18next";
import { useGlobalContext } from "../../context/useGlobalContext";
import useProjectInfo from "../../hooks/useProjectInfo";
import { formatMonth } from "../../utils/helpers";

export function GithubInfo({ author, githubProjectUrl }) {
  const { i18n } = useTranslation();
  const { reposData } = useGlobalContext();
  const projectInfo = useProjectInfo(reposData, githubProjectUrl);

  const items = [
    author,
    projectInfo?.language,
    formatMonth(projectInfo?.pushed_at, i18n.resolvedLanguage),
  ].filter(Boolean);

  return <p className="text-neutral-400">{items.join(" · ")}</p>;
}

export default GithubInfo;
