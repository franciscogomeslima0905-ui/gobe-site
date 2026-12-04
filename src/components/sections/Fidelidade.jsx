import { Check, Gift } from 'lucide-react';
import { FIDELIDADE } from '../../config/site';
import Revelar from '../ui/Revelar';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { linkWhatsApp } from '../../utils/whatsapp';

/** Cartão fidelidade: a cada 4 fatias, ganha uma caixinha de mini brownies */
export default function Fidelidade() {
  const carimbos = Array.from({ length: FIDELIDADE.meta }, (_, i) => i + 1);

  return (
    <section id="fidelidade" className="bg-cacau-900 py-20 text-creme-50 sm:py-24">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Revelar>
          <span className="rotulo text-rosa-300">Cartão fidelidade</span>
          <h2 className="titulo-secao mt-5">
            A cada {FIDELIDADE.meta} fatias, você ganha um presente.
          </h2>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-creme-100/80">
            Comprou {FIDELIDADE.meta} fatias de brownie? Ganhe <strong className="font-semibold text-creme-50">{FIDELIDADE.premio}</strong>.
            Não precisa de cartão de papel: a gente conta pelo seu número de WhatsApp.
          </p>
          <a
            href={linkWhatsApp('Olá! Acho que completei meu cartão fidelidade da GOBÊ 🎁 Pode conferir pra mim?')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario mt-8"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Já completei! Quero meu prêmio
          </a>
        </Revelar>

        <Revelar atraso={120}>
          <div className="mx-auto max-w-md bg-creme-50 p-6 text-cacau-900 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] sm:p-8">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-[1.6rem] font-semibold text-cereja-500">GOBÊ</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cacau-500">Cartão fidelidade</span>
            </div>
            <ol className="mt-6 grid grid-cols-5 gap-2 sm:gap-3">
              {carimbos.map((n) => (
                <li key={n} className="flex flex-col items-center gap-1.5">
                  <span className="grid aspect-square w-full place-items-center rounded-full border-2 border-dashed border-rosa-500 bg-rosa-300/30 text-cereja-500">
                    <Check size={22} strokeWidth={2.5} />
                  </span>
                  <span className="text-[11px] font-semibold text-cacau-500">{n}ª fatia</span>
                </li>
              ))}
              <li className="flex flex-col items-center gap-1.5">
                <span className="grid aspect-square w-full place-items-center rounded-full bg-cereja-500 text-creme-50">
                  <Gift size={22} strokeWidth={2} />
                </span>
                <span className="text-[11px] font-bold text-cereja-600">Prêmio!</span>
              </li>
            </ol>
            <p className="mt-6 border-t border-cacau-900/10 pt-4 text-center text-[13px] leading-relaxed text-cacau-600">
              🎁 Prêmio: {FIDELIDADE.premio}
            </p>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
