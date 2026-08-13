import {getRequestConfig} from 'next-intl/server';
import { cookies } from 'next/headers';

 

export default getRequestConfig(async () => {

  const cookieStore = await cookies();
  // Read from a custom cookie name or next-intl's default 'NEXT_LOCALE'
  const locale = cookieStore.get('NEXT_LOCALE')?.value || 'en'; 

 
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});