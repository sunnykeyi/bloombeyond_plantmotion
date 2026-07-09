import { motion } from "motion/react";
import svgPaths from "./svg-jpbih6w4rg";

function Group() {
  return (
    <div className="absolute h-[49.89px] left-[125.86px] top-[190.11px] w-[24.637px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.6367 49.8896">
        <g id="Group 1312318068">
          <path d={svgPaths.p164c380} fill="var(--fill-0, #68C996)" id="Vector 811 (Stroke)" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[125.86px] top-[190.11px]">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <motion.div className="absolute contents left-[125.86px] top-[190.11px]">
      <Group1 />
    </motion.div>
  );
}

export default function Component() {
  return (
    <div className="relative size-full" data-name="植物">
      <Group2 />
      <div className="absolute flex h-[28.807px] items-center justify-center left-[146.7px] top-[183.43px] w-[30.54px]">
        <div className="flex-none rotate-[50.72deg]">
          <div className="h-[27.238px] relative w-[14.937px]" data-name="O">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9365 27.2383">
              <path d={svgPaths.p2852eb80} fill="var(--fill-0, #3FBC7B)" id="O" />
            </svg>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute h-[40px] left-[calc(50%-2px)] top-[225.09px] w-[74px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74 40">
          <path d={svgPaths.p11d5000} fill="url(#paint0_linear_1_2380)" id="Vector 1038" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2380" x1="38.5206" x2="38.5206" y1="0" y2="40">
              <stop stopColor="#9BDCF7" />
              <stop offset="1" stopColor="#6EC9EF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}