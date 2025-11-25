import { Flag, Shield, Diamond } from 'lucide-react';

export default function Claims() {
  const claimTypes = [
    {
      icon: <Flag size={40} className="text-amber-400" />,
      title: 'Starter Claim',
      description: 'Free 1-chunk protection using any banner with /claim. Perfect for your first build.',
      cost: 'Free',
    },
    {
      icon: <Shield size={40} className="text-blue-400" />,
      title: 'Kingdom Claims',
      description: 'Expand your territory with 1×1, 2×2, or 3×3 chunk claims. Banners become Claim Banners.',
      cost: 'Diamond Blocks',
    },
    {
      icon: <Diamond size={40} className="text-cyan-400" />,
      title: 'Full Protection',
      description: 'All claims prevent griefing, theft, and unauthorized building. Your kingdom, your rules.',
      cost: 'Guaranteed',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            How Claiming Works
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Protect your builds and expand your kingdom's territory with our simple claiming system.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {claimTypes.map((claim, index) => (
            <div
              key={index}
              className="bg-slate-800/80 border-2 border-slate-700 rounded-sm p-8 text-center hover:border-amber-600/50 transition-all duration-300"
            >
              <div className="flex justify-center mb-6">{claim.icon}</div>
              <h3 className="text-xl font-bold text-amber-100 mb-3">
                {claim.title}
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                {claim.description}
              </p>
              <div className="inline-block px-4 py-2 bg-amber-900/30 border border-amber-600/50 rounded-sm">
                <span className="text-amber-400 font-semibold">{claim.cost}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-slate-800/50 border-l-4 border-amber-600 p-6 rounded-sm">
          <h4 className="text-amber-400 font-bold text-lg mb-2">Protection Rules</h4>
          <ul className="text-slate-300 space-y-2">
            <li>• Place a banner and use <code className="bg-slate-900 px-2 py-1 rounded text-amber-400">/claim</code> to protect 1 chunk</li>
            <li>• Kingdom claims require diamond blocks and scale with size</li>
            <li>• Claim Banners cannot be moved or destroyed by non-members</li>
            <li>• Breaking, placing, or stealing in claimed land is strictly prohibited</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
