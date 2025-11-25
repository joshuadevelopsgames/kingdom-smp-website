import { Swords, Clock, Trophy, Skull } from 'lucide-react';

export default function Wars() {
  return (
    <section id="wars" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Swords size={56} className="text-red-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            How Wars Work
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Wars aren't random chaos. They're structured, strategic, and have real consequences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-800/50 border-2 border-slate-700 rounded-sm p-8">
            <div className="flex items-center gap-4 mb-6">
              <Clock size={40} className="text-amber-400" />
              <h3 className="text-2xl font-bold text-amber-100">War Declaration</h3>
            </div>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start">
                <span className="text-amber-400 mr-3">•</span>
                <span>Kingdom leaders can declare war through official channels</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-400 mr-3">•</span>
                <span>24-hour notice period before PvP becomes active</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-400 mr-3">•</span>
                <span>Wars last for scheduled time windows announced in advance</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-400 mr-3">•</span>
                <span>Both kingdoms must agree to terms or face penalties</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-800/50 border-2 border-slate-700 rounded-sm p-8">
            <div className="flex items-center gap-4 mb-6">
              <Trophy size={40} className="text-green-400" />
              <h3 className="text-2xl font-bold text-amber-100">Combat & Loot</h3>
            </div>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start">
                <span className="text-green-400 mr-3">•</span>
                <span>PvP enabled only during active war windows</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">•</span>
                <span>Killed players drop a percentage of their inventory</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">•</span>
                <span>Special war chests can be looted in enemy territory</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">•</span>
                <span>Winners claim disputed territory and resources</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-red-950/30 border-2 border-red-900/50 rounded-sm p-8">
          <div className="flex items-center gap-4 mb-6">
            <Skull size={48} className="text-red-400" />
            <div>
              <h3 className="text-2xl font-bold text-red-300 mb-2">Famine: The Cost of Defeat</h3>
              <p className="text-slate-400">Losing a war isn't just about pride. Your kingdom suffers real consequences.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900/50 border border-red-900/50 rounded-sm p-6">
              <h4 className="text-red-300 font-bold mb-3">Crop Penalties</h4>
              <p className="text-slate-300 text-sm">
                Wheat, carrots, potatoes, and other crops grow 30% slower in your claimed territory.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-red-900/50 rounded-sm p-6">
              <h4 className="text-red-300 font-bold mb-3">Reduced Drops</h4>
              <p className="text-slate-300 text-sm">
                Mobs drop 20% fewer items and experience when killed within your kingdom's lands.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-red-900/50 rounded-sm p-6">
              <h4 className="text-red-300 font-bold mb-3">Debuff Duration</h4>
              <p className="text-slate-300 text-sm">
                Famine effects last for 7 real-world days. Plan carefully before declaring war.
              </p>
            </div>
          </div>

          <div className="mt-6 bg-slate-900/50 border-l-4 border-red-500 p-4 rounded-sm">
            <p className="text-slate-300 text-sm">
              <strong className="text-red-400">Note:</strong> Famine can stack if you lose multiple wars. Strategic planning and strong alliances are essential for survival.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
