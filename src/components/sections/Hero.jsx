import { ArrowRight, ArrowDown, ShoppingBag } from 'lucide-react';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import AvisoAtendimento from '../ui/AvisoAtendimento';
import ProximaEntrega from '../ui/ProximaEntrega';
import NatalDecoracao, { epocaDeNatal } from '../ui/NatalDecoracao';
import { linkPedido, linkWhatsApp } from '../../utils/whatsapp';

export default function Hero() {
  const natal = epocaDeNatal();
  return (
    <section
      id="inicio"
      className="textura relative flex min-h-[88svh] flex-col overflow-hidden bg-cacau-900 text-creme-100"
    >
      {/* Enfeites de Natal (somem sozinhos depois do dia 6 de janeiro) */}
      <NatalDecoracao />

      {/* Aviso bem visível logo na abertura */}
      <div className={`container-site relative z-10 ${natal ? 'pt-[124px] sm:pt-[132px]' : 'pt-[88px] sm:pt-[96px]'}`}>
        <div className="mb-4 flex justify-center">
          <ProximaEntrega />
        </div>
        <AvisoAtendimento className="mx-auto max-w-3xl" />
      </div>

      <div className="container-site relative z-10 flex flex-1 items-center py-16 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">

          <h1 className="font-display text-[2.7rem] font-light leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[5.2rem]">
            Pequenos momentos,{' '}
            <em className="font-normal italic text-rosa-300">grandes experiências</em> de sabor.
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-[15px] leading-relaxed text-creme-200/80 sm:text-[17px]">
            Doces preparados com carinho, ingredientes selecionados e qualidade em cada detalhe.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={linkPedido()} className="btn-primario !py-5 text-[14px]">
              <ShoppingBag size={18} strokeWidth={2} />
              Fazer meu pedido
              <ArrowRight size={16} strokeWidth={2} className="seta" />
            </a>
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-contorno-claro"
            >
              <IconeWhatsApp className="h-[18px] w-[18px]" />
              Peça pelo WhatsApp
            </a>
          </div>
          <a href="#cardapio" className="mt-6 inline-block text-[13px] font-semibold uppercase tracking-[0.14em] text-creme-200/70 underline-offset-4 hover:text-creme-50 hover:underline">
            Ver o cardápio
          </a>
        </div>
      </div>

      <a
        href="#cardapio"
        aria-label="Rolar até o cardápio"
        className="relative z-10 mx-auto mb-8 hidden text-creme-200/50 transition-colors hover:text-creme-50 sm:block"
      >
        <ArrowDown size={20} strokeWidth={1.5} className="animate-bounce [animation-duration:2.4s]" />
      </a>
    </section>
  );
}
