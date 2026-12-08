"use client";

import React from "react";
import { cn } from "@/lib/utils";

// Individual step item interface
export interface HowItWorksStep {
  num?: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
  benefits?: string[];
  color?: "orange" | "blue" | "purple" | "red";
}

// Main component props
export interface HowItWorksProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  steps?: HowItWorksStep[];
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  showStepNumbers?: boolean;
  baseText?: string;
  revealText?: string;
}

interface StepTheme {
  headerBg: string;
  headerText: string;
  accentColor: string;
  tag: string;
}

const STEP_THEMES: StepTheme[] = [
  {
    headerBg: "bg-[#FF0043]",
    headerText: "text-black",
    accentColor: "#FF0043",
    tag: "PHASE 01 / BRIEF",
  },
  {
    headerBg: "bg-[#ffe600]",
    headerText: "text-black",
    accentColor: "#ffe600",
    tag: "PHASE 02 / STRATEGY",
  },
  {
    headerBg: "bg-[#009082]",
    headerText: "text-white",
    accentColor: "#009082",
    tag: "PHASE 03 / EXECUTION",
  },
];

interface StepCardProps {
  step: HowItWorksStep;
  index: number;
  theme: StepTheme;
}

const StepCard: React.FC<StepCardProps> = ({ step, index, theme }) => {
  const stepNum = step.num || `0${index + 1}`;

  return (
    <div className="group relative w-full h-full rounded-2xl overflow-hidden border border-black/15 bg-white shadow-xl transition-all duration-300 hover:border-black/30 hover:-translate-y-1 flex flex-col">
      {/* Signature Top Header Bar matching Services Page */}
      <div
        className={cn(
          "w-full px-5 py-3 flex items-center justify-between border-b border-black/15",
          theme.headerBg,
          theme.headerText
        )}
      >
        <span className="font-mono font-black text-xs sm:text-sm tracking-wider uppercase">
          {theme.tag}
        </span>
        <span className="font-mono font-black text-xs sm:text-sm tracking-widest uppercase">
          {stepNum}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 md:p-8 flex flex-col flex-1">
        {/* Step Number */}
        <div
          className="font-sans font-black text-4xl sm:text-5xl tracking-tight mb-4 select-none"
          style={{ color: theme.accentColor }}
        >
          {stepNum}
        </div>

        {/* Step Title */}
        <h3 className="font-playfair font-bold text-2xl sm:text-3xl text-[#000000] tracking-tight mb-3 leading-snug">
          {step.title}
        </h3>

        {/* Step Description */}
        <p className="font-syne font-normal text-sm sm:text-base text-black/75 leading-relaxed mb-6">
          {step.description}
        </p>

        {/* Benefits Checklist */}
        {step.benefits && step.benefits.length > 0 && (
          <ul className="mt-auto pt-5 border-t border-black/10 space-y-3">
            {step.benefits.map((benefit, bIdx) => (
              <li
                key={bIdx}
                className="flex items-start gap-3 text-xs sm:text-sm font-syne font-medium text-black/85"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0 mt-1.5 transition-transform duration-300 group-hover:scale-125"
                  style={{ backgroundColor: theme.accentColor }}
                />
                <span className="leading-snug">{benefit}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

/**
 * "How We Work" section styled to match the Services page editorial design
 */
export const HowItWorks: React.FC<HowItWorksProps> = ({
  className,
  steps,
  title,
  subtitle,
  ...props
}) => {
  const defaultStepsData: HowItWorksStep[] = [
    {
      num: "01",
      title: "Share the brief",
      description:
        "Tell us about the music, the goals, the timeline, and what kind of support you need.",
      benefits: [
        "Smart campaign understanding",
        "Clear goal alignment",
        "Fast response timeframe",
      ],
    },
    {
      num: "02",
      title: "We shape the plan",
      description:
        "We map out the right mix of services, content, and campaign direction based on the project.",
      benefits: [
        "Tailored release strategy",
        "Multi-channel roadmap",
        "Transparent timeline & costs",
      ],
    },
    {
      num: "03",
      title: "We execute and refine",
      description:
        "We track what's happening, share the insights, and keep adjusting where needed.",
      benefits: [
        "Real-time performance tracking",
        "Direct communication",
        "Ongoing optimization",
      ],
    },
  ];

  const stepsData = steps || defaultStepsData;

  return (
    <section
      id="how-it-works"
      className={cn(
        "w-full bg-[#F5F4EE] text-[#000000] py-20 md:py-28 lg:py-32 font-sans relative overflow-hidden border-t border-black/10",
        className
      )}
      {...props}
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-black/[0.06] border border-black/15 mb-5">
            <span className="font-space font-extrabold text-xs sm:text-sm tracking-[2px] uppercase text-black/90">
              HOW WE WORK
            </span>
          </div>

          {title !== undefined ? (
            typeof title === "string" ? (
              <h2 className="font-playfair font-bold text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[56px] 2xl:text-7xl tracking-[0px] leading-[1.1] md:leading-[1.08] lg:leading-[1.06] xl:leading-[1.05] text-[#000000] mb-5">
                {title}
              </h2>
            ) : (
              title
            )
          ) : (
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[56px] 2xl:text-7xl tracking-[0px] leading-[1.1] md:leading-[1.08] lg:leading-[1.06] xl:leading-[1.05] text-[#000000] mb-5">
              A simple way to work together.
            </h2>
          )}

          {subtitle !== undefined ? (
            typeof subtitle === "string" ? (
              <p className="font-syne font-normal text-base sm:text-lg md:text-xl text-black/75 leading-relaxed max-w-2xl mx-auto tracking-[0px]">
                {subtitle}
              </p>
            ) : (
              subtitle
            )
          ) : (
            <p className="font-syne font-normal text-base sm:text-lg md:text-xl text-black/75 leading-relaxed max-w-2xl mx-auto tracking-[0px]">
              Clear inputs, a tailored rollout plan, and execution that keeps refining as the music travels.
            </p>
          )}
        </div>

        {/* Clean 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {stepsData.map((step, idx) => {
            const theme = STEP_THEMES[idx % STEP_THEMES.length];

            return (
              <StepCard
                key={idx}
                step={step}
                index={idx}
                theme={theme}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
