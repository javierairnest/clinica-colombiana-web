interface Props {
  slug: string;
  size?: number;
  className?: string;
}

export function ServiceIcon({ slug, size = 22, className = '' }: Props) {
  const base = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.5',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
  };

  switch (slug) {
    case 'rehabilitacion-oral':
      return (
        <svg {...base}>
          {/* Crown — restoration & transformation */}
          <path d="M4 19h16" />
          <path d="M5 19V11l3.5 4.5L12 6l3.5 9.5L19 11v8" />
        </svg>
      );
    case 'implantologia':
      return (
        <svg {...base}>
          {/* Implant post — permanent fixture */}
          <circle cx="12" cy="5" r="3" />
          <line x1="12" y1="8" x2="12" y2="21" />
          <line x1="9" y1="12" x2="15" y2="12" />
          <line x1="9.5" y1="16.5" x2="14.5" y2="16.5" />
        </svg>
      );
    case 'endodoncia':
      return (
        <svg {...base}>
          {/* Shield with check — nerve protection */}
          <path d="M12 2L4 5.5V11c0 5.2 3.6 9.2 8 10.5 4.4-1.3 8-5.3 8-10.5V5.5L12 2z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'periodoncia':
      return (
        <svg {...base}>
          {/* Leaf — gum tissue, natural health */}
          <path d="M6.5 20C5.5 12.5 9 5.5 19.5 4 18 10.5 13.5 17.5 6.5 20z" />
          <path d="M6.5 20C8.5 15.5 11.5 11.5 16.5 8.5" />
        </svg>
      );
    case 'ortodoncia':
      return (
        <svg {...base}>
          {/* Alignment sliders — precision, correction */}
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
          <circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" />
          <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
          <circle cx="9" cy="18" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <circle cx="12" cy="17" r="0.5" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
