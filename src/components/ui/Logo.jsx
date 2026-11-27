/**
 * Logo provisória da GOBÊ (monograma GB + nome).
 * Quando a logo oficial estiver pronta, salve-a em /public/images/logo.svg
 * e troque o conteúdo deste componente por:
 *   <img src="/images/logo.svg" alt="GOBÊ Confeitaria" className="h-10 w-auto" />
 */
export default function Logo({ claro = false, compacto = false, className = '' }) {
  const corTexto = claro ? 'text-creme-50' : 'text-cacau-900';
  const corFio = claro ? 'border-rosa-400/70' : 'border-cacau-900/70';

  return (
    <span className={`inline-flex items-center gap-3 ${corTexto} ${className}`}>
      <span
        aria-hidden="true"
        className={`grid h-10 w-10 shrink-0 place-items-center border ${corFio} font-display text-[17px] font-normal italic tracking-[-0.06em]`}
      >
        GB
      </span>
      {!compacto && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[22px] font-medium tracking-[0.08em]">GOBÊ</span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.42em] opacity-70">
            Confeitaria
          </span>
        </span>
      )}
      <span className="sr-only">GOBÊ Confeitaria</span>
    </span>
  );
}
