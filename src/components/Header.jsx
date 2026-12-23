import { FaGithub } from "react-icons/fa";
import LangageSwitcher from "./LangSwitcher";
import Logo from "./Logo";

function Header() {
  const iconLink =
    "-m-2 p-2 text-neutral-400 transition-colors hover:text-neutral-100";

  return (
    <header>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <a href="/" className="group flex min-w-0 items-center gap-3">
          <Logo className="w-8 shrink-0" />
          <span className="text-lg font-semibold tracking-tight text-neutral-100">
            Bit-Scripts
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-4 sm:gap-6">
          <LangageSwitcher />
          <a
            href="https://github.com/Bit-Scripts"
            className={iconLink}
            aria-label="GitHub"
          >
            <FaGithub size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
