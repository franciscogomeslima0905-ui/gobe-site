// =============================================================
//  DECORAÇÃO DE NATAL (só enfeite, não mexe no cardápio)
//  Aparece sozinha de 1º de dezembro a 6 de janeiro e some depois.
//  Para desligar antes: troque ATIVO_MANUAL para false.
// =============================================================
import { SITE } from '../../config/site';

const ATIVO_MANUAL = true;

/** Está na época de Natal? (horário de Tramandaí - RS) */
export function epocaDeNatal() {
  if (!ATIVO_MANUAL) return false;
  const [mes, dia] = new Intl.DateTimeFormat('en-CA', { timeZone: SITE.fusoHorario, month: '2-digit', day: '2-digit' })
    .format(new Date())
    .split('-')
    .map(Number);
  return mes === 12 || (mes === 1 && dia <= 6);
}

const CORES = ['#E8384F', '#F5C542', '#3DBE7A', '#F3B4D0'];

/* ---------------- Varal de luzinhas ---------------- */
function TrechoVaral({ indice }) {
  // curva do fio: y = 4 + 72·t·(1−t)
  const lampadas = [0.2, 0.5, 0.8].map((t, i) => ({ x: 200 * t, y: 4 + 72 * t * (1 - t), cor: CORES[(indice * 3 + i) % CORES.length], i }));
  return (
    <svg viewBox="0 0 200 44" width="200" height="44" className="shrink-0" aria-hidden="true">
      <path d="M0 4 Q100 40 200 4" fill="none" stroke="#4C7A5C" strokeWidth="1.6" />
      {lampadas.map((l) => (
        <g key={l.i} transform={`translate(${l.x} ${l.y})`}>
          <rect x="-2.5" y="-1" width="5" height="5" rx="1" fill="#3A4A3F" />
          <ellipse
            cx="0"
            cy="10"
            rx="4.6"
            ry="7"
            fill={l.cor}
            className="natal-piscar"
            style={{ animationDelay: `${((indice * 3 + l.i) % 7) * 0.35}s`, color: l.cor }}
          />
        </g>
      ))}
    </svg>
  );
}

function Varal({ className = '' }) {
  return (
    <div className={`pointer-events-none flex overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <TrechoVaral key={i} indice={i} />
      ))}
    </div>
  );
}

/* ---------------- Árvore com luzinhas ---------------- */
function Arvore({ className = '', atraso = 0 }) {
  const bolinhas = [
    [60, 52], [48, 66], [72, 70], [40, 92], [62, 96], [82, 90],
    [32, 120], [52, 124], [74, 126], [92, 118],
  ];
  return (
    <svg viewBox="0 0 120 170" className={`pointer-events-none ${className}`} aria-hidden="true">
      <rect x="52" y="140" width="16" height="22" rx="2" fill="#5C3A28" />
      <polygon points="60,40 100,100 20,100" fill="#1E5B3A" />
      <polygon points="60,62 110,132 10,132" fill="#236B44" />
      <polygon points="60,22 88,70 32,70" fill="#2A7A4E" />
      <polygon points="60,84 116,148 4,148" fill="#1E5B3A" />
      {/* festão dourado */}
      <path d="M36 66 Q60 78 86 64 M26 98 Q60 112 96 96 M18 130 Q60 146 104 128" fill="none" stroke="#F5C542" strokeWidth="2" strokeDasharray="1 4" strokeLinecap="round" />
      {bolinhas.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3.6"
          fill={CORES[i % CORES.length]}
          className="natal-piscar"
          style={{ animationDelay: `${atraso + (i % 5) * 0.45}s`, color: CORES[i % CORES.length] }}
        />
      ))}
      {/* estrela */}
      <polygon
        points="60,4 64.5,15 76,15 66.8,22 70.4,33 60,26.5 49.6,33 53.2,22 44,15 55.5,15"
        fill="#F5C542"
        className="natal-brilho"
      />
    </svg>
  );
}

/* ---------------- Renas puxando o trenó ---------------- */
function Rena({ x = 0 }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="30" cy="22" rx="14" ry="6.5" />
      <path d="M40 19 Q45 14 47 9" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="48" cy="9" r="4" />
      <ellipse cx="52.5" cy="10.5" rx="3.2" ry="2.2" />
      <path d="M46 6 L43 0 M44.6 3 L41 1.5 M49 6 L51.5 0 M50.4 3 L54 1.6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M21 26 L16 35 M25 27 L24 37 M36 27 L39 36 M40 25 L46 32" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M16.5 19.5 L12 17" strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Treno({ className = '' }) {
  return (
    <div className={`natal-voar pointer-events-none absolute ${className}`} aria-hidden="true">
      <svg viewBox="0 0 230 44" className="h-full w-full" fill="#F5EDE2" stroke="#F5EDE2">
        <Rena x={120} />
        <Rena x={168} />
        {/* rédea */}
        <path d="M86 20 Q120 26 140 22 Q170 26 188 22" fill="none" strokeWidth="0.8" />
        {/* trenó */}
        <path d="M18 18 L86 18 Q92 18 90 26 L86 34 L26 34 Q16 34 16 26 Z" />
        <path d="M8 40 L94 40 Q102 40 100 34" fill="none" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M30 34 L28 40 M76 34 L78 40" strokeWidth="2" />
        {/* presentes */}
        <rect x="28" y="8" width="16" height="12" fill="#E8384F" stroke="none" />
        <rect x="46" y="4" width="14" height="16" fill="#3DBE7A" stroke="none" />
        <rect x="62" y="10" width="14" height="10" fill="#F5C542" stroke="none" />
      </svg>
    </div>
  );
}

/* ---------------- Neve leve ---------------- */
const FLOCOS = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 100,
  tamanho: 2 + ((i * 7) % 4),
  duracao: 9 + ((i * 5) % 9),
  atraso: -((i * 13) % 17),
}));

function Neve() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {FLOCOS.map((f, i) => (
        <span
          key={i}
          className="natal-neve absolute top-0 rounded-full bg-creme-50"
          style={{
            left: `${f.left}%`,
            width: f.tamanho,
            height: f.tamanho,
            animationDuration: `${f.duracao}s`,
            animationDelay: `${f.atraso}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Tudo junto, para usar dentro da abertura (Hero) */
export default function NatalDecoracao() {
  if (!epocaDeNatal()) return null;
  return (
    <>
      <Neve />
      <Varal className="absolute inset-x-0 top-[66px] z-[1]" />
      <Treno className="top-[22%] h-10 w-48 sm:h-12 sm:w-60" />
      <Arvore className="absolute -left-2 bottom-14 z-[1] w-20 opacity-95 sm:left-4 sm:w-32 lg:left-10 lg:w-40" />
      <Arvore className="absolute -right-2 bottom-14 z-[1] w-16 opacity-90 sm:right-6 sm:w-28 lg:right-12 lg:w-32" atraso={0.6} />
    </>
  );
}
