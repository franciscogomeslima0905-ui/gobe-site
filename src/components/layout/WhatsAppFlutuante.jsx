import { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { SITE } from '../../config/site';
import { linkPedido, linkWhatsApp } from '../../utils/whatsapp';

export default function WhatsAppFlutuante() {
  const [mensagem, setMensagem] = useState(false);
  const [noFinal, setNoFinal] = useState(false);

  // Esconde a mensagem perto do fim da página, para não cobrir o contato e o rodapé
  useEffect(() => {
    const aoRolar = () => {
      const contato = document.getElementById('contato');
      setNoFinal(!!contato && contato.getBoundingClientRect().top < window.innerHeight * 0.85);
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // A mensagem aparece pouco depois de o site abrir
  useEffect(() => {
    const t = setTimeout(() => setMensagem(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {/* Mensagem no canto inferior direito */}
      <div
        className={`relative w-[250px] bg-creme-50 py-3.5 pl-4 pr-9 text-cacau-900 shadow-[0_12px_32px_-12px_rgba(26,15,10,0.45)] ring-1 ring-cacau-900/10 transition-all duration-500 ease-suave ${
          mensagem && !noFinal ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
        }`}
        role="status"
      >
        <button
          type="button"
          onClick={() => setMensagem(false)}
          aria-label="Fechar mensagem"
          className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center text-cacau-400 transition-colors hover:text-cacau-900"
        >
          <X size={15} strokeWidth={2} />
        </button>
        <p className="font-display text-[1.05rem] leading-tight">Bateu a vontade de um doce?</p>
        <p className="mt-1 text-[12.5px] leading-snug text-cacau-600">
          Peça aqui pelo site em 1 minuto ou chame no WhatsApp. Atendimento das{' '}
          <strong className="font-semibold text-cacau-900">{SITE.horario}</strong>.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <a
          href={linkWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fazer pedido pelo WhatsApp"
          className="grid h-12 w-12 place-items-center rounded-full bg-[#1F9D55] text-white shadow-[0_8px_24px_-8px_rgba(26,15,10,0.55)] transition-transform duration-300 ease-suave hover:scale-105"
        >
          <IconeWhatsApp className="h-6 w-6" />
        </a>
        <a
          href={linkPedido()}
          aria-label="Fazer pedido pelo site"
          className="group relative flex h-14 items-center gap-2 rounded-full bg-cereja-500 pl-5 pr-6 text-[13px] font-bold uppercase tracking-[0.12em] text-creme-50 shadow-[0_8px_24px_-8px_rgba(26,15,10,0.55)] transition-transform duration-300 ease-suave hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-cereja-500 opacity-20 [animation-duration:2.8s]" />
          <ShoppingBag size={20} strokeWidth={2} className="relative" />
          <span className="relative">Fazer pedido</span>
        </a>
      </div>
    </div>
  );
}
