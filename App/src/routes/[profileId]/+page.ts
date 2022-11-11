export const prerender = true;

/** @type {import('./$types').PageLoad} */
export function load(data: { params: { profileId: string } }) {
  return data.params;
}
