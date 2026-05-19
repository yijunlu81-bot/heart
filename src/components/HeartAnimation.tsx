import { useState, useEffect, useCallback, useRef } from "react";
import HeartCard from "./HeartCard";
import { generateHeartPoints, SHORT_MESSAGES, MESSAGES, COLORS } from "@/utils/heartCurve";

interface CardData {
  id: number;
  text: string;
  color: string;
  x: number;
  y: number;
  visible: boolean;
  exiting: boolean;
}

interface HeartAnimationProps {
  active: boolean;
  onComplete: () => void;
}

export default function HeartAnimation({ active, onComplete }: HeartAnimationProps) {
  const [cards, setCards] = useState<CardData[]>([]);
  const [phase, setPhase] = useState<"idle" | "heart" | "fill" | "done" | "exiting">("idle");
  const cardsRef = useRef<CardData[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    cardsRef.current = cards;
  }, [cards]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    if (!active) {
      setCards([]);
      setPhase("idle");
      clearAllTimers();
      return;
    }

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const scale = Math.min(screenWidth, screenHeight) / 55;
    const centerX = screenWidth / 2;
    const centerY = screenHeight / 2 - 40;

    const heartPoints = generateHeartPoints(100, scale, centerX, centerY);

    let id = 0;
    const newCards: CardData[] = [];

    heartPoints.forEach((pt, i) => {
      newCards.push({
        id: id++,
        text: SHORT_MESSAGES[Math.floor(Math.random() * SHORT_MESSAGES.length)],
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        x: pt.x - 40,
        y: pt.y - 16,
        visible: false,
        exiting: false,
      });
    });

    for (let i = 0; i < 200; i++) {
      newCards.push({
        id: id++,
        text: MESSAGES[Math.floor(Math.random() * MESSAGES.length)],
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        x: Math.random() * (screenWidth - 100),
        y: Math.random() * (screenHeight - 40),
        visible: false,
        exiting: false,
      });
    }

    setCards(newCards);
    setPhase("heart");

    newCards.forEach((_, i) => {
      const delay = i < 100 ? i * 50 : 100 * 50 + (i - 100) * 20;
      const timer = setTimeout(() => {
        setCards((prev) =>
          prev.map((c) => (c.id === newCards[i].id ? { ...c, visible: true } : c))
        );
        if (i === 99) setPhase("fill");
        if (i === newCards.length - 1) setPhase("done");
      }, delay);
      timersRef.current.push(timer);
    });

    return () => clearAllTimers();
  }, [active, clearAllTimers]);

  const handleClick = useCallback(() => {
    if (phase !== "done" && phase !== "fill") return;
    setPhase("exiting");

    setCards((prev) => prev.map((c) => (c.visible ? { ...c, exiting: true } : c)));

    setTimeout(() => {
      setCards([]);
      setPhase("idle");
      onComplete();
    }, 900);
  }, [phase, onComplete]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-40" onClick={handleClick}>
      {cards.map((card) => (
        <HeartCard
          key={card.id}
          text={card.text}
          color={card.color}
          x={card.x}
          y={card.y}
          visible={card.visible}
          exiting={card.exiting}
          onClick={handleClick}
        />
      ))}

      {(phase === "done" || phase === "fill") && (
        <div className="fixed bottom-8 left-0 right-0 text-center z-50 pointer-events-none">
          <p className="text-pink-200/50 text-sm tracking-wider animate-pulse">
            点击任意位置关闭
          </p>
        </div>
      )}
    </div>
  );
}
