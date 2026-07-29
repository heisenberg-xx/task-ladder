"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RewardTipProps {
  open: boolean;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export default function RewardTip({
  open,
  title,
  description,
  children,
  className,
}: RewardTipProps) {
  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            layoutId="reward-tip"
            initial={{
              opacity: 0,
              y: -10,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -10,
              scale: 0.96,
            }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 28,
            }}
            className="absolute top-full mt-4 z-50"
          >
            <div className="relative w-60 rounded-xl border border-yellow-500/40 bg-yellow-500/10 backdrop-blur-xl px-4 py-3 shadow-2xl">
              {/* Arrow */}
              {/* <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                <div className="h-4 w-4 rotate-45 rounded-0.5 border-l border-t border-yellow-500/40 " />
              </div> */}

              <h4 className="text-sm font-medium text-yellow-500">
                {title}
              </h4>

              <p className="mt-1 text-xs leading-5 text-muted">
                {description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}