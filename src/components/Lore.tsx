import { BookOpen, Sparkles, Castle } from 'lucide-react';

export default function Lore() {
  return (
    <section id="lore" className="py-24 bg-gradient-to-b from-slate-800 via-amber-950/20 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <BookOpen size={56} className="text-amber-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            The World Awaits
          </h2>
          <p className="text-slate-400 text-lg">
            Every choice shapes the realm. Every kingdom writes its own story.
          </p>
        </div>

        <div className="bg-slate-800/80 border-2 border-amber-900/50 rounded-sm p-8 md:p-12 backdrop-blur-sm">
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              In the land of Kingdom SMP, magic has returned after centuries of silence. Ancient towers crackle with energy, forgotten spells resurface in dusty tomes, and those bold enough can claim power once thought lost forever.
            </p>

            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              But magic alone doesn't build empires. It takes vision, strength, and allies willing to fight by your side. Form a kingdom, rally your followers, and carve your name into history—or be forgotten like those who came before.
            </p>

            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              The world is player-driven. Kingdoms rise and fall by your actions. Wars are fought for land, resources, and honor. Treaties are made and broken. And somewhere in the distant mountains, ancient dragons stir in their sleep.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="text-center">
                <Sparkles size={36} className="text-purple-400 mx-auto mb-3" />
                <h3 className="text-amber-100 font-bold mb-2">Magic Returns</h3>
                <p className="text-slate-400 text-sm">Unlock spells through progression and become a master wizard</p>
              </div>

              <div className="text-center">
                <Castle size={36} className="text-amber-400 mx-auto mb-3" />
                <h3 className="text-amber-100 font-bold mb-2">Build Kingdoms</h3>
                <p className="text-slate-400 text-sm">Form alliances, claim territory, and fight for dominance</p>
              </div>

              <div className="text-center">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-red-400 mx-auto mb-3">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                </svg>
                <h3 className="text-amber-100 font-bold mb-2">Dragon Update</h3>
                <p className="text-slate-400 text-sm">Future update will bring tamable dragons to the realm</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
