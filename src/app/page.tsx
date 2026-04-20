import { SongList } from "@/components/SongList/SongList";
import { MusicPlayer } from "@/components/Player/MusicPlayer";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-zinc-950">
      {/* Background gradients */}
      <div className="absolute top-0 inset-x-0 h-full w-full pointer-events-none opacity-40 mix-blend-screen overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-violet-600 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] bg-fuchsia-600 blur-[120px] rounded-full animate-pulse delay-700" />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] bg-blue-600 blur-[150px] rounded-full animate-pulse delay-1000" />
      </div>

      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col pt-16 z-10">
        <header className="px-6 mb-8 flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md border border-white/10 shadow-lg">
            <Sparkles className="text-violet-400" size={24} />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-fuchsia-300">
            music task
          </h1>
        </header>

        <SongList />
      </main>

      <MusicPlayer />
    </div>
  );
}
