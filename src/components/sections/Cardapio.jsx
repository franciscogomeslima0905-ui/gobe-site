import { useEffect, useState } from 'react';
import Revelar from '../ui/Revelar';
import CartaoProduto from '../menu/CartaoProduto';
import { useCardapio } from '../../hooks/useCardapio';

export default function Cardapio() {
  const CATEGORIAS = useCardapio(); // preços e produtos ativos vêm do sistema
  const [ativa, setAtiva] = useState(CATEGORIAS[0]?.id);

  // Destaca a categoria visível na barra de navegação
  useEffect(() => {
    const blocos = CATEGORIAS.map((c) => document.getElementById(`categoria-${c.id}`)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtiva(e.target.dataset.categoria);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    blocos.forEach((b) => observer.observe(b));
    return () => observer.disconnect();
  }, [CATEGORIAS]);

  return (
    <section id="cardapio" className="bg-creme-100 pb-20 pt-20 sm:pb-28 sm:pt-28">
      <div className="container-site">
        <Revelar className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="titulo-secao">
              Escolha o seu pequeno prazer do dia.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-cacau-700 lg:col-span-5 lg:justify-self-end">
            Toque em <strong className="font-semibold text-cacau-900">“Pedir agora”</strong>, escolha o dia e
            pronto: o pedido chega direto para a gente. Se preferir, peça pelo WhatsApp.
          </p>
        </Revelar>
      </div>

      {/* Navegação entre categorias (aparece quando houver mais de uma) */}
      {CATEGORIAS.length > 1 && (
      <nav
        aria-label="Categorias do cardápio"
        className="sticky top-[72px] z-30 mt-12 border-y border-cacau-900/10 bg-creme-100/95 backdrop-blur-md"
      >
        <div className="container-site">
          <ul className="sem-scrollbar -mx-1 flex gap-1 overflow-x-auto">
            {CATEGORIAS.map((c, i) => (
              <li key={c.id} className="shrink-0">
                <a
                  href={`#categoria-${c.id}`}
                  className={`relative flex items-baseline gap-2.5 px-4 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    ativa === c.id ? 'text-cacau-900' : 'text-cacau-500 hover:text-cacau-800'
                  }`}
                >
                  {c.nome}
                  <span
                    className={`absolute inset-x-4 bottom-0 h-[2px] bg-cereja-500 transition-transform duration-500 ease-suave ${
                      ativa === c.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      )}

      <div className="container-site">
        {CATEGORIAS.map((categoria, i) => {
          const poucos = categoria.produtos.length <= 2;
          return (
            <div
              key={categoria.id}
              id={`categoria-${categoria.id}`}
              data-categoria={categoria.id}
              className="scroll-mt-[140px] pt-14 sm:pt-20"
            >
              <Revelar className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <div>
                    <h3 className="font-display text-[2rem] font-normal leading-none tracking-[-0.02em] sm:text-[2.6rem]">
                      {categoria.nome}
                    </h3>
                    <p className="mt-2 text-[14px] text-cacau-600">{categoria.chamada}</p>
                  </div>
                </div>
                <span className="hidden h-px flex-1 translate-y-[-14px] bg-cacau-900/15 md:block" />
              </Revelar>

              <div
                className={`grid gap-5 sm:gap-6 ${
                  poucos ? 'md:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-4'
                }`}
              >
                {categoria.produtos.map((produto, j) => (
                  <Revelar key={produto.id} atraso={j * 90} className="h-full min-w-0">
                    <CartaoProduto produto={produto} grande={poucos} />
                  </Revelar>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
