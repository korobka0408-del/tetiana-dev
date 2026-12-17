import {useState, type FormEvent} from 'react';
import {
  Send,
  MessageCircle,
  Phone,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';
import {SITE_LINKS} from '../config/links';

interface FormErrors {
  name?: string;
  contact?: string;
  task?: string;
}

const MESSENGER_LINKS = [
  {
    name: 'Telegram',
    subtitle: '@tatka3491',
    href: SITE_LINKS.telegram,
    icon: Send,
  },
  {
    name: 'Viber',
    subtitle: 'Чат або дзвінок',
    href: SITE_LINKS.viber,
    icon: MessageCircle,
  },
  {
    name: 'WhatsApp',
    subtitle: 'Повідомлення',
    href: SITE_LINKS.whatsapp,
    icon: MessageCircle,
  },
  {
    name: 'Freelancehunt',
    subtitle: 'Профіль та відгуки',
    href: SITE_LINKS.freelancehunt,
    icon: Briefcase,
  },
] as const;

export function ContactsSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [task, setTask] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Вкажіть ваше ім’я (мінімум 2 символи).';
    }
    if (contact.trim().length < 4) {
      nextErrors.contact = 'Вкажіть номер телефону або @username у Telegram.';
    }
    if (task.trim().length < 8) {
      nextErrors.task = 'Опишіть коротко вашу задачу (від 8 символів).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedName(name.trim());
    setName('');
    setContact('');
    setTask('');
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section id="contacts" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Heading + quick messengers + phone */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-emerald-700">Контакти та швидкий зв&apos;язок</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Маєте ідею або хочете порахувати вартість проєкту?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Напишіть мені у зручний месенджер — підкажу найкраще рішення під ваш бюджет.
            </p>

            {/* Messenger links */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MESSENGER_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[56px] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-colors duration-150 hover:border-slate-900 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-900 border border-slate-200 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{item.subtitle}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Phone block */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
              <a
                href={SITE_LINKS.phoneHref}
                className="inline-flex items-center gap-3 text-sm font-semibold text-slate-900 hover:text-emerald-700 transition-colors"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono-nums text-base font-bold tracking-tight">
                  {SITE_LINKS.phoneDisplay}
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-slate-900 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Скопійовано</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Скопіювати</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right column: Lead capture form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
              {submittedName ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start justify-center py-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                    Дякую, {submittedName}! Заявку успішно надіслано
                  </h3>
                  <p className="mt-2.5 max-w-lg text-base leading-relaxed text-slate-600">
                    Я ознайомлюся з описом вашої задачі та зв&apos;яжуся з вами найближчим часом, щоб запропонувати оптимальний варіант реалізації.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedName(null)}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    Надіслати ще одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Залишити заявку на розрахунок
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Коротко опишіть задачу — я підготую структуру та орієнтовну оцінку вартості.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-name" className="block text-sm font-semibold text-slate-800">
                        Ім&apos;я
                      </label>
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                        }}
                        placeholder="Олександр"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-1 ${
                          errors.name
                            ? 'border-red-500 focus:outline-red-500'
                            : 'border-slate-300 focus:border-slate-900 focus:outline-emerald-600'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="lead-contact" className="block text-sm font-semibold text-slate-800">
                        Телефон або Telegram
                      </label>
                      <input
                        id="lead-contact"
                        name="contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (errors.contact) setErrors((prev) => ({...prev, contact: undefined}));
                        }}
                        placeholder="+380... або @username"
                        aria-invalid={Boolean(errors.contact)}
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-1 ${
                          errors.contact
                            ? 'border-red-500 focus:outline-red-500'
                            : 'border-slate-300 focus:border-slate-900 focus:outline-emerald-600'
                        }`}
                      />
                      {errors.contact && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.contact}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-task" className="block text-sm font-semibold text-slate-800">
                      Короткий опис задачі
                    </label>
                    <textarea
                      id="lead-task"
                      name="task"
                      rows={4}
                      value={task}
                      onChange={(e) => {
                        setTask(e.target.value);
                        if (errors.task) setErrors((prev) => ({...prev, task: undefined}));
                      }}
                      placeholder="Наприклад: потрібна CRM для автосервісу або лендінг для магазину з інтеграцією Google Таблиць..."
                      aria-invalid={Boolean(errors.task)}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-1 ${
                        errors.task
                          ? 'border-red-500 focus:outline-red-500'
                          : 'border-slate-300 focus:border-slate-900 focus:outline-emerald-600'
                      }`}
                    />
                    {errors.task && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.task}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-700 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <span>Надіслати заявку</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
