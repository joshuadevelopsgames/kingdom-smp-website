import { Crown, Wand2, Swords } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Crown size={48} className="text-amber-400" />,
      title: 'Kingdoms & Leadership',
      description: 'Form a kingdom with 5+ members, a unique banner, and a name. Pay the formation fee, claim your territory, and challenge for the throne. Leadership matters here.',
    },
    {
      icon: <Wand2 size={48} className="text-purple-400" />,
      title: 'Magic & Wizard Progression',
      description: 'Unlock powerful spells through a guided path taught by the server\'s main wizard NPC. Progress from apprentice to master. Magic isn\'t handed out—it\'s earned.',
    },
    {
      icon: <Swords size={48} className="text-red-400" />,
      title: 'Wars With Purpose',
      description: 'Time-limited PvP windows, lootable chests, and territory at stake. Winners gain land and resources. Losers face famine: slower crop growth, reduced mob drops, and debuffs.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-900 relative">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            What Makes Kingdom SMP Unique
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Not just another survival server. Build empires, master magic, and fight for what matters.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border-2 border-slate-700 rounded-sm p-8 hover:border-amber-600/50 transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                {feature.title}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
