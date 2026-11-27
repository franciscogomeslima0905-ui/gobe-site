import { Instagram } from 'lucide-react';
import Logo from '../ui/Logo';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { NAV, SITE } from '../../config/site';
import { linkWhatsApp } from '../../utils/whatsapp';

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="textura bg-cacau-950 text-creme-200">
      <div className="container-site grid gap-12 py-16 sm:py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo claro />
          <p className="mt-6 max-w-sm font-display text-[1.1rem] font-light italic leading-relaxed text-creme-200/75">
            {SITE.frase}
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="md:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-label text-rosa-400">Navegação</p>
          <ul className="mt-5 space-y-3">
            {NAV.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-[14px] text-creme-200/75 transition-colors hover:text-creme-50">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-label text-rosa-400">Pedidos</p>
          <ul className="mt-5 space-y-4">
            <li>
              <a
                href={linkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[14px] text-creme-200/85 transition-colors hover:text-creme-50"
              >
                <IconeWhatsApp className="h-[18px] w-[18px] text-rosa-300" />
                {SITE.whatsappExibicao}
              </a>
            </li>
            <li>
              {SITE.instagram ? (
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-[14px] text-creme-200/85 transition-colors hover:text-creme-50"
                >
                  <Instagram size={18} strokeWidth={1.5} className="text-rosa-300" />
                  {SITE.instagramUsuario}
                </a>
              ) : (
                <span className="inline-flex items-center gap-3 text-[14px] text-creme-200/50">
                  <Instagram size={18} strokeWidth={1.5} />
                  Instagram em breve
                </span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-creme-100/10">
        <div className="container-site flex flex-col gap-2 pb-24 pt-6 sm:py-6 text-[12px] text-creme-200/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ano} GOBÊ Confeitaria · {SITE.assinatura}. Todos os direitos reservados.
          </p>
          <p className="font-display italic">Feito com carinho, um doce de cada vez.</p>
        </div>
      </div>
    </footer>
  );
}
