import RewardCoin from "@/components/RewardCoin";
import Image from "next/image";
import { GraduationCap } from "lucide-react";
import RewardProgress from "@/components/RewardProgress";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <RewardProgress/>
      <RewardCoin
        icon={<GraduationCap size={28} />}
        faceColor="#8E9E34"
        edgeColor="#3A4F0F"
      />
    </main>
  );
}
