import type { Show } from '../types';

function initials(title: string): string {
  return title
    .split(' ')
    .filter((w) => w.length > 0 && !['&', 'the', 'of'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}

export function Poster({
  show,
  size = 'md',
  className = '',
}: {
  show: Show;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'w-14 h-20 text-sm rounded-lg',
    md: 'w-24 h-36 text-xl rounded-xl',
    lg: 'w-full aspect-[2/3] text-4xl rounded-2xl',
  } as const;

  return (
    <div
      className={`${sizes[size]} ${className} flex shrink-0 items-center justify-center font-bold text-white/90 shadow-lg select-none`}
      style={{
        background: `linear-gradient(155deg, ${show.gradient[0]}, ${show.gradient[1]})`,
      }}
      title={show.title}
    >
      {initials(show.title)}
    </div>
  );
}
