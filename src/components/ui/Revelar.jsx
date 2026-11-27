import { useEffect, useRef } from 'react';

/**
 * Faz o conteúdo aparecer suavemente quando entra na tela.
 * Uso: <Revelar atraso={120}>...</Revelar>
 */
export default function Revelar({ as: Tag = 'div', atraso = 0, className = '', children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      el.classList.add('visivel');
      return;
    }

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.classList.add('visivel');
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`revelar ${className}`}
      style={{ '--atraso': `${atraso}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
