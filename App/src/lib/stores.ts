import { writable, type Writable } from 'svelte/store';

export const backLink: Writable<string | null> = writable(null);
