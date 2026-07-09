import { motion } from "motion/react";
import svgPaths from "./svg-g2xklvrp89";

function Group() {
  return (
    <div className="absolute h-[48px] left-[127.5px] top-[192px] w-[20.5px]">
      <div className="absolute inset-[-3.94%_-12.2%_0_-7.98%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.6367 49.8898">
          <g id="Group 1312318068">
            <path d={svgPaths.p31039600} id="Vector 811" stroke="var(--stroke-0, #68C996)" strokeWidth="5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[127.5px] top-[192px]">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <motion.div className="absolute contents left-[127.5px] top-[192px]">
      <Group1 />
    </motion.div>
  );
}

export default function Component() {
  return (
    <div className="relative size-full" data-name="植物">
      <Group2 />
      <div className="-translate-x-1/2 absolute flex h-[39.444px] items-center justify-center left-[162.35px] top-[178px] w-[42.708px]">
        <div className="flex-none rotate-[50.72deg]">
          <p className="[word-break:break-word] font-['Koulen:Regular',sans-serif] h-[40.774px] leading-[43.611px] not-italic relative text-[#3fbc7b] text-[38px] text-center w-[17.607px]">O</p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute h-[40px] left-[calc(50%-2px)] top-[225.09px] w-[74px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74 40">
          <path d={svgPaths.p11d5000} fill="url(#paint0_linear_1_1045)" id="Vector 1038" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1045" x1="38.5206" x2="38.5206" y1="0" y2="40">
              <stop stopColor="#9BDCF7" />
              <stop offset="1" stopColor="#6EC9EF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}