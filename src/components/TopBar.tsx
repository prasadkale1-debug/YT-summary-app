import type { ReactNode } from 'react';

export function TopBar({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-app-bg/90 px-4 pb-3 pt-5 backdrop-blur">
      <div className="mx-auto flex max-w-lg items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-text">{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  );
}
