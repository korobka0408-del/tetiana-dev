const FOOTER_LINKS = [
  {label: 'Послуги', href: '#services'},
  {label: 'Портфоліо', href: '#portfolio'},
  {label: 'Переваги', href: '#benefits'},
  {label: 'Як працюємо', href: '#process'},
  {label: 'Контакти', href: '#contacts'},
] as const;

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm text-slate-600">
          © 2026 Tetiana.Dev — Розробка сайтів та CRM-систем під ключ
        </p>

        <nav aria-label="Навігація у підвалі" className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap transition-colors hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
