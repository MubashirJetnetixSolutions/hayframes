"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Maximize2 } from "lucide-react";
import { PERFORMANCE_DATA } from "@/data/heyFramesData";

type Timeframe = keyof typeof PERFORMANCE_DATA;

function catmullRomValue(points: number[], t: number): number {
  const n = points.length - 1;
  const scaled = Math.max(0, Math.min(n, t * n));
  const i = Math.floor(scaled);
  const f = scaled - i;

  const p0 = points[Math.max(0, i - 1)];
  const p1 = points[i];
  const p2 = points[Math.min(n, i + 1)];
  const p3 = points[Math.min(n, i + 2)];

  const f2 = f * f;
  const f3 = f2 * f;

  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * f +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * f2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * f3)
  );
}

export function PerformanceChartCard() {
  const [timeframe, setTimeframe] = useState<Timeframe>("Today");
  const [expanded, setExpanded] = useState(false);

  const data = PERFORMANCE_DATA[timeframe];
  const [windowStart, setWindowStart] = useState<number>(0.58);
  const windowWidth = 0.31;

  const barCount = 92;
  const svgW = 740;
  const svgH = 225;
  const baselineY = 208;
  const padX = 10;
  const usableW = svgW - padX * 2;

  const { bars, pathA, pathB, peakPoint } = useMemo(() => {
    const generatedBars: { x: number; topY: number; isHighlight: boolean }[] = [];
    const ptsA: [number, number][] = [];
    const ptsB: [number, number][] = [];

    let bestPeak = { x: svgW * 0.72, y: 70 };
    let minPeakY = Infinity;

    for (let i = 0; i < barCount; i++) {
      const ratio = i / (barCount - 1);
      const x = padX + ratio * usableW;
      const valA = Math.max(8, Math.min(115, catmullRomValue(data.seriesA, ratio)));
      const valB = Math.max(8, Math.min(115, catmullRomValue(data.seriesB, ratio)));

      const topYA = baselineY - (valA / 120) * 165;
      const topYB = baselineY - (valB / 120) * 165;

      const isHighlight = ratio >= windowStart && ratio <= windowStart + windowWidth;
      generatedBars.push({ x, topY: topYA, isHighlight });
      ptsA.push([x, topYA]);
      ptsB.push([x, topYB]);

      if (isHighlight && topYA < minPeakY) {
        minPeakY = topYA;
        bestPeak = { x, y: topYA };
      }
    }

    const toPath = (pts: [number, number][]) =>
      pts.map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

    return {
      bars: generatedBars,
      pathA: toPath(ptsA),
      pathB: toPath(ptsB),
      peakPoint: bestPeak,
    };
  }, [data, usableW, windowStart]);

  const handleMonthClick = (idx: number) => {
    const ratio = idx / Math.max(1, data.months.length - 1);
    const clamped = Math.max(0.04, Math.min(1 - windowWidth - 0.04, ratio - windowWidth / 2));
    setWindowStart(clamped);
  };

  return (
    <section className="hf-card rounded-[28px] p-5 sm:p-7">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#141417] sm:text-[22px] dark:text-white">
            Order Quantity Trend
          </h2>
          <p className="mt-0.5 text-[13px] text-[#8b8b95]">
            Track active order quantity and frame output rise
          </p>

          {/* Legend */}
          <div className="mt-3.5 flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-[#2c2c34] dark:text-zinc-300">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[4px] bg-[#B6B9FF]" />
              Series 1
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[4px] bg-[#EE9EB9]" />
              Series 2
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center rounded-full bg-[#F4F4F7] p-1 dark:bg-white/[0.06]">
            {(["Today", "Week", "Month"] as Timeframe[]).map((tf) => {
              const active = timeframe === tf;
              return (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all sm:px-5 ${
                    active
                      ? "hf-pill-active"
                      : "text-[#3a3a42] hover:text-[#141417] dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  {tf}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            title="Toggle chart height"
            aria-label="Toggle chart height"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.05] bg-[#F8F8FA] text-[#141417] transition hover:bg-[#EFEFF4] dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/10"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Chart Area */}
      <div className={`relative mt-4 w-full transition-all duration-300 ${expanded ? "h-[280px]" : "h-[225px]"}`}>
        {/* Floating Pink Tooltip Pill */}
        <div
          style={{
            left: `${Math.min(72, Math.max(18, (peakPoint.x / svgW) * 100))}%`,
          }}
          className="pointer-events-none absolute top-1 z-10 -translate-x-1/2 rounded-[20px] border border-white/80 bg-gradient-to-br from-[#FFF2F6] via-[#FFDDE9] to-[#FFC2D7] px-5 py-3 text-center shadow-[0_14px_34px_rgba(235,140,174,0.34)] transition-all duration-300 dark:border-pink-300/20 dark:from-[#402331] dark:via-[#361c29] dark:to-[#2b1520]"
        >
          <p className="text-[28px] font-normal leading-none tracking-[-0.03em] text-[#141417] sm:text-[31px] dark:text-white">
            {data.growth}
          </p>
          <p className="mt-1.5 whitespace-nowrap text-[11px] font-medium text-[#4a3c43] dark:text-pink-100/80">
            {data.tooltipLabel}
          </p>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          aria-label="Hey Frames performance chart"
        >
          {/* Spectrum Hairline Bars */}
          {bars.map((bar, idx) => (
            <line
              key={idx}
              x1={bar.x}
              y1={baselineY}
              x2={bar.x}
              y2={bar.topY}
              stroke={bar.isHighlight ? "#EAA0B9" : "#A2A5F0"}
              strokeOpacity={bar.isHighlight ? 0.72 : 0.62}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          ))}

          {/* Smooth Wave Lines */}
          <path
            d={pathA}
            fill="none"
            stroke="#8B8EE8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d={pathB}
            fill="none"
            stroke="#E799B3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Highlight Peak Dot */}
          <circle
            cx={peakPoint.x}
            cy={peakPoint.y}
            r="5"
            fill="#E98EAD"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
        </svg>
      </div>

      {/* Bottom Interactive Range Slider Track + Month Labels */}
      <div className="mt-1">
        <div className="relative h-3.5 w-full rounded-full bg-[#F1F1F5] dark:bg-white/[0.07]">
          <div
            style={{
              left: `${windowStart * 100}%`,
              width: `${windowWidth * 100}%`,
            }}
            className="hf-pill-active absolute top-0 flex h-3.5 items-center justify-between rounded-full px-1.5 transition-all duration-300"
          >
            <span className="h-2 w-[1.5px] rounded-full bg-white/75 dark:bg-black/60" />
            <span className="h-2 w-[1.5px] rounded-full bg-white/75 dark:bg-black/60" />
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between px-1">
          {data.months.map((m, idx) => (
            <button
              key={m}
              type="button"
              onClick={() => handleMonthClick(idx)}
              className="text-[12px] font-medium text-[#3b3b44] transition hover:text-[#141417] dark:text-zinc-400 dark:hover:text-white"
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Quick link footer on expand */}
      {expanded && (
        <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 text-xs text-[#8b8b95] dark:border-white/10">
          <span>Showing combined custom framing throughput across active workshop lines</span>
          <Link href="/orders" className="font-medium text-[#141417] underline-offset-4 hover:underline dark:text-white">
            Inspect all orders →
          </Link>
        </div>
      )}
    </section>
  );
}
