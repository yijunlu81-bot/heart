import { useState, useCallback } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import EntryScreen from "@/components/EntryScreen";
import HeartAnimation from "@/components/HeartAnimation";

export default function Home() {
  const [animationActive, setAnimationActive] = useState(false);

  const handleStart = useCallback(() => {
    setAnimationActive(true);
  }, []);

  const handleComplete = useCallback(() => {
    setAnimationActive(false);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-[#0f0520] via-[#1a0a3e] to-[#0a1628]">
      <ParticleBackground />
      {!animationActive && <EntryScreen onStart={handleStart} />}
      <HeartAnimation active={animationActive} onComplete={handleComplete} />
    </div>
  );
}
