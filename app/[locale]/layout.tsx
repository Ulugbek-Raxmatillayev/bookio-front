import type {Metadata} from 'next';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Metadata'});
  return {
    title: t('title'), description: t('description'),
    openGraph: {title: t('title'), description: t('description'), locale, type: 'website'},
    twitter: {card: 'summary_large_image', title: t('title'), description: t('description')},
    alternates: {languages: Object.fromEntries(routing.locales.map((item) => [item, `/${item}`]))}
  };
}

export default async function LocaleLayout({children, params}: {children: React.ReactNode; params: Promise<{locale: string}>}) {
   const messages = await getMessages();
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>;
}
