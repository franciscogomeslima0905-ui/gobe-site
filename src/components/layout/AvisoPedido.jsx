import { useEffect, useRef, useState } from 'react';
import { CalendarClock, Clock, X } from 'lucide-react';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { SITE } from '../../config/site';

/**
 * Aviso exibido antes de abrir o WhatsApp.
 * Intercepta o clique em QUALQUER link do WhatsApp (wa.me) do site,
 * mostra o horário e a regra de antecedência e só então segue para a conversa.
 */
export default function AvisoPedido() {
  const [pedido, setPedido] = useState(null); // { link, produto }
  const botaoRef = useRef(null);

  useEffect(() => {
    const aoClicar = (e) => {
      const link = e.target.closest?.('a[href*="wa.me/"]');
      if (!link || link.dataset.confirmado === 'true') return;
      e.preventDefault();
      setPedido({ link: link.href, produto: link.dataset.produto || '' });
    };
    document.addEventListener('click', aoClicar, true);
    return () => document.removeEventListener('click', aoClicar, true);
  }, []);

  useEffect(() => {
    if (!pedido) return;
    const aoTeclar = (e) => e.key === 'Escape' && setPedido(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', aoTeclar);
    botaoRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', aoTeclar);
    };
  }, [pedido]);

  if (!pedido) return null;
  const fechar = () => setPedido(null);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-cacau-950/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={fechar}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="aviso-pedido-titulo"
        onClick={(e) => e.stopPropagation()}
        className="aviso-entrada relative w-full max-w-md bg-creme-50 px-6 pb-6 pt-7 text-cacau-900 sm:px-8 sm:pb-8"
      >
        <button
          type="button"
          onClick={fechar}
          aria-label="Fechar"
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center text-cacau-500 transition-colors hover:text-cacau-900"
        >
          <X size={22} strokeWidth={1.5} />
        </button>

        <h2 id="aviso-pedido-titulo" className="pr-8 font-display text-[1.7rem] font-normal leading-tight">
          Antes de fazer seu pedido
        </h2>
        {pedido.produto && (
          <p className="mt-2 text-[14px] text-cacau-600">
            Produto escolhido: <strong className="font-semibold text-cacau-900">{pedido.produto}</strong>
          </p>
        )}

        <ul className="mt-6 divide-y divide-cacau-900/10 border-y border-cacau-900/10">
          <li className="flex gap-3 py-4">
            <Clock size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-cereja-500" />
            <p className="text-[15px] leading-snug">
              Nosso horário de atendimento é das <strong className="font-semibold">{SITE.horario}</strong>.
            </p>
          </li>
          <li className="flex gap-3 py-4">
            <CalendarClock size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-cereja-500" />
            <p className="text-[15px] leading-snug">{SITE.antecedencia}</p>
          </li>
        </ul>

        <div className="mt-6 flex flex-col gap-2.5">
          <a
            ref={botaoRef}
            href={pedido.link}
            target="_blank"
            rel="noopener noreferrer"
            data-confirmado="true"
            onClick={() => setTimeout(fechar, 0)}
            className="btn-primario w-full"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Entendi, ir para o WhatsApp
          </a>
          <button
            type="button"
            onClick={fechar}
            className="py-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-cacau-600 transition-colors hover:text-cacau-900"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
