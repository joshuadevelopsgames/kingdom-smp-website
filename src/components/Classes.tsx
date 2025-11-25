import { useState } from 'react';
import { Sword, Eye, Wand2, Target, Heart, ChevronDown, ChevronUp } from 'lucide-react';

export default function Classes() {
  const [expandedClass, setExpandedClass] = useState<number | null>(null);

  const classes = [
    {
      icon: <Sword size={40} className="text-red-400" />,
      name: 'Knight',
      tagline: 'Tank and frontline warrior',
      abilities: ['Shield Block', 'Charge Attack', 'Iron Will', 'Battle Cry'],
      playstyle: 'High defense, melee combat specialist. Protect allies and lead the charge into battle.',
      unlock: 'Complete the Trial of Steel at the Training Grounds',
    },
    {
      icon: <Eye size={40} className="text-purple-400" />,
      name: 'Rogue',
      tagline: 'Stealth and critical strikes',
      abilities: ['Shadow Step', 'Backstab', 'Smoke Bomb', 'Lockpicking Mastery'],
      playstyle: 'High damage, low defense. Strike from the shadows and escape before they know what hit them.',
      unlock: 'Find the Hidden Guild in the Capital City',
    },
    {
      icon: <Wand2 size={40} className="text-blue-400" />,
      name: 'Wizard',
      tagline: 'Master of arcane magic',
      abilities: ['Fireball', 'Ice Shield', 'Lightning Strike', 'Teleport'],
      playstyle: 'Powerful spells with cooldowns. Control the battlefield and devastate enemies from range.',
      unlock: 'Apprentice with the Grand Wizard NPC',
    },
    {
      icon: <Target size={40} className="text-green-400" />,
      name: 'Ranger',
      tagline: 'Precision and wilderness expert',
      abilities: ['Multi-Shot', 'Eagle Eye', 'Trap Setter', 'Beast Taming'],
      playstyle: 'Ranged damage dealer. Track enemies, set ambushes, and survive in the wild.',
      unlock: 'Complete the Hunter\'s Trial in the Forest',
    },
    {
      icon: <Heart size={40} className="text-pink-400" />,
      name: 'Cleric',
      tagline: 'Support and healing specialist',
      abilities: ['Holy Light', 'Mass Heal', 'Divine Protection', 'Resurrect'],
      playstyle: 'Keep your team alive. Buff allies, heal wounds, and turn the tide of battle.',
      unlock: 'Visit the Temple and complete the Path of Faith',
    },
  ];

  return (
    <section id="classes" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Choose Your Class
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Each class offers unique abilities and playstyles. Master your role and define your legend.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((classItem, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border-2 border-slate-700 rounded-sm overflow-hidden hover:border-amber-600/50 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  {classItem.icon}
                  <div>
                    <h3 className="text-2xl font-bold text-amber-100" style={{ fontFamily: 'Georgia, serif' }}>
                      {classItem.name}
                    </h3>
                    <p className="text-slate-400 text-sm">{classItem.tagline}</p>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedClass(expandedClass === index ? null : index)}
                  className="w-full flex items-center justify-between text-amber-400 hover:text-amber-300 transition-colors font-medium"
                >
                  <span>{expandedClass === index ? 'Hide Details' : 'View Details'}</span>
                  {expandedClass === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>

                {expandedClass === index && (
                  <div className="mt-4 pt-4 border-t border-slate-700 space-y-4">
                    <div>
                      <h4 className="text-amber-400 font-semibold mb-2">Abilities</h4>
                      <div className="flex flex-wrap gap-2">
                        {classItem.abilities.map((ability, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-sm text-slate-300 text-sm"
                          >
                            {ability}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-amber-400 font-semibold mb-2">Playstyle</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{classItem.playstyle}</p>
                    </div>

                    <div>
                      <h4 className="text-amber-400 font-semibold mb-2">How to Unlock</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{classItem.unlock}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-400 italic">More classes coming soon. Stay tuned for updates.</p>
        </div>
      </div>
    </section>
  );
}
