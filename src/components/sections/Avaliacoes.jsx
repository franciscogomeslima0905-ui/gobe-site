import { Quote, Star } from 'lucide-react';
import { ELOGIOS } from '../../config/site';
import Revelar from '../ui/Revelar';

/** Elogios reais de clientes (sem nome nem foto) */
export default function Avaliacoes() {
  if (!ELOGIOS.length) return null;

  return (
    <section id="avaliacoes" className="bg-creme-100 py-20 sm:py-24">
      <div className="container-site">
        <Revelar className="max-w-2xl">
          <span className="rotulo text-cereja-500">Quem provou, aprovou</span>
          <h2 className="titulo-secao mt-5 text-cacau-900">O que nossos clientes dizem</h2>
        </Revelar>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ELOGIOS.map((texto, i) => (
            <Revelar key={i} atraso={i * 100} className="flex flex-col bg-creme-50 p-6 ring-1 ring-cacau-900/10 sm:p-8">
              <Quote size={28} strokeWidth={1.5} className="text-rosa-500" aria-hidden="true" />
              <p className="mt-4 flex-1 font-display text-[1.2rem] italic leading-relaxed text-cacau-800">
                “{texto}”
              </p>
              <div className="mt-6 flex items-center gap-1 text-cereja-500" aria-label="5 estrelas">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={16} fill="currentColor" strokeWidth={0} />
                ))}
                <span className="ml-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-cacau-500">Cliente GOBÊ</span>
              </div>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
