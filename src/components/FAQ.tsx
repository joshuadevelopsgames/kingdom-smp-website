import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How do I join the server?',
      answer: 'Use the server IP: play.kingdomsmp.net on either Java Edition or Bedrock Edition. The server runs on Fabric 1.21.1 but is compatible with both platforms.',
    },
    {
      question: 'Is this Java or Bedrock?',
      answer: 'Both! Kingdom SMP supports both Java Edition and Bedrock Edition players. You can play on PC, console, or mobile.',
    },
    {
      question: 'What version does the server run?',
      answer: 'The server runs on Fabric 1.21.1. Make sure your client is compatible with this version for the best experience.',
    },
    {
      question: 'Is Kingdom SMP pay-to-win?',
      answer: 'Absolutely not. There are no gameplay advantages for sale. Everyone earns their power through gameplay, progression, and strategy. Donations go toward server costs only.',
    },
    {
      question: 'How do I form a kingdom?',
      answer: 'You need at least 5 members, a unique banner design, a kingdom name, and enough resources to pay the formation fee. Once formed, you can claim territory and participate in kingdom wars.',
    },
    {
      question: 'What counts as griefing?',
      answer: 'Breaking, placing, or stealing in someone else\'s claimed land is griefing and strictly prohibited. Using exploits or intentionally disrupting gameplay are also bannable offenses. PvP is allowed everywhere except in designated safe zones.',
    },
    {
      question: 'Can I play solo or do I need a kingdom?',
      answer: 'You can play solo! Start with a free 1-chunk claim to protect your base. Join a kingdom later when you\'re ready to participate in wars and larger-scale gameplay.',
    },
    {
      question: 'How long do war windows last?',
      answer: 'War windows are scheduled events announced in advance, typically lasting 2-4 hours. During wars, additional rules and objectives apply beyond normal PvP.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-lg">
            Everything you need to know before joining Kingdom SMP.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border-2 border-slate-700 rounded-sm overflow-hidden hover:border-amber-600/50 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h3 className="text-lg font-bold text-amber-100 pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp size={24} className="text-amber-400 flex-shrink-0" />
                ) : (
                  <ChevronDown size={24} className="text-amber-400 flex-shrink-0" />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-slate-800/50 border-2 border-amber-900/50 rounded-sm p-8">
          <p className="text-slate-300 mb-4">
            Still have questions? Join our Discord community and ask away!
          </p>
          <a
            href="https://discord.gg/kingdomsmp"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-sm transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Join Discord
          </a>
        </div>
      </div>
    </section>
  );
}
