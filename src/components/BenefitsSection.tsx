import {Wallet, Table2, Smartphone, SlidersHorizontal} from 'lucide-react';

const BENEFITS = [
  {
    icon: Wallet,
    metric: '0 грн',
    title: '0 грн абонплати',
    description:
      'Ви платите один раз за розробку, а не щомісяця за кожного працівника.',
  },
  {
    icon: Table2,
    metric: '100%',
    title: 'Повний контроль над даними',
    description:
      'Уся база зберігається у ваших Google Таблицях — зручно дивитися, вивантажувати і редагувати.',
  },
  {
    icon: Smartphone,
    metric: 'PWA',
    title: 'Працює як мобільний додаток (PWA)',
    description:
      'Встановлюється на Android, iPhone та комп’ютер без Play Market чи App Store.',
  },
  {
    icon: SlidersHorizontal,
    metric: '1:1',
    title: 'Програма підлаштовується під вас',
    description:
      'Жодних зайвих кнопок — лише ті функції, які реально потрібні вашій команді.',
  },
] as const;

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-slate-900 py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-400">Економія та незалежність</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl text-balance">
            Чому це вигідніше за готові сервіси
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/50 p-6 transition-colors duration-150 hover:border-emerald-700/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono-nums text-xs font-semibold text-emerald-400">
                    {benefit.metric}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-[0.01em] text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed tracking-[0.01em] text-slate-300">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
