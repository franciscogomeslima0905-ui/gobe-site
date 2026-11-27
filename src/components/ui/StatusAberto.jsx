import { useEffect, useState } from 'react';
import { SITE } from '../../config/site';

/** Hora e minuto atuais no fuso de Tramandaí - RS, independente de onde o visitante está. */
function horaLocal() {
  const partes = new Intl.DateTimeFormat('pt-BR', {
    timeZone: SITE.fusoHorario,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const h = Number(partes.find((p) => p.type === 'hour').value);
  const m = Number(partes.find((p) => p.type === 'minute').value);
  return h + m / 60;
}

function estaAberto() {
  const agora = horaLocal();
  return agora >= SITE.horaAbertura && agora < SITE.horaFechamento;
}

/** Selo cinza arredondado: "Aberto agora" (bolinha verde) ou "Fechado agora" (bolinha vermelha). */
export default function StatusAberto({ className = '' }) {
  const [aberto, setAberto] = useState(estaAberto);

  // Atualiza a cada 30 segundos, para mudar sozinho às 9h e às 18h
  useEffect(() => {
    const t = setInterval(() => setAberto(estaAberto()), 30000);
    return () => clearInterval(t);
  }, []);

  const cor = aberto ? 'bg-[#22A55B]' : 'bg-[#D93636]';

  return (
    <p
      role="status"
      className={`inline-flex items-center gap-2.5 rounded-full bg-[#E6E4E1] px-4 py-2 text-[13px] font-semibold text-[#2B2B2B] ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {aberto && (
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${cor} opacity-60`} />
        )}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${cor}`} />
      </span>
      {aberto ? 'Aberto agora' : 'Fechado agora'}
      <span className="font-normal text-[#5E5E5E]">
        · {aberto ? `fecha às ${SITE.horaFechamento}h` : `abre às ${SITE.horaAbertura}h`}
      </span>
    </p>
  );
}
