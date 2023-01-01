import { writable } from 'svelte/store';
export const backLink = writable(null);
export const pageId = writable('');
/** Used to pass betriebsID from site to site */
export const betriebsID = writable(null);
const betriebsIDQueryParamInternal = writable('');
export const betriebsIDQueryParam = betriebsIDQueryParamInternal;
betriebsID.subscribe((id) => {
    if (id) {
        betriebsIDQueryParamInternal.set(`?betriebsID=${id}`);
    }
    else {
        betriebsIDQueryParamInternal.set('');
    }
});
//# sourceMappingURL=stores.js.map