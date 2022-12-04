import { writable, type Writable } from 'svelte/store';
import type { Page } from './types/view';

export const backLink: Writable<string | null> = writable(null);
export const page: Writable<Page | ''> = writable('');
