import {LayoutGrid, Globe, ShoppingBag, Workflow} from 'lucide-react';

const SERVICES = [
  {
    number: '01',
    icon: LayoutGrid,
    title: 'Індивідуальні CRM та ERP-системи',
    description:
      'Облік замовлень, клієнтів, фінансів, зарплат і процесів для СТО, магазинів, салонів краси та сфери послуг.',
  },
  {
    number: '02',
    icon: Globe,
    title: 'Сайти-візитки та лендінги',
    description:
      'Швидкі посадкові сторінки з високою конверсією для залучення клієнтів із реклами та соцмереж.',
  },
  {
    number: '03',
    icon: ShoppingBag,
    title: 'Інтернет-магазини та каталоги',
    description:
      'Онлайн-вітрини з підбором товарів, актуальними цінами та автоматичною синхронізацією залишків.',
  },
  {
    number: '04',
    icon: Workflow,
    title: 'Інтеграції та автоматизація',
    description:
      'Підключення Google Таблиць, API постачальників, SMS-нагадувань клієнтам, онлайн-оплат (IBAN, Monobank, Приват24) та генерації PDF-документів.',
  },
] as const;

export function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700">Напрямки розробки</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl text-balance">
            Чим я можу допомогти вашому бізнесу
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.number}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-nums text-sm font-semibold text-slate-400">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
