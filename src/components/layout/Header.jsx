import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import Logo from '../ui/Logo';
import IconeWhatsApp from '../ui/IconeWhatsApp';
import { NAV } from '../../config/site';
import { linkPedido, linkWhatsApp } from '../../utils/whatsapp';

export default function Header() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // Trava a rolagem da página com o menu mobile aberto
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [aberto]);

  const escuro = !rolou && !aberto;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-suave ${
        rolou
          ? 'border-b border-cacau-900/10 bg-creme-100/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-site flex h-[72px] items-center justify-between">
        <a href="#inicio" aria-label="GOBÊ Confeitaria — voltar ao início" onClick={() => setAberto(false)}>
          <Logo claro={escuro} />
        </a>

        <nav aria-label="Menu principal" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-9">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`group relative py-2 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                    escuro ? 'text-creme-100/85 hover:text-creme-50' : 'text-cacau-800 hover:text-cacau-950'
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-rosa-500 transition-transform duration-300 ease-suave group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={linkPedido()}
            className="inline-flex items-center gap-2 bg-cereja-500 px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-creme-50 transition-colors hover:bg-cereja-600 sm:px-5"
          >
            <ShoppingBag size={16} strokeWidth={2} />
            <span className="sm:hidden">Pedir</span>
            <span className="hidden sm:inline">Fazer pedido</span>
          </a>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            className={`grid h-11 w-11 place-items-center lg:hidden ${escuro ? 'text-creme-50' : 'text-cacau-900'}`}
          >
            {aberto ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`fixed inset-x-0 bottom-0 top-[72px] bg-creme-100 transition-all duration-500 ease-suave lg:hidden ${
          aberto ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Menu mobile" className="container-site flex h-full flex-col pb-10 pt-6">
          <ul className="divide-y divide-cacau-900/10 border-y border-cacau-900/10">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setAberto(false)}
                  className="flex items-baseline justify-between py-5"
                >
                  <span className="font-display text-[1.75rem] font-light">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-2.5">
            <a href={linkPedido()} className="btn-primario w-full">
              <ShoppingBag size={18} strokeWidth={2} />
              Fazer meu pedido
            </a>
            <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="btn-escuro w-full">
              <IconeWhatsApp className="h-5 w-5" />
              Peça pelo WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
