// Portfolio — Issa Toure
// Based on folio template (MIT License) by Ayush Singh

import { EMAIL, MENULINKS, SOCIAL_LINKS } from "../../constants";
import Image from "next/image";
import Button, { ButtonTypes } from "./button";
import { useRouter } from "next/router";

const FOOTER_TEXT = {
  en: {
    connect: "Connect with me on social media.",
    cv: "Download CV",
    talk: "Let's Talk",
    credit: "Designed & Developed by Issa Toure",
  },
  fr: {
    connect: "Retrouvez-moi sur les réseaux sociaux.",
    cv: "Télécharger CV",
    talk: "Me contacter",
    credit: "Conçu & Développé par Issa Toure",
  },
};

const Footer = () => {
  const { locale } = useRouter();
  const t = FOOTER_TEXT[locale as keyof typeof FOOTER_TEXT] || FOOTER_TEXT.en;

  const renderSocialIcons = (): React.ReactNode => {
    return Object.keys(SOCIAL_LINKS).map((el: keyof typeof SOCIAL_LINKS) => (
      <a
        href={SOCIAL_LINKS[el]}
        key={el}
        className="link hover:opacity-80 duration-300 md:px-2 px-1"
        rel="noreferrer"
        target="_blank"
      >
        <Image src={`/social/${el}.svg`} alt={el} width={40} height={40} />
      </a>
    ));
  };

  const renderFooterContent = (): React.ReactNode => (
    <>
      <h1 className="font-medium text-3xl md:text-4xl text-center">
        {t.connect}
      </h1>
      <div className="flex mt-8">{renderSocialIcons()}</div>
      <div className="flex mt-8">
        <Button
          classes="mr-3"
          type={ButtonTypes.OUTLINE}
          name={t.cv}
          otherProps={{ target: "_blank", rel: "noreferrer" }}
          href={`mailto:${EMAIL}?subject=CV Request — Issa Toure`}
        />
        <Button
          classes="ml-3"
          type={ButtonTypes.WHITE}
          name={t.talk}
          href={`mailto:${EMAIL}`}
          otherProps={{ target: "_blank", rel: "noreferrer" }}
        />
      </div>
      <h2 className="text-center text-sm sm:text-base mt-8">
        {t.credit}
      </h2>
    </>
  );

  const { ref: footerRef } = MENULINKS[4];

  return (
    <footer
      className="w-full relative select-none bg-cover flex flex-col items-stretch"
      id={footerRef}
    >
      <img
        src="/footer-curve.svg"
        alt="Footer"
        className="w-full"
        loading="lazy"
        height={290}
        role="presentation"
        width={1440}
      />
      <div className="h-full w-full">
        <div className="section-container flex-col flex h-full justify-end z-10 items-center py-12">
          {renderFooterContent()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
