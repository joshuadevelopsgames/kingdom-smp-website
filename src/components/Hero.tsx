import { Sword, Users } from 'lucide-react';

export default function Hero() {
  const copyServerIP = () => {
    navigator.clipboard.writeText('play.kingdomsmp.net');
    alert('Server IP copied to clipboard!');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/server-banner.png)' }}
      ></div>

      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/80"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="inline-block mb-6 px-6 py-2 bg-amber-900/30 border-2 border-amber-600/50 rounded-sm">
          <span className="text-amber-400 font-semibold tracking-wider text-sm">NOW LIVE • FABRIC 1.21.1</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-amber-100 mb-6 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
          Kingdom SMP
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          A medieval Minecraft world of kingdoms, magic, and player-driven lore.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://discord.gg/kingdomsmp"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-sm transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Users size={24} />
            Join Discord
          </a>

          <button
            onClick={copyServerIP}
            className="group flex items-center gap-3 px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-sm transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Sword size={24} />
            play.kingdomsmp.net
          </button>
        </div>

        <div className="mt-12 text-slate-400 text-sm">
          <p>Java & Bedrock Compatible</p>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-amber-600/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
