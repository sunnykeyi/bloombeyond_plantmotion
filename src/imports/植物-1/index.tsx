import { motion } from "motion/react";
import svgPaths from "./svg-gaka00hm5v";

function Group() {
  return (
    <div className="absolute contents left-[143.5px] top-[161.5px]">
      <motion.div className="absolute h-[78.394px] left-[143.5px] top-[161.5px] w-[4.582px]">
        <div className="absolute inset-[-0.44%_-54.56%_0_-54.05%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.55841 78.737">
            <path d={svgPaths.p1761c000} id="Vector 811" pathLength="1" stroke="var(--stroke-0, #367052)" strokeDasharray="1 1" strokeWidth="5" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[143.5px] top-[161.5px]">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <motion.div className="absolute contents left-[143.5px] top-[161.5px]">
      <Group1 />
    </motion.div>
  );
}

export default function Component() {
  return (
    <div className="relative size-full" data-name="植物">
      <Group2 />
      <div className="-translate-x-1/2 absolute flex h-[18.63px] items-center justify-center left-[125.77px] top-[208px] w-[41.542px]">
        <div className="-scale-y-100 flex-none rotate-[105.03deg]">
          <p className="[word-break:break-word] font-['Koulen:Regular',sans-serif] h-[40.774px] leading-[43.611px] not-italic relative text-[#3fbc7b] text-[41.143px] text-center w-[8.34px]">|</p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute flex h-[38.699px] items-center justify-center left-[162.64px] top-[169px] w-[29.278px]">
        <div className="flex-none rotate-[33.15deg]">
          <p className="[word-break:break-word] font-['Koulen:Regular',sans-serif] h-[40.774px] leading-[43.611px] not-italic relative text-[#3fbc7b] text-[41.143px] text-center w-[8.34px]">|</p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute flex h-[34.316px] items-center justify-center left-[129.57px] top-[181px] w-[35.131px]">
        <div className="flex-none rotate-[-46.02deg]">
          <p className="[word-break:break-word] font-['Koulen:Regular',sans-serif] h-[40.774px] leading-[43.611px] not-italic relative text-[#3fbc7b] text-[38px] text-center w-[8.34px]">O</p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute flex h-[31.956px] items-center justify-center left-[168.2px] top-[195px] w-[44.41px]">
        <div className="flex-none rotate-[67.34deg]">
          <p className="[word-break:break-word] font-['Koulen:Regular',sans-serif] h-[40.774px] leading-[43.611px] not-italic relative text-[#3fbc7b] text-[38px] text-center w-[17.607px]">O</p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute flex h-[63.529px] items-center justify-center left-[140.45px] top-[114px] w-[22.888px]">
        <div className="flex-none rotate-[-178.56deg]">
          <p className="[word-break:break-word] font-['Koulen:Regular',sans-serif] h-[63.014px] leading-[67.222px] not-italic relative text-[#3fbc7b] text-[40px] text-center w-[21.314px]">*</p>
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