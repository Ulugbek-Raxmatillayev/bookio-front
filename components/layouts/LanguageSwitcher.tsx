'use client';

import {Check, ChevronDown, Globe} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import {useState, useTransition} from 'react';
import {usePathname, useRouter} from '@/i18n/navigation';
import type {AppLocale} from '@/i18n/routing';

const locales: AppLocale[] = ['uz', 'en', 'ru'];

export default function LanguageSwitcher() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('LocaleSwitcher');
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [, startTransition] = useTransition();

  const switchLocale = (nextLocale: AppLocale) => {
    setOpen(false);
    startTransition(() => router.replace(pathname, {locale: nextLocale, scroll: false}));
  };

  return <div className="relative"><button type="button" aria-label={t('label')} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600"><Globe size={16}/><span className="hidden sm:inline">{locale.toUpperCase()}</span><ChevronDown size={15} className={open ? 'rotate-180 transition-transform' : 'transition-transform'}/></button>{open && <div className="absolute right-0 z-50 mt-2 w-44 origin-top-right rounded-2xl border border-slate-100 bg-white p-1.5 shadow-xl animate-in fade-in zoom-in-95"><p className="px-3 py-2 text-xs font-semibold text-slate-400">{t('label')}</p>{locales.map((item) => <button type="button" key={item} onClick={() => switchLocale(item)} className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"><span>{t(item)}</span>{item === locale && <Check size={16} className="text-blue-600"/>}</button>)}</div>}</div>;
}
