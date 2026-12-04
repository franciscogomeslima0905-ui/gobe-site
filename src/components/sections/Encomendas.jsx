import { Building2, Cake, Gift } from 'lucide-react';
import { SITE } from '../../config/site';
import Revelar from '../ui/Revelar';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { linkWhatsApp } from '../../utils/whatsapp';

const OCASIOES = [
  { icone: Gift, titulo: 'Natal e fim de ano', texto: 'Presenteie quem você ama com brownies e combos.' },
  { icone: Cake, titulo: 'Aniversários e festas', texto: 'Brownies e mini brownies para a sua comemoração.' },
  { icone: Building2, titulo: 'Empresas e confraternizações', texto: 'Mimos para a equipe, clientes ou o amigo secreto.' },
];

/** Encomendas para datas especiais (pedido combinado pelo WhatsApp) */
export default function Encomendas() {
  return (
    <section id="encomendas" className="bg-creme-50 py-20 sm:py-24">
      <div className="container-site">
        <Revelar className="max-w-2xl">
          <span className="rotulo text-cereja-500">Encomendas</span>
          <h2 className="titulo-secao mt-5 text-cacau-900">Tem uma data especial chegando?</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-cacau-700">
            Fazemos encomendas em maior quantidade para presentes e eventos. Conte pra gente a data e
            quantas pessoas, e montamos tudo do seu jeito.
          </p>
        </Revelar>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {OCASIOES.map((o, i) => (
            <Revelar key={o.titulo} atraso={i * 100} className="bg-creme-100 p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-rosa-300 text-cereja-600">
                <o.icone size={22} strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-[1.4rem] leading-tight text-cacau-900">{o.titulo}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-cacau-700">{o.texto}</p>
            </Revelar>
          ))}
        </div>

        <Revelar className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-cacau-600">{SITE.antecedencia} Para encomendas grandes, fale com a gente com alguns dias de antecedência.</p>
          <a
            href={linkWhatsApp('Olá! Vim pelo site da GOBÊ e quero fazer uma encomenda para uma data especial. Data: ___  Quantidade: ___')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-escuro shrink-0 hover:!bg-[#1F9D55]"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Fazer uma encomenda
          </a>
        </Revelar>
      </div>
    </section>
  );
}
