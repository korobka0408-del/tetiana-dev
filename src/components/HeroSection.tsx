import {useState} from 'react';
import {ArrowDownRight, Send, MonitorSmartphone} from 'lucide-react';
import {SITE_LINKS} from '../config/links';

const HERO_IMAGE_PATH = '/src/assets/images/hero_crm_workspace_1797534613302.jpg';

const KEY_HIGHLIGHTS = [
  {
    value: '0 грн/міс',
    label: 'Без щомісячних підписок та оплат за кожного співробітника',
  },
  {
    value: 'Google Таблиці',
    label: 'Уся база даних зберігається у вашому особистому акаунті',
  },
  {
    value: 'PWA-формат',
    label: 'Відкривається як мобільний додаток на Android, iOS та ПК',
  },
  {
    value: 'Під ключ',
    label: 'Проєктування, розробка, інтеграції та запуск команди',
  },
] as const;

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200/80 bg-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-emerald-700">
              Індивідуальна розробка під ключ
            </p>

            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-slate-900 text-balance">
              Створюю вебсайти та CRM-системи для бізнесу без щомісячних абонплат
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Автоматизую облік, продажі, склад і роботу з клієнтами. Ваша база працює в зручних Google Таблицях, а система відкривається як додаток на телефоні та ПК.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#portfolio"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <span>Переглянути демо CRM</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-900 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <Send className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Написати в Telegram</span>
              </a>
            </div>
          </div>

          {/* Right column: Editorial workspace showcase */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Сучасне робоче місце з ноутбуком та смартфоном, на яких відкрита CRM-система для бізнесу"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-white to-emerald-50 p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900 text-white">
                    <MonitorSmartphone className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-base font-bold text-slate-900">
                    Вебсистема + Google Таблиці
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-slate-600">
                    Робота з комп&apos;ютера та смартфона без додаткових витрат на сервери
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="flex flex-col gap-1">
              <span className="font-display text-lg font-bold tracking-tight text-slate-900 font-mono-nums">
                {item.value}
              </span>
              <span className="text-sm leading-snug text-slate-600">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
