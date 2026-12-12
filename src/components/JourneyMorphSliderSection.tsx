"use client";

import React from "react";
import SteppedMorphSlider, { SteppedSlide } from "@/components/ui/stepped-morph-slider";

const journeySlides: SteppedSlide[] = [
  {
    title: "All By Play Founded",
    caption: "Founded in January 2023 by Dhaval Kothari to provide artists and labels with proper strategic resources.",
    image: "/events/180c51be-9c92-40d2-8d03-c536cff7af92.jpeg",
    palette: "dawn",
    seed: 4,
  },
  {
    title: "Strategy & Multi-Channel Rollouts",
    caption: "Expanding from release strategy into social media, Spotify growth, PR storytelling, and performance ads.",
    image: "/events/9d045948-70bb-4dfd-824a-f51cbcded43b.jpeg",
    palette: "alpine",
    seed: 12,
  },
  {
    title: "Your Data, Demystified",
    caption: "Granular campaign analytics, audience retention data, and predictive blueprints for future releases.",
    image: "/events/9d69beb6-af91-46bf-b4dd-ca8efb6d99bf.jpeg",
    palette: "dusk",
    seed: 23,
  },
  {
    title: "Across India's Music Landscape",
    caption: "Partnering with 50+ indie artists, labels, and festivals, turning release spikes into loyal listener communities.",
    image: "/events/b9f07892-1a26-4a59-b4a3-0ff740f9a47c.jpeg",
    palette: "mist",
    seed: 31,
  },
];

export const JourneyMorphSliderSection: React.FC = () => {
  return (
    <section
      id="journey-timeline"
      className="w-full bg-[#000000] text-white py-20 md:py-28 font-sans border-t border-white/10 relative overflow-hidden"
    >
      {/* Subtle Top Red Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(255,0,67,0.12),transparent_70%)] pointer-events-none blur-3xl" />

      {/* Header Block */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 relative z-10 mb-10 md:mb-14">
        <div className="max-w-3xl">

          <h2 className="font-playfair font-bold text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[56px] 2xl:text-7xl tracking-[0px] leading-[1.1] md:leading-[1.08] lg:leading-[1.06] xl:leading-[1.05] text-white mb-4">
            A Story Of Growth
          </h2>

          <p className="font-syne font-normal text-base sm:text-lg md:text-xl text-white/80 leading-relaxed tracking-[0px]">
            Our journey reflects years of collaboration, creativity, and dedication to helping indie artists and labels build lasting audience communities.
          </p>
        </div>
      </div>

      {/* Full-width Stepped Morph Slider (No Card Container, No Inset Borders / Radius) */}
      <div className="w-full px-4 sm:px-6 md:px-12 relative z-10">
        <SteppedMorphSlider
          slides={journeySlides}
          background="transparent"
          ink="#FFFFFF"
          muted="rgba(255, 255, 255, 0.65)"
          accent="#FF0043"
          outline="rgba(255, 255, 255, 0.2)"
          columns={9}
          aspect={2.1 / 1}
          autoplay={4800}
          duration={1100}
          className="w-full"
        />
      </div>
    </section>
  );
};

export default JourneyMorphSliderSection;
