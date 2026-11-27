import Revelar from '../ui/Revelar';
import { SITE } from '../../config/site';

export default function Sobre() {
  return (
    <section id="sobre" className="bg-creme-200 py-20 sm:py-28">
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
        <Revelar className="lg:col-span-6">
          <h2 className="titulo-secao">
            Muito mais que doces, experiências feitas para marcar momentos.
          </h2>
        </Revelar>

        <Revelar atraso={120} className="lg:col-span-6 lg:pt-3">
          <p className="max-w-xl text-[16px] leading-[1.8] text-cacau-700 sm:text-[17px]">
            Na GOBÊ, acreditamos que os melhores momentos também são feitos de pequenos prazeres. Por
            isso, preparamos cada produto com dedicação, carinho e ingredientes selecionados, buscando
            sempre entregar qualidade e sabor em cada detalhe.
          </p>
          <p className="mt-6 font-display text-[17px] italic text-cacau-600">{SITE.assinatura}</p>
        </Revelar>
      </div>
    </section>
  );
}
