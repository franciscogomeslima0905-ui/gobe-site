import { ArrowRight, Bike, CalendarCheck, CakeSlice, Send, ShoppingBag, Users } from 'lucide-react';
import { SITE } from '../../config/site';
import Revelar from '../ui/Revelar';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { linkPedido, linkWhatsApp } from '../../utils/whatsapp';

const PASSOS = [
  { icone: CakeSlice, titulo: 'Escolha', texto: 'seus brownies' },
  { icone: CalendarCheck, titulo: 'Marque', texto: 'o dia e a entrega' },
  { icone: Send, titulo: 'Envie', texto: 'e pronto!' },
];

/** Seção que mostra com clareza as duas formas de fazer o pedido */
export default function ComoPedir() {
  return (
    <section id="como-pedir" className="relative z-10 -mt-10 pb-6 sm:-mt-14">
      <div className="container-site">
        <Revelar className="grid gap-4 lg:grid-cols-5">
          {/* Pedido pelo site — destaque */}
          <div className="relative overflow-hidden bg-cereja-500 p-6 text-creme-50 shadow-[0_24px_48px_-24px_rgba(26,15,10,0.6)] sm:p-10 lg:col-span-3">
            <span className="inline-block bg-creme-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-cereja-600">
              Mais rápido
            </span>
            <h2 className="mt-4 font-display text-[2rem] font-normal leading-[1.05] sm:text-[2.6rem]">
              Faça seu pedido aqui no site
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-creme-100/85">
              Leva menos de 1 minuto e o pedido chega direto para a gente. Depois confirmamos tudo com você.
            </p>
            <p className="mt-4 inline-block bg-creme-50/15 px-3 py-2 text-[13.5px] font-semibold text-creme-50">
              🎉 Primeira compra pelo site? Ganhe 5% de desconto automático!
            </p>

            <ol className="mt-7 grid grid-cols-3 gap-2 sm:gap-4">
              {PASSOS.map((p, i) => (
                <li key={p.titulo} className="bg-creme-50/10 px-2 py-4 text-center sm:px-4">
                  <span className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-creme-50 text-cereja-500">
                    <p.icone size={20} strokeWidth={1.75} />
                  </span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-creme-200/70">{i + 1}º passo</span>
                  <span className="mt-1 block font-display text-[1.15rem] leading-tight sm:text-[1.3rem]">{p.titulo}</span>
                  <span className="block text-[12.5px] text-creme-100/80">{p.texto}</span>
                </li>
              ))}
            </ol>

            <a
              href={linkPedido()}
              className="mt-7 flex w-full items-center justify-center gap-3 bg-creme-50 px-6 py-5 text-[14px] font-bold uppercase tracking-[0.14em] text-cereja-600 transition-transform duration-300 ease-suave hover:scale-[1.01] active:scale-[0.99]"
            >
              <ShoppingBag size={20} strokeWidth={2} />
              Fazer meu pedido
              <ArrowRight size={18} strokeWidth={2} className="seta" />
            </a>
          </div>

          {/* Pedido pelo WhatsApp */}
          <div className="flex flex-col justify-between bg-creme-50 p-6 ring-1 ring-cacau-900/10 sm:p-10 lg:col-span-2">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1F9D55] text-white">
                <IconeWhatsApp className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-[1.7rem] font-normal leading-tight text-cacau-900 sm:text-[2rem]">
                Prefere conversar?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-cacau-700">
                Peça pelo WhatsApp, tire dúvidas ou monte uma seleção especial de doces.
              </p>
            </div>
            <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn-escuro mt-8 w-full hover:!bg-[#1F9D55]">
              <IconeWhatsApp className="h-5 w-5" />
              Pedir pelo WhatsApp
            </a>
          </div>
        </Revelar>

        {/* Grupo do WhatsApp */}
        {SITE.grupoWhatsApp && (
          <Revelar>
            <a
              href={SITE.grupoWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex items-center gap-4 bg-[#1F8F4E] p-5 text-white transition-colors duration-300 hover:bg-[#177A41] sm:px-8"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15">
                <Users size={20} strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Entre no grupo da GOBÊ no WhatsApp</span>
                <span className="block text-[13px] text-white/80">Novidades, combos e promoções em primeira mão 🍫</span>
              </span>
              <span className="hidden shrink-0 text-[12px] font-bold uppercase tracking-[0.18em] sm:block">Entrar</span>
              <ArrowRight size={18} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Revelar>
        )}

        {/* Área e taxa de entrega */}
        <Revelar className="mt-4 flex items-start gap-4 bg-creme-50 p-5 ring-1 ring-cacau-900/10 sm:items-center sm:px-8">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rosa-300 text-cereja-600">
            <Bike size={20} strokeWidth={1.75} />
          </span>
          <p className="text-[14px] leading-relaxed text-cacau-700">
            <strong className="font-semibold text-cacau-900">Entregamos em {SITE.entrega.cidades}</strong>
            <span className="text-cacau-500"> · </span>
            taxa de <strong className="font-semibold text-cereja-600">{SITE.entrega.taxa}</strong>
            <span className="block text-[13px] text-cacau-500">Bairros: {SITE.entrega.bairros}.</span>
          </p>
        </Revelar>
      </div>
    </section>
  );
}
