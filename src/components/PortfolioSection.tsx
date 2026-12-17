import {useState} from 'react';
import {ExternalLink, Wrench} from 'lucide-react';
import {SITE_LINKS} from '../config/links';

const PORTFOLIO_IMAGE_PATH = '/src/assets/images/portfolio_cardream_crm_1797534612470.jpg';

const CASE_MODULES = [
  {
    id: 'scheduler',
    label: 'Планувальник записів',
    detail: 'Календар завантаження постів та майстрів у реальному часі з захистом від накладок.',
  },
  {
    id: 'orders',
    label: 'Наряд-замовлення',
    detail: 'Повний цикл робіт по авто: діагностика, підбір запчастин, статус виконання та розрахунок вартості.',
  },
  {
    id: 'warehouse',
    label: 'Склад та API запчастин',
    detail: 'Актуальні залишки на власному складі та швидкий пошук деталей через API постачальника.',
  },
  {
    id: 'cashbox',
    label: 'Каса та фінанси',
    detail: 'Контроль готівкових і безготівкових оплат, витрат СТО та нарахування зарплат майстрам.',
  },
  {
    id: 'client-portal',
    label: 'Кабінет клієнта',
    detail: 'Особиста сторінка власника авто з історією обслуговування, пробігом та поточним статусом ремонту.',
  },
  {
    id: 'sms',
    label: 'SMS-нагадування',
    detail: 'Автоматичні повідомлення клієнтам про запис на візит та готовність автомобіля.',
  },
  {
    id: 'pdf',
    label: 'Генерація PDF-актів',
    detail: 'Формування готових рахунків та актів виконаних робіт в один клік прямо із замовлення.',
  },
] as const;

export function PortfolioSection() {
  const [activeModuleId, setActiveModuleId] = useState<string>(CASE_MODULES[0].id);
  const [imgError, setImgError] = useState(false);

  const activeModule = CASE_MODULES.find((m) => m.id === activeModuleId) ?? CASE_MODULES[0];

  return (
    <section id="portfolio" className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700">Портфоліо</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl text-balance">
            Готовий кейс у портфоліо
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8">
          {/* Left: Showcase visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-white">
              {!imgError ? (
                <img
                  src={PORTFOLIO_IMAGE_PATH}
                  alt="Інтерфейс CRM/ERP-системи для автосервісу Car Dream Custom на ноутбуці та планшеті"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-video h-full w-full object-cover lg:aspect-auto lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-center text-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-600 text-white">
                    <Wrench className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-lg font-bold">Car Dream Custom</p>
                  <p className="mt-1 max-w-xs text-sm text-slate-300">
                    CRM/ERP-система управління автосервісом
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Project summary & interactive module tags */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>Автосервіс та детейлінг</span>
                <span aria-hidden="true">·</span>
                <span>Google Таблиці + PWA</span>
                <span aria-hidden="true">·</span>
                <span>Під ключ</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 text-balance">
                CRM/ERP-система для автосервісу Car Dream Custom
              </h3>

              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Повноцінна система управління СТО з планувальником записів, наряд-замовленнями, складом та API постачальника запчастин, касою, кабінетом клієнта, SMS-нагадуваннями та генерацією PDF-актів.
              </p>

              {/* Interactive key feature tags */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-500">
                  Ключові модулі системи (натисніть для деталей):
                </p>
                <div
                  role="tablist"
                  aria-label="Модулі системи Car Dream Custom"
                  className="mt-2.5 flex flex-wrap gap-1.5 rounded-lg bg-slate-200/70 p-1.5"
                >
                  {CASE_MODULES.map((mod) => {
                    const isActive = mod.id === activeModuleId;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveModuleId(mod.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                          isActive
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                        }`}
                      >
                        {mod.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  role="tabpanel"
                  className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700"
                >
                  <span className="font-semibold text-slate-900">{activeModule.label}: </span>
                  {activeModule.detail}
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-slate-200 pt-6">
              <a
                href={SITE_LINKS.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-emerald-700 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <span>Протестувати демо-версію наживо</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Натисніть на сайті &laquo;Переглянути демо-версію (Гість)&raquo; для тесту без реєстрації
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
