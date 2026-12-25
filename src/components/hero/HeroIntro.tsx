import TextGenerateEffect from "./TextGenerateEffect";
import { useSiteLang } from "./useSiteLang";

/** 首页 Hero 主副标题：支持中英文切换后的逐段入场动画 */
export default function HeroIntro() {
  const { lang, t } = useSiteLang();

  return (
    <div key={lang} className="mb-9 md:mb-11">
      <TextGenerateEffect
        text={t.tagline}
        className="mb-4 block text-2xl font-semibold leading-snug tracking-tight text-gray-900 dark:text-white sm:text-3xl lg:text-[2.4rem]"
      />
      <TextGenerateEffect
        text={t.subtitle}
        className="mx-auto block max-w-xl text-base font-light leading-relaxed text-gray-500 dark:text-gray-400 sm:text-lg lg:mx-0"
        delay={0.16}
        stagger={0.035}
      />
    </div>
  );
}
