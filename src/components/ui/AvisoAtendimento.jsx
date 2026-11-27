import { CalendarClock, Clock } from 'lucide-react';
import { SITE } from '../../config/site';

/** Horário de atendimento e aviso de antecedência, em destaque. */
export default function AvisoAtendimento({ className = '' }) {
  return (
    <div
      role="note"
      className={`grid border-l-4 border-cereja-500 bg-creme-50 text-left text-cacau-900 sm:grid-cols-[auto_1fr] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-cacau-900/10 px-4 py-3.5 sm:border-b-0 sm:border-r sm:px-5">
        <Clock size={20} strokeWidth={2} className="shrink-0 text-cereja-500" />
        <p className="text-[14px] leading-snug">
          <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-cereja-500">
            Atendimento
          </span>
          <strong className="font-display text-[1.15rem] font-semibold">{SITE.horario}</strong>
        </p>
      </div>
      <div className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
        <CalendarClock size={20} strokeWidth={2} className="shrink-0 text-cereja-500" />
        <p className="text-[13.5px] leading-snug sm:text-[14px]">{SITE.antecedencia}</p>
      </div>
    </div>
  );
}
