interface HeartCardProps {
  text: string;
  color: string;
  x: number;
  y: number;
  visible: boolean;
  exiting: boolean;
  onClick: () => void;
}

export default function HeartCard({ text, color, x, y, visible, exiting, onClick }: HeartCardProps) {
  return (
    <div
      onClick={onClick}
      className="absolute cursor-pointer select-none"
      style={{
        left: x,
        top: y,
        transform: visible
          ? exiting
            ? "scale(0) rotate(180deg)"
            : "scale(1)"
          : "scale(0)",
        opacity: visible && !exiting ? 1 : 0,
        transition: exiting
          ? "all 0.8s cubic-bezier(0.6, -0.28, 0.74, 0.05)"
          : "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <div
        className="px-4 py-2.5 rounded-2xl backdrop-blur-md border border-white/20
                    shadow-lg hover:scale-110 hover:shadow-xl transition-transform duration-300
                    hover:border-white/40"
        style={{
          backgroundColor: color + "CC",
          boxShadow: `0 4px 20px ${color}44`,
        }}
      >
        <span className="text-white text-sm font-bold whitespace-nowrap drop-shadow-sm">
          {text}
        </span>
      </div>
    </div>
  );
}
