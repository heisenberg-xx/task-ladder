import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RewardCoinProps = {
  icon: ReactNode;
  faceColor: string;
  edgeColor: string;
  glowColor?: string;
  size?: number;
  unlocked?: boolean;
  active?: boolean;
  className?: string;
};

const RewardCoin = ({
  icon,
  faceColor,
  edgeColor,
  glowColor = "#B8FF3B",
  unlocked = false,
  active = false,
  size = 82,
  className,
}: RewardCoinProps) => {
  const coinFace = active
    ? `
      radial-gradient(circle at 28% 22%, #FFFDF2 0%, #FFF1B8 18%, transparent 30%),
      radial-gradient(circle at 50% 130%, rgba(0,0,0,.25), transparent 65%),
      linear-gradient(
        180deg,
        #FFEAA0 0%,
        #FFD95A 30%,
        #F3BA26 65%,
        #C98408 100%
      )
    `
    : unlocked
      ? `
      radial-gradient(circle at 24% 20%, rgba(255,255,255,.20), transparent 26%),
      radial-gradient(circle at 75% 82%, rgba(255,255,255,.06), transparent 35%),
      radial-gradient(circle at 50% 120%, rgba(0,0,0,.18), transparent 65%),
      linear-gradient(
        180deg,
        #A8B35B 0%,
        #9DA94D 35%,
        #8B963B 72%,
        #79852F 100%
      )
    `
      : `
      radial-gradient(circle at 24% 20%, rgba(255,255,255,.08), transparent 26%),
      radial-gradient(circle at 50% 120%, rgba(0,0,0,.30), transparent 70%),
      linear-gradient(
        180deg,
        #676767 0%,
        #565656 35%,
        #454545 72%,
        #333333 100%
      )
    `;

  const coinEdge = active ? "#78620A" : unlocked ? "#556A18" : "#2B2B2B";

  const iconColor = active ? "#6C4700" : "#26310C";

  return (
    <div
      className={cn(
        "relative select-none transition-all duration-300",
        active && "scale-110 -translate-y-1",
        className,
      )}
      style={{
        width: size,
        height: size,
        transform: "perspective(500px) rotateX(15deg) rotateZ(-5deg) ",
      }}
    >
      {/* Bottom Thickness */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "translateY(5px)",
          borderRadius: "50%",
          background: coinEdge,
        }}
      />

      {/* Coin Edge */}
      <div
        style={{
          position: "absolute",
          border: `1px solid ${coinEdge}`,
          borderRadius: "50%",
          overflow: "hidden",
          inset: "1px",
          transform: "translateY(2px)",
          background: coinEdge,
        }}
      >
        {/* <div
          style={{
            position: "absolute",
            inset: "1px",
            borderRadius: "50%",
            overflow: "hidden",
            transform: "translateY(3px)",
            background: `
      repeating-linear-gradient(
        to bottom,
        rgba(255,255,255,.06) 0px,
        rgba(255,255,255,.06) 1px,
        rgba(0,0,0,.10) 2px,
        rgba(0,0,0,.10) 3px
      ),
      linear-gradient(
        180deg,
        #456B17 0%,
        #31510F 45%,
        #1E3908 100%
      )
    `,
          }}
        /> */}
      </div>

      {/* Face */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: `none`,
          overflow: "hidden",
          background: coinFace,
          boxShadow: active
            ? `
      0 0 14px rgba(255,215,0,.45),
      0 0 32px rgba(255,193,7,.30),
      0 8px 20px rgba(255,193,7,.18),
      inset 0 1px 4px rgba(255,255,255,.45),
      inset 0 2px 2px rgba(255,255,255,.18),
      inset 0 -3px 6px rgba(0,0,0,.18)
    `
            : unlocked
              ? `
      0 0 8px rgba(184,255,59,.18),
      0 0 16px rgba(184,255,59,.10),
      0 6px 14px rgba(120,150,40,.12),
      inset 0 1px 0 rgba(255,255,255,.18),
      inset 0 -1px 0 rgba(80,100,25,.45),
      inset 0 -8px 14px rgba(0,0,0,.14),
      0 1px 1px rgba(0,0,0,.18)
    `
              : `
      inset 0 2px 3px rgba(255,255,255,.12),
      inset 0 -8px 12px rgba(0,0,0,.22)
    `,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Metallic Ring */}
        <div
          style={{
            position: "absolute",
            inset: 2,
            borderRadius: "50%",
            border: `1px solid ${active ? "#A96A00" : "rgba(0,0,0,.22)"}`,
            boxShadow: `
      inset 0 1px 1px rgba(255,255,255,.22),
      inset 0 -2px 2px rgba(0,0,0,.10)
    `,
            pointerEvents: "none",
          }}
        />

        {/* Dashed Ring */}
        <div
          style={{
            position: "absolute",
            inset: 13,
            borderRadius: "50%",
            border: `0.8px  dashed rgba(42,55,12,.45) ${
              active ? "rgba(120,80,0,.35)" : "rgba(0,0,0,.22)"
            }`,
          }}
        />

        {/* Icon */}
        <div
          style={{
            zIndex: 10,
            color: iconColor,
            filter: active
              ? "drop-shadow(0 1px 1px rgba(255,255,255,.45))"
              : "drop-shadow(0 1px 0 rgba(255,255,255,.25))",
            transform: "translateY(-1px)",
          }}
        >
          {icon}
        </div>

        {/* Top Shine */}
        <div
          style={{
            position: "absolute",
            top: 6,
            left: "18%",
            width: "64%",
            height: 8,
            borderRadius: 30,
            background: active
              ? "rgba(255,255,255,.35)"
              : "rgba(255,255,255,.16)",
            filter: "blur(3px)",
          }}
        />

        {/* Bottom Reflection */}
        <div
          style={{
            position: "absolute",
            bottom: 8,
            left: "25%",
            width: "50%",
            height: 6,
            borderRadius: 20,
            background: "rgba(255,255,255,.08)",
            filter: "blur(2px)",
          }}
        />
      </div>
    </div>
  );
};

export default RewardCoin;
