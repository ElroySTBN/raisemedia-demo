"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

interface TabProps {
  text: string;
  selected: boolean;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  href?: string;
}

export default function NavTabs({ tabs, hrefs }: { tabs: string[]; hrefs?: Record<string, string> }) {
  const [selected, setSelected] = useState<string>("");

  return (
    <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-border bg-white/70 p-1 backdrop-blur-sm">
      {tabs.map((tab) => (
        <Tab text={tab} href={hrefs?.[tab]} selected={selected === tab} setSelected={setSelected} key={tab} />
      ))}
    </div>
  );
}

const Tab = ({ text, selected, setSelected, href }: TabProps) => {
  return (
    <button
      type="button"
      onClick={() => {
        setSelected(text);
        if (href) document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }}
      className={cn(
        "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors",
        selected ? "text-white" : "text-foreground/60 hover:text-foreground",
      )}
    >
      <span className="relative z-50 whitespace-nowrap">{text}</span>
      {selected && (
        <motion.span
          layoutId="tabs"
          transition={{ type: "spring", duration: 0.5 }}
          className="absolute inset-0 rounded-full bg-foreground"
        />
      )}
    </button>
  );
};
