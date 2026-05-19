import { Heart } from "lucide-react";

interface EntryScreenProps {
  onStart: () => void;
}

export default function EntryScreen({ onStart }: EntryScreenProps) {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50">
      <div className="relative mb-12">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full bg-pink-500/20 blur-2xl animate-pulse" />
        </div>
        <Heart
          className="relative w-20 h-20 text-pink-400 animate-pulse drop-shadow-[0_0_20px_rgba(255,105,180,0.6)]"
          fill="currentColor"
        />
      </div>

      <button
        onClick={onStart}
        className="group relative px-10 py-4 rounded-full text-lg font-medium tracking-wider
                   text-white/90 transition-all duration-500
                   bg-gradient-to-r from-pink-500/30 via-rose-400/30 to-pink-500/30
                   backdrop-blur-md border border-pink-300/30
                   hover:from-pink-500/50 hover:via-rose-400/50 hover:to-pink-500/50
                   hover:border-pink-300/60 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,105,180,0.3)]"
      >
        <span className="relative z-10">点 击 开 始</span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/0 via-pink-400/20 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </button>

      <p className="mt-8 text-sm text-pink-200/40 tracking-widest">
        把这份温暖送给 TA
      </p>
    </div>
  );
}
