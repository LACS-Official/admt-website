import TiltedCard from "../reactbits/TiltedCard";
import { useSiteLang } from "./useSiteLang";

/** 首页 Hero 主视觉：真实界面截图 + 3D 倾斜卡片（React Bits TiltedCard） */
export default function HeroShowcase() {
  const { t } = useSiteLang();

  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      {/* 背后柔光 */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.16),transparent_65%)] blur-2xl dark:bg-[radial-gradient(circle_at_50%_45%,rgba(96,165,250,0.2),transparent_65%)]" />

      <div className="relative rounded-[22px] border border-gray-200/80 bg-white/70 p-2 shadow-[0_24px_80px_-32px_rgba(17,24,39,0.35)] backdrop-blur-sm dark:border-gray-700/70 dark:bg-gray-900/60 dark:shadow-[0_24px_80px_-32px_rgba(0,0,0,0.8)]">
        <div className="relative aspect-[10/7] w-full rounded-[16px] bg-gray-100 dark:bg-gray-950">
          <TiltedCard
            imageSrc="/img/screenshots/home-overview.webp"
            altText={t.homeHeroShowcaseAlt}
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            scaleOnHover={1.025}
            rotateAmplitude={8}
            showMobileWarning={false}
            showTooltip={false}
            imageClassName="no-zoom"
          />
        </div>
      </div>

    </div>
  );
}
