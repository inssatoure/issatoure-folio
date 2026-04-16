// Portfolio — Issa Toure
// Based on folio template (MIT License) by Ayush Singh

import Image from "next/image";
import { useState } from "react";
import Menu from "@/components/common/menu";
import LanguageSwitcher from "@/components/common/lang-switcher";

const Header = () => {
  const [menuVisible, setmenuVisible] = useState(false);

  return (
    <header className="w-full fixed top-0 py-8 select-none z-50 bg-gradient-to-b from-gray-900 to-transparent">
      <div className="flex justify-between items-center section-container">
        <a href="#home" className="link">
          <Image
            src="/logo.svg"
            alt="Issa Toure"
            width={22}
            height={22}
          />
        </a>
        <div className="flex items-center gap-6">
          <LanguageSwitcher />
          <nav className={`outer-menu ${menuVisible ? "menu-visible" : ""}`}>
            <button
              className="hamburger w-6 h-6 flex items-center justify-center link relative"
              onClick={setmenuVisible.bind(null, !menuVisible)}
            >
              <div className="relative flex-none w-full bg-white duration-300 flex items-center justify-center"></div>
            </button>
            <Menu setmenuVisible={setmenuVisible} />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
