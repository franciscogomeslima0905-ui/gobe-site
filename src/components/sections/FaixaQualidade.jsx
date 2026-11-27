import { Award } from 'lucide-react';

export default function FaixaQualidade() {
  return (
    <aside aria-label="Compromisso com a qualidade" className="border-b border-cacau-900/10 bg-creme-50">
      <div className="container-site flex flex-col items-start gap-4 py-7 sm:flex-row sm:items-center sm:gap-6 sm:py-8">
        <span className="grid h-11 w-11 shrink-0 place-items-center border border-rosa-400 text-cereja-500">
          <Award size={20} strokeWidth={1.5} />
        </span>
        <p className="font-display text-[1.05rem] font-light italic leading-snug text-cacau-800 sm:text-[1.2rem]">
          Na GOBÊ, utilizamos ingredientes das melhores marcas e produtos de alta qualidade para
          proporcionar uma experiência única em cada mordida.
        </p>
      </div>
    </aside>
  );
}
