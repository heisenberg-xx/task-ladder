"use client";

import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { AnimatePresence, motion } from "framer-motion";

import {
  GraduationCap,
  Trophy,
  Gift,
  Users,
  Briefcase,
  Crown,
} from "lucide-react";
import RewardCoin from "./RewardCoin";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import RewardTip from "./ui/RewardTip";
import { cn } from "@/lib/utils";

const milestones = [
  {
    value: 0,
    title: "You're a Scout. Register your first person to start climbing.",
    reward: "Private community, starter kit, part of the movement from day one",
    icon: <GraduationCap size={26} />,
  },
  {
    value: 25,
    title: "You're a Campus Ambassador.",
    reward: "Official title and badge, first swag drop, cash-prize challenge",
    icon: <Trophy size={26} />,
  },
  {
    value: 50,
    title: "You're at Level up.",
    reward: "Event grants for your campus, exclusive merch",
    icon: <Gift size={26} />,
  },
  {
    value: 75,
    title: "Go further",
    reward: "Mentorship access, Campus event grants",
    icon: <Users size={26} />,
  },
  {
    value: 100,
    title: "You're at Paid internship Opportunity.",
    reward: "Internship opportunities, invite to ambassador events",
    icon: <Briefcase size={26} />,
  },
  {
    value: 200,
    title: "You're at Paid internship Opportunity.",
    reward: "Consideration for the Founding Team, next wave",
    icon: <Crown size={26} />,
  },
];

export default function RewardProgress() {
  const [value, setValue] = useState(50);

  const active = useMemo(() => {
    return [...milestones].reverse().find((m) => value >= m.value)!;
  }, [value]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 bg-[#111111] rounded-2xl flex-col flex items-center border border-white/10 p-8">
      {/* <div className="flex justify-center">
        <Input
          type="number"
          min={0}
          max={200}
          value={value}
          onChange={(e) =>
            setValue(Math.max(0, Math.min(200, Number(e.target.value) || 0)))
          }
          className="mx-auto mb-10 w-40 text-center text-xl"
        />
      </div> */}

      <Slider
        value={[value]}
        min={0}
        max={200}
        step={1}
        onValueChange={(values) => {
          const newValue = Array.isArray(values) ? values[0] : values;
          setValue(newValue);
        }}
      />

      <div className="relative mt-10">
        {/* Background Line */}
        <div className="absolute  left-8 right-10 top-10 h-1.5 rounded-full bg-white/30 w-[90%]" />

        {/* Filled Line */}
        <div
          className="absolute left-8  top-10 h-1.5 rounded-full bg-primary transition-all duration-500 "
          style={{
            width: `${(value / 200) * 100}%`,
          }}
        />

        <div className="relative flex items-center gap-20">
          {milestones.map((m) => {
            const unlocked = value >= m.value;

            const active =
              value >= m.value &&
              (m.value === 200 ||
                value < milestones[milestones.indexOf(m) + 1].value);

            return (
              <div
                key={m.value}
                className="relative flex flex-col items-center gap-3 "
              >
                <div className="relative flex flex-col items-center">
                  <RewardTip
                    open={active}
                    title={m.title}
                    description={m.reward}
                  >
                    <motion.div
                      animate={{
                        scale: active ? 1.08 : 1,
                        y: active ? -6 : 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 22,
                      }}
                    >
                      <Tooltip>
                        <TooltipTrigger>
                          <RewardCoin
                            active={active}
                            unlocked={unlocked}
                            icon={m.icon}
                            faceColor={unlocked ? "#8E9E34" : "#666"}
                            edgeColor={
                              active
                                ? "#78620A"
                                : unlocked
                                  ? "#556A18"
                                  : "#3A4F0F"
                            }
                          />
                        </TooltipTrigger>
                        {!active && (
                          <TooltipContent
                         side="bottom"
                            className={cn(
                              "min-w-60 flex-col flex items-center",
                              unlocked && "bg-green-300/20 border border-green-500",
                            )}
                          >
                            <p className={cn(
                                unlocked ? "text-green-500" : "text-muted-foreground",
                                "text-sm",
                              )}>
                              {m.title}
                            </p>
                            <p
                              className={cn(
                                unlocked ? "text-green-900" : "text-muted-foreground",
                                "text-xs",
                              )}
                            >
                              {m.reward}
                            </p>
                          </TooltipContent>
                        )}
                      </Tooltip>
                    </motion.div>
                  </RewardTip>
                </div>

                {/* <span className="mt-5 text-sm font-semibold">{m.value}</span> */}
              </div>
            );
          })}
        </div>
      </div>
     

    </div>
  );
}
