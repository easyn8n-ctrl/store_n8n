import {getRequestConfig} from 'next-intl/server';
 
export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
 
export default getRequestConfig(async ({locale}) => {
  return {
    locale: locale as string,
    messages: (await import(`./src/locales/${locale}.json`)).default.messages
  };
});
