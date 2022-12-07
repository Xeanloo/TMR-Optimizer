import { writable, type Writable, type Readable } from 'svelte/store';
import type { Page } from './types/view';

export const backLink: Writable<string | null> = writable(null);
export const pageId: Writable<Page | ''> = writable('');
/** Used to pass betriebsID from site to site */
export const betriebsID: Writable<number | null> = writable(null);
const betriebsIDQueryParamInternal: Writable<string> = writable('');
export const betriebsIDQueryParam: Readable<string> = betriebsIDQueryParamInternal;
betriebsID.subscribe((id) => {
  if (id) {
    betriebsIDQueryParamInternal.set(`?betriebsID=${id}`);
  } else {
    betriebsIDQueryParamInternal.set('');
  }
});
