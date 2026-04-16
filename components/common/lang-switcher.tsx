import { useRouter } from "next/router";
import Link from "next/link";

const LanguageSwitcher = () => {
  const { locale, pathname, asPath, query } = useRouter();

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      <Link
        href={{ pathname, query }}
        as={asPath}
        locale="en"
        className={`px-2 py-1 rounded transition-all duration-200 ${
          locale === "en"
            ? "text-white bg-white/20"
            : "text-white/50 hover:text-white"
        }`}
      >
        EN
      </Link>
      <span className="text-white/30">|</span>
      <Link
        href={{ pathname, query }}
        as={asPath}
        locale="fr"
        className={`px-2 py-1 rounded transition-all duration-200 ${
          locale === "fr"
            ? "text-white bg-white/20"
            : "text-white/50 hover:text-white"
        }`}
      >
        FR
      </Link>
    </div>
  );
};

export default LanguageSwitcher;
