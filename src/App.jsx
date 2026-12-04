import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WhatsAppFlutuante from './components/layout/WhatsAppFlutuante';
import Hero from './components/sections/Hero';
import FaixaQualidade from './components/sections/FaixaQualidade';
import Cardapio from './components/sections/Cardapio';
import Sobre from './components/sections/Sobre';
import Contato from './components/sections/Contato';
import AvisoPedido from './components/layout/AvisoPedido';
import ComoPedir from './components/sections/ComoPedir';
import Fidelidade from './components/sections/Fidelidade';
import Avaliacoes from './components/sections/Avaliacoes';
import Encomendas from './components/sections/Encomendas';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ComoPedir />
        <FaixaQualidade />
        <Cardapio />
        <Fidelidade />
        <Avaliacoes />
        <Encomendas />
        <Sobre />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFlutuante />
      <AvisoPedido />
    </>
  );
}
