import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const CENAS = [
  'Você tinha a resposta na reunião, mas preferiu ficar em silêncio.',
  'Gravou o áudio, ouviu a própria voz e apagou.',
  'Trocou uma palavra por outra, com medo de travar.',
  'Respondeu pelo seu filho, porque ninguém entendeu o que ele disse.',
];

export default function MaisUmAnoSection({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <section id="mais-um-ano" className="py-24 md:py-36 relative z-10 bg-white/40">
      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-14 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-5xl md:text-6xl font-serif text-warm-gray leading-[1.08] tracking-tight mb-8">
              O ano muda sozinho. <br />
              <span className="italic font-light text-sunray">A insegurança, não.</span>
            </h2>
            <p className="text-lg text-gray-900 leading-relaxed font-semibold max-w-md">
              Se alguma destas cenas aconteceu em 2026, ela pode voltar a acontecer em 2027.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-sunray/40">
            {CENAS.map((cena, i) => (
              <motion.li
                key={cena}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
                className="border-b border-sunray/40 py-7 md:py-9 font-serif text-2xl md:text-3xl leading-snug text-warm-gray"
              >
                {cena}
              </motion.li>
            ))}
          </ul>

          <p className="mt-10 text-lg text-gray-900 leading-relaxed font-semibold max-w-xl">
            Isso não é falta de capacidade. Fala, voz e comunicação podem ser avaliadas e trabalhadas com uma fonoaudióloga, no seu ritmo e sem julgamento.
          </p>
          <button
            onClick={() => onNavigate('/diagnostico')}
            className="mt-8 inline-flex items-center justify-center gap-3 bg-sunray text-gray-900 px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:scale-105 transition-all shadow-2xl shadow-sunray/20 cursor-pointer"
          >
            <span>Quero um 2027 diferente</span>
            <ArrowRight size={16} />
          </button>
          <p className="mt-4 text-sm text-warm-gray">São 5 perguntas rápidas, e a conversa continua no WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
