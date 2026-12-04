import { ArrowRight, Instagram, ShoppingBag } from 'lucide-react';
import Revelar from '../ui/Revelar';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { SITE } from '../../config/site';
import { linkPedido, linkWhatsApp } from '../../utils/whatsapp';

export default function Contato() {
  return (
    <section id="contato" className="bg-creme-100 py-20 sm:py-28">
      <div className="container-site">
        <Revelar className="relative overflow-hidden border border-cacau-900/10 bg-creme-50 px-5 py-12 sm:px-12 sm:py-20 lg:px-20">
          {/* Fio decorativo rosa/vermelho */}
          <span aria-hidden="true" className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-rosa-400 to-cereja-500" />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="titulo-secao">
                Bateu a vontade? Seu pedido está a um
                toque de distância.
              </h2>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-cacau-700">
                Faça seu pedido aqui pelo site ou fale com a gente pelo WhatsApp para tirar dúvidas ou
                montar uma seleção especial de doces.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <a
                href={linkPedido()}
                className="group flex items-center justify-between gap-3 bg-cereja-500 p-4 text-creme-50 transition-colors duration-300 hover:bg-cereja-600 sm:gap-4 sm:p-6"
              >
                <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-creme-50/30 sm:h-12 sm:w-12">
                    <ShoppingBag size={22} strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-label text-creme-100/75">Pelo site</span>
                    <span className="mt-1 block whitespace-nowrap font-display text-[1.15rem] font-normal sm:text-[1.45rem]">Fazer meu pedido</span>
                  </span>
                </span>
                <ArrowRight size={20} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={linkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 bg-cacau-900 p-4 text-creme-50 sm:gap-4 sm:p-6 transition-colors duration-300 hover:bg-cereja-500"
              >
                <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12 border border-creme-50/25">
                    <IconeWhatsApp className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-label text-creme-200/70">
                      WhatsApp
                    </span>
                    <span className="mt-1 block whitespace-nowrap font-display text-[1.15rem] font-normal sm:text-[1.45rem]">
                      {SITE.whatsappExibicao}
                    </span>
                  </span>
                </span>
                <ArrowRight size={20} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              {/* Grupo de clientes no WhatsApp */}
              {SITE.grupoWhatsApp && (
                <a
                  href={SITE.grupoWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 bg-[#1F8F4E] p-4 text-white sm:gap-4 sm:p-6 transition-colors duration-300 hover:bg-[#177A41]"
                >
                  <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12 border border-white/30">
                      <IconeWhatsApp className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-label text-white/75">Grupo de clientes</span>
                      <span className="mt-1 block whitespace-nowrap font-display text-[1.15rem] font-normal sm:text-[1.45rem]">Entrar no grupo</span>
                    </span>
                  </span>
                  <ArrowRight size={20} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              )}

              {/* Instagram — preencha SITE.instagram em src/config/site.js */}
              {SITE.instagram ? (
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 border border-cacau-900/15 p-4 sm:gap-4 sm:p-6 transition-colors duration-300 hover:border-cacau-900"
                >
                  <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12 border border-cacau-900/20 text-cereja-500">
                      <Instagram size={22} strokeWidth={1.5} />
                    </span>
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-label text-cacau-500">
                        Instagram
                      </span>
                      <span className="mt-1 block truncate font-display text-[1.15rem] sm:text-[1.3rem]">{SITE.instagramUsuario}</span>
                    </span>
                  </span>
                  <ArrowRight size={20} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              ) : (
                <div className="flex items-center gap-4 border border-dashed border-cacau-900/20 p-6 text-cacau-500">
                  <span className="grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12 border border-cacau-900/15">
                    <Instagram size={22} strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-label">Instagram</span>
                    <span className="mt-1 block font-display text-[1.15rem] italic">Em breve</span>
                  </span>
                </div>
              )}
            </div>
          </div>
        </Revelar>
      </div>
    </section>
  );
}
