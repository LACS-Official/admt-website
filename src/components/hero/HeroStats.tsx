import CountUp from "../reactbits/CountUp";
import { useSiteLang } from "./useSiteLang";

const STATS = [
  { value: 3, suffix: "", labelKey: "homeHeroStatPlatforms" as const },
  { value: 28, suffix: "", labelKey: "homeHeroStatScreenshots" as const },
  { value: 100, suffix: "%", labelKey: "homeHeroStatOpenSource" as const },
];

/** 首页 Hero 底部关键数据：进入视口后数字滚动（复用 React Bits CountUp） */
export default function HeroStats() {
  const { t } = useSiteLang();

  return (
    <div className="mx-auto mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-gray-200/80 pt-6 dark:border-gray-800 sm:gap-8 lg:mx-0">
      {STATS.map((item) => (
        <div key={item.labelKey} className="text-center lg:text-left">
          <div className="flex items-baseline justify-center gap-0.5 text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl lg:justify-start">
            <CountUp
              to={item.value}
              duration={1.4}
              className="tabular-nums"
              separator={item.value >= 1000 ? "," : ""}
            />
            {item.suffix && <span>{item.suffix}</span>}
          </div>
          <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
            {t[item.labelKey]}
          </div>
        </div>
      ))}
    </div>
  );
}
