const PROCESS_STEPS = [
  {
    step: 'Крок 1',
    number: '01',
    title: 'Коротке обговорення',
    description:
      'Ви розповідаєте простими словами, що потрібно автоматизувати або який сайт створити.',
  },
  {
    step: 'Крок 2',
    number: '02',
    title: 'Прототип та оцінка',
    description:
      'Погоджуємо структуру, терміни та фіксовану вартість.',
  },
  {
    step: 'Крок 3',
    number: '03',
    title: 'Розробка та тестування',
    description:
      'Створюю систему, підключаю таблиці та інтеграції, ви перевіряєте роботу.',
  },
  {
    step: 'Крок 4',
    number: '04',
    title: 'Запуск і підтримка',
    description:
      'Передаю готову систему, допомагаю підключити на телефони та ПК співробітників.',
  },
] as const;

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700">Етапи співпраці</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl text-balance">
            Як ми працюємо
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.number}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold text-emerald-700">{item.step}</span>
                <span className="font-mono-nums text-2xl font-bold tracking-tight text-slate-300">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
