import React, { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from '@/config/site';

/** 数字滚动动画：从 0 平滑增长到目标值，进入视口后触发一次 */
function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);
  const nodeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active || !target || startedRef.current) return;
    const el = nodeRef.current;
    if (!el) return;

    const run = () => {
      startedRef.current = true;
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        setValue(target);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      run();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, active, duration]);

  return { value, nodeRef };
}

const StatItem: React.FC<{ item: any; index: number; loading: boolean; ready: boolean }> = ({
  item,
  index,
  loading,
  ready,
}) => {
  const target = typeof item.value === 'number' ? item.value : 0;
  const { value, nodeRef } = useCountUp(target, ready, 1300 + index * 120);
  const statKeys: Record<string, string> = {
    totalUsage: "statUsage",
    uniqueDevices: "statDevices",
    totalConnections: "statConnections",
    uniqueConnectionDevices: "statOnlineDevices",
  };
  const statSuffixKeys: Record<string, string> = {
    totalUsage: "statUsageSuffix",
    uniqueDevices: "statDevicesSuffix",
    totalConnections: "statConnectionsSuffix",
    uniqueConnectionDevices: "statOnlineDevicesSuffix",
  };

  const formatNumber = (num: number) => new Intl.NumberFormat("en-US").format(num);

  return (
    <div
      ref={nodeRef}
      className="admt-hover-lift p-4 sm:p-6 border border-gray-100 dark:border-gray-800 rounded-xl bg-white dark:bg-black"
    >
      <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
        {loading ? (
          <span>...</span>
        ) : (
          <>
            {formatNumber(value)}
            <span data-i18n-key={statSuffixKeys[item.key]}>{item.suffix}</span>
          </>
        )}
      </div>
      <div
        className="text-sm text-gray-500 dark:text-gray-400 font-medium"
        data-i18n-key={statKeys[item.key]}
      >
        {item.label}
      </div>
    </div>
  );
};

const StatsCounter: React.FC = () => {
  const [statsData, setStatsData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  const { stats } = SITE_CONFIG;

  useEffect(() => {
    let cancelled = false;
    const fetchStats = async () => {
      try {
        const response = await fetch(stats.apiUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Origin: SITE_CONFIG.url,
          },
        });
        const result = await response.json();
        if (!cancelled && result.success && result.data) {
          setStatsData(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
          setReady(true);
        }
      }
    };

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, [stats.apiUrl]);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-12 md:gap-16 text-center max-w-5xl mx-auto">
      {stats.items.map((item: any, index: number) => (
        <StatItem
          key={item.key || index}
          item={{ ...item, value: statsData[item.key] ?? item.value }}
          index={index}
          loading={loading}
          ready={ready}
        />
      ))}
    </div>
  );
};

export default StatsCounter;
