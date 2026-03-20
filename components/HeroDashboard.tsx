"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import {
  LayoutDashboard,
  PieChart,
  Users,
  Settings,
  Sparkles,
  Layers,
  ChevronDown,
  Lock,
  Type,
  Palette,
  Component,
  LayoutGrid,
  Library,
} from "lucide-react";

function State1() {
  return (
    <div className="flex flex-col h-full">
      {/* Browser Chrome */}
      <div className="flex items-center gap-2 px-4 py-2 bg-[#FDFDFD] border-b border-gray-200/60 rounded-t-2xl">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-white rounded-md px-4 py-1 text-[10px] text-[#86868b] border border-gray-200/60 flex items-center gap-1.5">
            <Lock className="w-2.5 h-2.5" />
            app.clearcraft.studio
          </div>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <div className="hidden md:flex flex-col w-48 bg-[#fafafa] border-r border-gray-200/60 p-3 gap-1">
          <div className="flex items-center gap-2 px-2 py-1.5 mb-2">
            <div className="w-6 h-6 rounded-md bg-[#294270] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-semibold text-[#1E396A]">Client Portal</span>
          </div>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-white shadow-sm text-xs font-medium text-[#1E396A]">
            <LayoutDashboard className="w-3.5 h-3.5" />
            Dashboard
          </a>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[#86868b] hover:bg-white/50 transition-colors">
            <PieChart className="w-3.5 h-3.5" />
            Analytics
          </a>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[#86868b] hover:bg-white/50 transition-colors">
            <Layers className="w-3.5 h-3.5" />
            Projects
          </a>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[#86868b] hover:bg-white/50 transition-colors">
            <Settings className="w-3.5 h-3.5" />
            Settings
          </a>
          <div className="mt-auto p-2 rounded-lg bg-gradient-to-br from-[#294270]/10 to-[#294270]/5 border border-[#294270]/20">
            <p className="text-[10px] font-semibold text-[#294270]">Growth Plan</p>
            <p className="text-[9px] text-[#86868b] mt-0.5">Your digital systems at a glance</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#1E396A]">Site Performance</h2>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-gray-200/60 text-[10px] text-[#86868b] shadow-sm">
                Last 30 Days
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-[#1E396A] text-white text-[10px] shadow-sm">
                Export Report
              </button>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="p-3 rounded-xl bg-white border border-gray-200/60 shadow-sm">
              <p className="text-[10px] text-[#86868b] mb-1">Site Visitors</p>
              <p className="text-xl font-semibold text-[#1E396A]">
                <span className="count-up" data-value="3.2" data-prefix="" data-suffix="k">0k</span>
              </p>
              <p className="text-[10px] text-green-600 mt-1">+18%</p>
            </div>
            <div className="p-3 rounded-xl bg-white border border-gray-200/60 shadow-sm">
              <p className="text-[10px] text-[#86868b] mb-1">Leads Generated</p>
              <p className="text-xl font-semibold text-[#1E396A]">
                <span className="count-up" data-value="84" data-prefix="" data-suffix="">0</span>
              </p>
              <p className="text-[10px] text-green-600 mt-1">+12%</p>
            </div>
            <div className="p-3 rounded-xl bg-white border border-gray-200/60 shadow-sm">
              <p className="text-[10px] text-[#86868b] mb-1">Page Speed</p>
              <p className="text-xl font-semibold text-[#1E396A]">
                <span className="count-up" data-value="98" data-prefix="" data-suffix="">0</span>
              </p>
              <p className="text-[10px] text-green-600 mt-1">+3%</p>
            </div>
          </div>

          {/* Chart */}
          <div className="p-4 rounded-xl bg-white border border-gray-200/60 shadow-sm">
            <div className="flex items-end gap-2 h-32">
              {[30, 50, 40, 70, 60, 90, 75, 85].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-[#294270] to-[#455D8A] anim-chart-bar-new"
                  style={{
                    "--h": `${h}%`,
                    animationDelay: `${i * 0.1}s`,
                  } as React.CSSProperties}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function State2() {
  return (
    <div className="flex flex-col h-full">
      {/* Browser Chrome */}
      <div className="flex items-center gap-2 px-4 py-2 bg-[#FDFDFD] border-b border-gray-200/60 rounded-t-2xl">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-white rounded-md px-4 py-1 text-[10px] text-[#86868b] border border-gray-200/60 flex items-center gap-1.5">
            <Lock className="w-2.5 h-2.5" />
            system.clearcraft.studio
          </div>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <div className="hidden md:flex flex-col w-48 bg-[#fafafa] border-r border-gray-200/60 p-3 gap-1">
          <div className="flex items-center gap-2 px-2 py-1.5 mb-2">
            <div className="w-6 h-6 rounded-md bg-[#1E396A] flex items-center justify-center">
              <Layers className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xs font-semibold text-[#1E396A]">Brand Kit</span>
          </div>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[#86868b] hover:bg-white/50 transition-colors">
            <LayoutGrid className="w-3.5 h-3.5" />
            Overview
          </a>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-white shadow-sm text-xs font-medium text-[#1E396A]">
            <Type className="w-3.5 h-3.5" />
            Typography
          </a>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[#86868b] hover:bg-white/50 transition-colors">
            <Palette className="w-3.5 h-3.5" />
            Colors
          </a>
          <a className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[#86868b] hover:bg-white/50 transition-colors">
            <Component className="w-3.5 h-3.5" />
            Components
          </a>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#1E396A]">Brand Assets</h2>
            <p className="text-[11px] text-[#86868b] mt-1">Client brand deliverables v1.0</p>
          </div>

          {/* 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            {/* Display Font Card */}
            <div className="p-5 rounded-xl bg-white border border-gray-200/60 shadow-sm">
              <p className="text-[10px] text-[#86868b] mb-3 flex items-center gap-1.5">
                <Library className="w-3 h-3" />
                Display Font
              </p>
              <p className="text-5xl font-display font-bold text-[#1E396A] mb-3 leading-none">Aa</p>
              <p className="text-xs text-[#86868b]">Space Grotesk, 3 Styles</p>
            </div>
            {/* Brand Palette Card */}
            <div className="p-5 rounded-xl bg-white border border-gray-200/60 shadow-sm">
              <p className="text-[10px] text-[#86868b] mb-3 flex items-center gap-1.5">
                <Palette className="w-3 h-3" />
                Brand Palette
              </p>
              <div className="flex gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#294270] ring-2 ring-[#294270]/20" />
                <div className="w-10 h-10 rounded-full bg-[#1E396A] ring-2 ring-[#1E396A]/20" />
                <div className="w-10 h-10 rounded-full bg-[#FDFDFD] ring-2 ring-gray-200" />
              </div>
              <p className="text-xs text-[#86868b]">#294270 &middot; #1E396A &middot; #FDFDFD</p>
            </div>
          </div>

          {/* Button Components Row */}
          <div className="p-4 rounded-xl bg-white border border-gray-200/60 shadow-sm">
            <p className="text-[10px] text-[#86868b] mb-3">Button Components</p>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 rounded-lg bg-[#1E396A] text-white text-xs font-medium shadow-sm">
                Primary Action
              </button>
              <button className="px-4 py-2 rounded-lg bg-white text-[#1E396A] text-xs font-medium border border-gray-300 shadow-sm">
                Secondary
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroDashboard() {
  const flipperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [swapped, setSwapped] = useState(false);
  const rafRef = useRef<number>(0);
  const countUpRafRef = useRef<number>(0);

  const runCountUp = useCallback(() => {
    if (countUpRafRef.current) {
      cancelAnimationFrame(countUpRafRef.current);
    }

    const duration = 1200;
    const startTime = performance.now();

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      const elements = document.querySelectorAll(".count-up");
      elements.forEach((el) => {
        const target = parseFloat(el.getAttribute("data-value") || "0");
        const prefix = el.getAttribute("data-prefix") || "";
        const suffix = el.getAttribute("data-suffix") || "";
        const current = target * easedProgress;

        // Format: if target has decimal, show one decimal place
        const formatted = target % 1 !== 0
          ? current.toFixed(1)
          : Math.round(current).toString();

        el.textContent = `${prefix}${formatted}${suffix}`;
      });

      if (progress < 1) {
        countUpRafRef.current = requestAnimationFrame(tick);
      }
    };

    countUpRafRef.current = requestAnimationFrame(tick);
  }, []);

  const handleScroll = useCallback(() => {
    const track = document.getElementById("hero-scroll-track");
    const titleGroup = document.getElementById("hero-title-group");
    const flipper = flipperRef.current;

    if (!track || !flipper) return;

    const rect = track.getBoundingClientRect();
    const trackHeight = rect.height - window.innerHeight;
    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / trackHeight));

    // Rotate the flipper
    const rotation = progress * 180;
    flipper.style.transform = `rotateX(${rotation}deg)`;

    // Fade/blur the title group
    if (titleGroup) {
      const fadeProgress = Math.min(progress * 3, 1); // Fade out in first 33%
      const opacity = 1 - fadeProgress;
      const translateY = fadeProgress * -30;
      const blur = fadeProgress * 10;
      titleGroup.style.opacity = String(opacity);
      titleGroup.style.transform = `translateY(${translateY}px)`;
      titleGroup.style.filter = `blur(${blur}px)`;
    }

    // Swap content at 0.5
    const shouldSwap = progress > 0.5;
    if (shouldSwap !== swapped) {
      setSwapped(shouldSwap);
      // Trigger count-up for state 1 when it becomes visible
      if (!shouldSwap) {
        setTimeout(runCountUp, 50);
      }
    }
  }, [swapped, runCountUp]);

  useEffect(() => {
    // Initial count-up for state 1
    setTimeout(runCountUp, 500);

    const onScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once on mount
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (countUpRafRef.current) cancelAnimationFrame(countUpRafRef.current);
    };
  }, [handleScroll, runCountUp]);

  return (
    <div
      className="relative z-10 w-full max-w-4xl mx-auto px-4 anim-dashboard-entry"
      style={{ perspective: "2500px" }}
    >
      <div
        ref={flipperRef}
        className="relative w-full"
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/* Front face (State 1) */}
        <div
          ref={contentRef}
          className="relative rounded-2xl border border-gray-200/60 bg-white/40 backdrop-blur-xl shadow-2xl overflow-hidden ring-1 ring-black/5"
          style={{
            backfaceVisibility: "hidden",
            display: swapped ? "none" : "block",
            minHeight: "400px",
          }}
        >
          <State1 />
        </div>

        {/* Back face (State 2) */}
        <div
          className="relative rounded-2xl border border-gray-200/60 bg-white/40 backdrop-blur-xl shadow-2xl overflow-hidden ring-1 ring-black/5"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateX(180deg)",
            display: swapped ? "block" : "none",
            minHeight: "400px",
          }}
        >
          <State2 />
        </div>
      </div>
    </div>
  );
}
