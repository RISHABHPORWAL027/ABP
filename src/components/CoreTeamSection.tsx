"use client";

import React from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

export const CoreTeamSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-6 md:px-12 max-w-[1380px] mx-auto border-t border-white/10">
      <ScrollReveal direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14 border-b border-white/10 pb-8">
          <div>
            <span className="text-[#FF0043] font-space text-xs sm:text-sm font-extrabold tracking-[2px] uppercase block mb-3">
              THE PEOPLE BEHIND THE PLAY
            </span>
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[56px] 2xl:text-7xl tracking-[0px] leading-[1.1] text-white">
              Our core team <span className="text-[#FF0043]">.</span>
            </h2>
          </div>
          <p className="text-white/80 max-w-md text-base sm:text-lg font-syne font-normal leading-relaxed tracking-[0px]">
            Strategists, creators, and music-first operators building campaigns that move culture.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={100}>
        <div className="relative group rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#09090b] shadow-2xl">
          {/* Subtle ambient glow behind frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,0,67,0.28) 0%, rgba(0,144,130,0.22) 50%, rgba(255,0,67,0.12) 100%)",
            }}
          />

          <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
            <img
              src="/abp-team.jpeg"
              alt="All By Play Core Team"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            {/* Editorial gradient vignette */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
            />

            {/* Bottom caption bar */}
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FF0043]/90 text-white font-space text-[10px] sm:text-xs font-extrabold tracking-[1.5px] uppercase mb-2">
                  ALL BY PLAY · CORE TEAM
                </span>
                <p className="text-white/90 font-syne text-sm sm:text-base max-w-xl">
                  The crew driving release rollouts, creator waves, and artist growth.
                </p>
              </div>
              <span className="text-white/60 font-space text-xs tracking-[2px] uppercase">
                EST. 2022
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

