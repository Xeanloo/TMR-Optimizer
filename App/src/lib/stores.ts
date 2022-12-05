import { writable, type Writable, type Readable } from 'svelte/store';
import type { Page } from './types/view';

export const backLink: Writable<string | null> = writable(null);
export const pageId: Writable<Page | ''> = writable('');
export const betriebsID: Writable<string | null> = writable(null);
const betriebsIDQueryParamInternal: Writable<string> = writable('');
export const betriebsIDQueryParam: Readable<string> = betriebsIDQueryParamInternal;
betriebsID.subscribe((id) => {
  if (id) {
    betriebsIDQueryParamInternal.set(`?betriebsID=${id}`);
  } else {
    betriebsIDQueryParamInternal.set('');
  }
});
