// Portfolio — Issa Toure
// Based on folio template (MIT License) by Ayush Singh

import { Dispatch, SetStateAction } from "react";
import { MENULINKS } from "../../constants";
import { useRouter } from "next/router";

const MENU_FR: Record<string, string> = {
  Home: "Accueil",
  Works: "Projets",
  Skills: "Compétences",
  Timeline: "Parcours",
  Contact: "Contact",
};

const Menu = ({
  setmenuVisible,
}: {
  setmenuVisible: Dispatch<SetStateAction<boolean>>;
}) => {
  const { locale } = useRouter();

  return (
    <section
      className="menu fixed top-0 left-0 w-full h-full overflow-hidden invisible pointer-events-none flex items-center justify-center"
      style={{ visibility: "hidden" }}
    >
      <div className="flex-none overflow-hidden flex items-center justify-center">
        <div className="text-center opacity-0 overflow-y-auto flex flex-none justify-center items-center max-h-screen">
          <ul className="list-none py-4 px-0 m-0 block max-h-screen" role="menu">
            {MENULINKS.map((el) => (
              <li className="p-0 m-6 text-2xl block" key={el.name} role="menuitem">
                <a
                  className="link relative inline font-bold text-5xl duration-300 hover:no-underline"
                  href={`#${el.ref}`}
                  onClick={setmenuVisible.bind(null, false)}
                >
                  {locale === "fr" ? MENU_FR[el.name] ?? el.name : el.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Menu;
